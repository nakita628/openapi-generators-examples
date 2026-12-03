import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BoardingTokenRequestSchema,
  BoardingTokenResponseSchema,
  DefaultErrorResponseEntitySchema,
  PaymentsAppResponseSchema,
} from '../components'

export const merchantsHandler = new Hono()
  .post(
    '/merchants/:merchantId/generatePaymentsAppBoardingToken',
    describeRoute({
      tags: ['Payments App'],
      summary: 'Create a boarding token - merchant level',
      description:
        'Creates a boarding token used to authenticate the installation of a Payments App instance on a device. The boarding token is created for the `boardingRequestToken` of the Payments App for the merchant account identified in the path. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Adyen Payments App role\n',
      operationId: 'post-merchants-merchantId-generatePaymentsAppBoardingToken',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': { schema: resolver(BoardingTokenResponseSchema) } },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator('param', z.object({ merchantId: z.string().min(1) })),
    validator('json', BoardingTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/paymentsApps',
    describeRoute({
      tags: ['Payments App'],
      summary: 'Get a list of Payments Apps - merchant level',
      description:
        'Returns the list of Payments App instances for the merchant account identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Adyen Payments App role\n',
      operationId: 'get-merchants-merchantId-paymentsApps',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': { schema: resolver(PaymentsAppResponseSchema) } },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator('param', z.object({ merchantId: z.string().min(1) })),
    validator(
      'query',
      z.object({
        statuses: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(100),
          )
          .default(10)
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/paymentsApps/:installationId/revoke',
    describeRoute({
      tags: ['Payments App'],
      summary: 'Revoke Payments App instance authentication',
      description:
        'Revokes the authentication of the Payments App instance for the `installationId` and merchant account identified in the path. This call revokes the authentication of the Payments App instance with the `installationId` identified in the path for both merchant accounts and stores.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Adyen Payments App role\n',
      operationId: 'post-merchants-merchantId-paymentsApps-installationId-revoke',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': {} },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({ merchantId: z.string().min(1), installationId: z.string().min(1) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantId/stores/:storeId/generatePaymentsAppBoardingToken',
    describeRoute({
      tags: ['Payments App'],
      summary: 'Create a boarding token - store level',
      description:
        'Creates a boarding token used to authenticate the installation of a Payments App instance on a device. The boarding token is created for the `boardingRequestToken` of the Payments App for the store identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Adyen Payments App role\n',
      operationId: 'post-merchants-merchantId-stores-storeId-generatePaymentsAppBoardingToken',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': { schema: resolver(BoardingTokenResponseSchema) } },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator('param', z.object({ merchantId: z.string().min(1), storeId: z.string().min(1) })),
    validator('json', BoardingTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantId/stores/:storeId/paymentsApps',
    describeRoute({
      tags: ['Payments App'],
      summary: 'Get a list of Payments Apps - store level',
      description:
        'Returns the list of Payments App instances for the store identified in the path.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n* Adyen Payments App role\n',
      operationId: 'get-merchants-merchantId-stores-storeId-paymentsApps',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': { schema: resolver(PaymentsAppResponseSchema) } },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: { 'application/json': { schema: resolver(DefaultErrorResponseEntitySchema) } },
        },
      },
    }),
    validator('param', z.object({ merchantId: z.string().min(1), storeId: z.string().min(1) })),
    validator(
      'query',
      z.object({
        statuses: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().max(100),
          )
          .default(10)
          .exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
