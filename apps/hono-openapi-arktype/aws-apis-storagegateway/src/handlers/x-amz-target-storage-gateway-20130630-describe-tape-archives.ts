import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DescribeTapeArchivesOutputSchema,
  DescribeTapeArchivesInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DescribeTapeArchivesHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DescribeTapeArchives',
  describeRoute({
    operationId: 'DescribeTapeArchives',
    description:
      '<p>Returns a description of specified virtual tapes in the virtual tape shelf (VTS). This operation is only supported in the tape gateway type.</p> <p>If a specific <code>TapeARN</code> is not specified, Storage Gateway returns a description of all virtual tapes found in the VTS associated with your account.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeTapeArchivesOutputSchema) } },
      },
      '480': {
        description: 'InvalidGatewayRequestException',
        content: { 'application/json': { schema: resolver(InvalidGatewayRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
  validator('query', type({ 'Limit?': 'string', 'Marker?': 'string' })),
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
      'x-amz-target': "'StorageGateway_20130630.DescribeTapeArchives'",
    }),
  ),
  validator('json', DescribeTapeArchivesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
