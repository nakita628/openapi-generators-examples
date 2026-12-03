import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const changeRequestsHandler = new Hono()
  .get(
    '/changeRequests/:changeRequestId',
    tbValidator(
      'param',
      Type.Object({
        changeRequestId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/changeRequests/:changeRequestId',
    tbValidator(
      'param',
      Type.Object({
        changeRequestId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(Type.String({ description: 'Change request description' })),
        name: Type.Optional(Type.String({ description: 'Change request name' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/changeRequests/:changeRequestId',
    tbValidator(
      'param',
      Type.Object({
        changeRequestId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/changeRequests/:changeRequestId/accept',
    tbValidator(
      'param',
      Type.Object({
        changeRequestId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        status: Type.Optional(
          Type.Union([Type.Literal('pending deployment'), Type.Literal('deployed')], {
            description: 'New status of the change request',
            examples: ['deployed'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
