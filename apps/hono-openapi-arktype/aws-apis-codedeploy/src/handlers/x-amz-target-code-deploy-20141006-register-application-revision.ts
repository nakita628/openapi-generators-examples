import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.RegisterApplicationRevision'",
    }),
  ),
  validator('json', RegisterApplicationRevisionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
