import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OrderReadyForPreparationSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const orderReadyForPreparationAsyncHandler = new Hono().post(
  '/order-ready-for-preparation-async',
  describeRoute({
    description:
      'This webhook will be invoked when we have determined that an order is ready for preparation. Upon receiving the request, you should perform any preparation-related activities, such as sending the order to the POS system / kitchen screen.\n**NOTE:** This version of the webhook is asynchronous, and we expect a response in two parts:\n  1. We expect an immediate `202` response from this webhook to denote that you have received the request;\n  2. Following that, we expect an [async callback](#section/Async-Webhooks) - indicating either success or failure of the operation. The body for the async callbacks are as below:\n  \n  **Success callback**\n  ```\n  {\n        "status": "Success",\n        "message": "Order successfully sent to POS",\n        "data": {}\n  }\n  ```\n  **Failure callback**\n  ```\n  {\n        "status": "Failure",\n        "message": "{errorMessage}",   // e.g. "The POS is currently in use"\n        "data": {}\n  }\n  ```\n',
    responses: {
      '202': {
        description:
          'Upon successful receipt of this event, a `202` status code should be returned, indicating the request has been accepted. You should then later respond with the result of processing this request, via the [callback URL](#section/Async-Webhooks) endpoint.',
      },
      '400': {
        description:
          'Should the initial validation of the order fail, return a `400` status code. NOTE: In this instance we do not also expect a failure callback via the async callback URL.',
      },
    },
    summary: 'Order ready for preparation (async)',
    tags: ['Order Webhooks', 'publicly-accessible'],
  }),
  validator('json', toStandardSchemaV1(OrderReadyForPreparationSchema)),
  (c) => { throw new Error('Not implemented') },
)
