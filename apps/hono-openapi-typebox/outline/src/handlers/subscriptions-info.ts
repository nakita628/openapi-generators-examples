import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PolicySchema,
  SubscriptionSchema,
  NotFoundResponse,
  ValidationResponse,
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

export const subscriptionsInfoHandler = new Hono().post(
  '/subscriptions.info',
  describeRoute({
    tags: ['Subscriptions'],
    summary: 'Retrieve a subscription',
    description:
      "Retrieve the authenticated user's subscription for a specific document or collection, if one exists.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(SubscriptionSchema),
                  policies: Type.Optional(Type.Array(PolicySchema)),
                }),
              ),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'subscriptionsInfo',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        event: Type.Literal('documents', {
          description: 'The type of event that is subscribed to.',
        }),
        documentId: Type.Optional(
          Type.String({
            description:
              'The subscribed document. Either the UUID or the urlId is acceptable. Provide exactly one of documentId or collectionId.',
          }),
        ),
        collectionId: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The subscribed collection. Provide exactly one of documentId or collectionId.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
