import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  ThrottlingExceptionSchema,
  InternalFailureExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListInputRoutingsResponseSchema,
  IotEventsInputIdentifierSchema,
  IotSiteWiseInputIdentifierSchema,
} from '../components'

export const inputRoutingsHandler = new Hono().post(
  '/input-routings',
  describeRoute({
    operationId: 'ListInputRoutings',
    description: ' Lists one or more input routings. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListInputRoutingsResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'InternalFailureException',
        content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
      },
      '483': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
      },
      '484': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      inputIdentifier: v.pipe(
        v.partial(
          v.object({
            iotEventsInputIdentifier: v.intersect([
              IotEventsInputIdentifierSchema,
              v.pipe(
                v.any(),
                v.description(' The identifier of the input routed to AWS IoT Events. '),
              ),
            ]),
            iotSiteWiseInputIdentifier: v.intersect([
              IotSiteWiseInputIdentifierSchema,
              v.pipe(
                v.any(),
                v.description(' The identifer of the input routed from AWS IoT SiteWise. '),
              ),
            ]),
          }),
        ),
        v.description(' The identifer of the input. '),
      ),
      maxResults: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          v.description(' The maximum number of results to be returned per request. '),
        ),
      ),
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.description(' The token that you can use to return the next set of results. '),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
