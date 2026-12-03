import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  TermsOfServiceUserStatusSchema,
  TermsOfServiceUserStatusesSchema,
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

export const termsOfServiceUserStatusesHandler = new Hono()
  .get(
    '/terms_of_service_user_statuses',
    describeRoute({
      operationId: 'get_terms_of_service_user_statuses',
      summary: 'List terms of service user statuses',
      description:
        'Retrieves an overview of users and their status for a\nterms of service, including Whether they have accepted\nthe terms and when.',
      responses: {
        '200': {
          description: 'Returns a list of terms of service statuses.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TermsOfServiceUserStatusesSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Terms of service user statuses'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ tos_id: Type.String(), user_id: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terms_of_service_user_statuses',
    describeRoute({
      operationId: 'post_terms_of_service_user_statuses',
      summary: 'Create terms of service status for new user',
      description: 'Sets the status for a terms of service for a user.',
      responses: {
        '201': {
          description: 'Returns a terms of service status object.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TermsOfServiceUserStatusSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Terms of service user statuses'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          tos: Type.Object(
            {
              type: Type.Literal('terms_of_service', {
                description: 'The type of object.',
                examples: ['terms_of_service'],
              }),
              id: Type.String({
                description: 'The ID of terms of service.',
                examples: ['1232132'],
              }),
            },
            { description: 'The terms of service to set the status for.' },
          ),
          user: Type.Object(
            {
              type: Type.Literal('user', {
                description: 'The type of object.',
                examples: ['user'],
              }),
              id: Type.String({ description: 'The ID of user.', examples: ['3423423'] }),
            },
            { description: 'The user to set the status for.' },
          ),
          is_accepted: Type.Boolean({
            description: 'Whether the user has accepted the terms.',
            examples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/terms_of_service_user_statuses/:terms_of_service_user_status_id',
    describeRoute({
      operationId: 'put_terms_of_service_user_statuses_id',
      summary: 'Update terms of service status for existing user',
      description: 'Updates the status for a terms of service for a user.',
      responses: {
        '200': {
          description: 'Returns the updated terms of service status object.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TermsOfServiceUserStatusSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Terms of service user statuses'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ terms_of_service_user_status_id: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          is_accepted: Type.Boolean({
            description: 'Whether the user has accepted the terms.',
            examples: [true],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
