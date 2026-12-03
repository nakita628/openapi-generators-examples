import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApplicationDoesNotExistExceptionSchema,
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  RevisionRequiredExceptionSchema,
  InvalidRevisionExceptionSchema,
  DescriptionTooLongExceptionSchema,
  RegisterApplicationRevisionInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006RegisterApplicationRevisionHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.RegisterApplicationRevision',
  describeRoute({
    operationId: 'RegisterApplicationRevision',
    description: 'Registers with CodeDeploy a revision for the specified application.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ApplicationDoesNotExistException',
        content: {
          'application/json': { schema: resolver(ApplicationDoesNotExistExceptionSchema) },
        },
      },
      '481': {
        description: 'ApplicationNameRequiredException',
        content: {
          'application/json': { schema: resolver(ApplicationNameRequiredExceptionSchema) },
        },
      },
      '482': {
        description: 'InvalidApplicationNameException',
        content: {
          'application/json': { schema: resolver(InvalidApplicationNameExceptionSchema) },
        },
      },
      '483': {
        description: 'DescriptionTooLongException',
        content: { 'application/json': { schema: resolver(DescriptionTooLongExceptionSchema) } },
      },
      '484': {
        description: 'RevisionRequiredException',
        content: { 'application/json': { schema: resolver(RevisionRequiredExceptionSchema) } },
      },
      '485': {
        description: 'InvalidRevisionException',
        content: { 'application/json': { schema: resolver(InvalidRevisionExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodeDeploy_20141006.RegisterApplicationRevision'),
    }),
  ),
  validator('json', RegisterApplicationRevisionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
