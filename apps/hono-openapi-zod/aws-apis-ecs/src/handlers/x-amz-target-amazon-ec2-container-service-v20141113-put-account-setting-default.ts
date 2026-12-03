import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ServerExceptionSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  PutAccountSettingDefaultResponseSchema,
  PutAccountSettingDefaultRequestSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113PutAccountSettingDefaultHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.PutAccountSettingDefault',
    describeRoute({
      operationId: 'PutAccountSettingDefault',
      description:
        'Modifies an account setting for all users on an account for whom no individual account setting has been specified. Account settings are set on a per-Region basis.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(PutAccountSettingDefaultResponseSchema) },
          },
        },
        '480': {
          description: 'ServerException',
          content: { 'application/json': { schema: resolver(ServerExceptionSchema) } },
        },
        '481': {
          description: 'ClientException',
          content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
        },
        '482': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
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
        'x-amz-target': z.literal('AmazonEC2ContainerServiceV20141113.PutAccountSettingDefault'),
      }),
    ),
    validator('json', PutAccountSettingDefaultRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
