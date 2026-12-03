import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerErrorSchema,
  UnsupportedOperatingSystemSchema,
  GetDeployablePatchSnapshotForInstanceResultSchema,
  GetDeployablePatchSnapshotForInstanceRequestSchema,
  UnsupportedFeatureRequiredExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetDeployablePatchSnapshotForInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetDeployablePatchSnapshotForInstance',
  describeRoute({
    operationId: 'GetDeployablePatchSnapshotForInstance',
    description:
      '<p>Retrieves the current snapshot for the patch baseline the managed node uses. This API is primarily used by the <code>AWS-RunPatchBaseline</code> Systems Manager document (SSM document).</p> <note> <p>If you run the command locally, such as with the Command Line Interface (CLI), the system attempts to use your local Amazon Web Services credentials and the operation fails. To avoid this, you can run the command in the Amazon Web Services Systems Manager console. Use Run Command, a capability of Amazon Web Services Systems Manager, with an SSM document that enables you to target a managed node with a script or command. For example, run the command using the <code>AWS-RunShellScript</code> document or the <code>AWS-RunPowerShellScript</code> document.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(GetDeployablePatchSnapshotForInstanceResultSchema),
          },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'UnsupportedOperatingSystem',
        content: { 'application/json': { schema: resolver(UnsupportedOperatingSystemSchema) } },
      },
      '482': {
        description: 'UnsupportedFeatureRequiredException',
        content: {
          'application/json': { schema: resolver(UnsupportedFeatureRequiredExceptionSchema) },
        },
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
      'x-amz-target': z.literal('AmazonSSM.GetDeployablePatchSnapshotForInstance'),
    }),
  ),
  validator('json', GetDeployablePatchSnapshotForInstanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
