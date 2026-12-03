import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NoSuchEntityExceptionSchema,
  ServiceFailureExceptionSchema,
  UnmodifiableEntityExceptionSchema,
  UpdateRoleDescriptionResponseSchema,
} from '../components'

export const actionUpdateRoleDescriptionHandler = new Hono()
  .get(
    '/#Action=UpdateRoleDescription',
    describeRoute({
      operationId: 'GET_UpdateRoleDescription',
      description:
        '<p>Use <a>UpdateRole</a> instead.</p> <p>Modifies only the description of a role. This operation performs the same function as the <code>Description</code> parameter in the <code>UpdateRole</code> operation.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateRoleDescriptionResponseSchema) } },
        },
        '480': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '481': {
          description: 'UnmodifiableEntityException',
          content: { 'text/xml': { schema: resolver(UnmodifiableEntityExceptionSchema) } },
        },
        '482': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        RoleName: type('string')
          .and(/[\w+=,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        Description: type('string')
          .and(/[\u0009\u000A\u000D\u0020-\u007E\u00A1-\u00FF]*/)
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        Action: "'UpdateRoleDescription'",
        Version: "'2010-05-08'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=UpdateRoleDescription',
    describeRoute({
      operationId: 'POST_UpdateRoleDescription',
      description:
        '<p>Use <a>UpdateRole</a> instead.</p> <p>Modifies only the description of a role. This operation performs the same function as the <code>Description</code> parameter in the <code>UpdateRole</code> operation.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateRoleDescriptionResponseSchema) } },
        },
        '480': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '481': {
          description: 'UnmodifiableEntityException',
          content: { 'text/xml': { schema: resolver(UnmodifiableEntityExceptionSchema) } },
        },
        '482': {
          description: 'ServiceFailureException',
          content: { 'text/xml': { schema: resolver(ServiceFailureExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'UpdateRoleDescription'", Version: "'2010-05-08'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
