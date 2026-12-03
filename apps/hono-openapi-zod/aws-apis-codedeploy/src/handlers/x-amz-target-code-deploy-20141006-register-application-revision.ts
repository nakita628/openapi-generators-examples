import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeDeploy_20141006.RegisterApplicationRevision'),
    }),
  ),
  validator('json', RegisterApplicationRevisionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
