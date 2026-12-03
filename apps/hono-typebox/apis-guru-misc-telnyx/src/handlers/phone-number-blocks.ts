import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema } from '../components'

export const phoneNumberBlocksHandler = new Hono()
  .get(
    '/phone_number_blocks/jobs',
    tbValidator(
      'query',
      Type.Object({
        'filter[type]': Type.Optional(
          Type.Literal('delete_phone_number_block', {
            description: 'Identifies the type of the background job.',
            examples: ['delete_phone_number_block'],
          }),
        ),
        'filter[status]': Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('in_progress'),
              Type.Literal('completed'),
              Type.Literal('failed'),
            ],
            {
              description: 'Identifies the status of the background job.',
              examples: ['in_progress'],
            },
          ),
        ),
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('created_at', { examples: ['created_at'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone_number_blocks/jobs/delete_phone_number_block',
    tbValidator('json', PhoneNumberBlocksJobDeletePhoneNumberBlockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone_number_blocks/jobs/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
