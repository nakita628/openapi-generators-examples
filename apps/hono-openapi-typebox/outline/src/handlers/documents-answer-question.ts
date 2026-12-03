import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DocumentSchema,
  SearchResultSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const documentsAnswerQuestionHandler = new Hono().post(
  '/documents.answerQuestion',
  describeRoute({
    tags: ['Documents'],
    summary: 'Query documents with natural language',
    description:
      'This method allows asking direct questions of your documents – where possible an answer will be provided. Search results will be restricted to those accessible by the current access token. Note that "AI answers" must be enabled for the workspace.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  documents: Type.Optional(Type.Array(DocumentSchema)),
                  policies: Type.Optional(Type.Array(PolicySchema)),
                  search: Type.Optional(SearchResultSchema),
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsAnswerQuestion',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        query: Type.Optional(Type.String({ examples: ['What is our holiday policy?'] })),
        userId: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'Any documents that have not been edited by the user identifier will be filtered out',
          }),
        ),
        collectionId: Type.Optional(
          Type.String({ format: 'uuid', description: 'A collection to search within' }),
        ),
        documentId: Type.Optional(
          Type.String({ format: 'uuid', description: 'A document to search within' }),
        ),
        statusFilter: Type.Optional(
          Type.Union([Type.Literal('draft'), Type.Literal('archived'), Type.Literal('published')], {
            description: 'Any documents that are not in the specified status will be filtered out',
          }),
        ),
        dateFilter: Type.Optional(
          Type.Union(
            [
              Type.Literal('day'),
              Type.Literal('week'),
              Type.Literal('month'),
              Type.Literal('year'),
            ],
            {
              description:
                'Any documents that have not been updated within the specified period will be filtered out',
            },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
