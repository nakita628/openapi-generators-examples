import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InsufficientPrivilegesExceptionSchema,
  S3LocationNotInServiceRegionExceptionSchema,
  OperationInProgressExceptionSchema,
  SourceBundleDeletionExceptionSchema,
} from '../components'

export const actionDeleteApplicationVersionHandler = new Hono()
  .get(
    '/#Action=DeleteApplicationVersion',
    describeRoute({
      operationId: 'GET_DeleteApplicationVersion',
      description:
        '<p>Deletes the specified version from the specified application.</p> <note> <p>You cannot delete an application version that is associated with a running environment.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'SourceBundleDeletionException',
          content: { 'text/xml': { schema: resolver(SourceBundleDeletionExceptionSchema) } },
        },
        '481': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
        '482': {
          description: 'OperationInProgressException',
          content: { 'text/xml': { schema: resolver(OperationInProgressExceptionSchema) } },
        },
        '483': {
          description: 'S3LocationNotInServiceRegionException',
          content: {
            'text/xml': { schema: resolver(S3LocationNotInServiceRegionExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        ApplicationName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        VersionLabel: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'DeleteSourceBundle?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        Action: "'DeleteApplicationVersion'",
        Version: "'2010-12-01'",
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
    '/#Action=DeleteApplicationVersion',
    describeRoute({
      operationId: 'POST_DeleteApplicationVersion',
      description:
        '<p>Deletes the specified version from the specified application.</p> <note> <p>You cannot delete an application version that is associated with a running environment.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'SourceBundleDeletionException',
          content: { 'text/xml': { schema: resolver(SourceBundleDeletionExceptionSchema) } },
        },
        '481': {
          description: 'InsufficientPrivilegesException',
          content: { 'text/xml': { schema: resolver(InsufficientPrivilegesExceptionSchema) } },
        },
        '482': {
          description: 'OperationInProgressException',
          content: { 'text/xml': { schema: resolver(OperationInProgressExceptionSchema) } },
        },
        '483': {
          description: 'S3LocationNotInServiceRegionException',
          content: {
            'text/xml': { schema: resolver(S3LocationNotInServiceRegionExceptionSchema) },
          },
        },
      },
    }),
    validator('query', type({ Action: "'DeleteApplicationVersion'", Version: "'2010-12-01'" })),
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
