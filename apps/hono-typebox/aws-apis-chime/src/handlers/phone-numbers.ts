import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const phoneNumbersHandler = new Hono()
  .get(
    '/phone-numbers/:phoneNumberId',
    tbValidator('param', Type.Object({ phoneNumberId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone-numbers/:phoneNumberId',
    tbValidator('param', Type.Object({ phoneNumberId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ProductType: Type.Optional(
          Type.Union(
            [
              Type.Literal('BusinessCalling'),
              Type.Literal('VoiceConnector'),
              Type.Literal('SipMediaApplicationDialIn'),
            ],
            { description: 'The product type.' },
          ),
        ),
        CallingName: Type.Optional(
          Type.String({
            pattern: '^$|^[a-zA-Z0-9 ]{2,15}$',
            description: 'The outbound calling name associated with the phone number.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/phone-numbers/:phoneNumberId',
    tbValidator('param', Type.Object({ phoneNumberId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/phone-numbers',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([
            Type.Literal('AcquireInProgress'),
            Type.Literal('AcquireFailed'),
            Type.Literal('Unassigned'),
            Type.Literal('Assigned'),
            Type.Literal('ReleaseInProgress'),
            Type.Literal('DeleteInProgress'),
            Type.Literal('ReleaseFailed'),
            Type.Literal('DeleteFailed'),
          ]),
        ),
        'product-type': Type.Optional(
          Type.Union([
            Type.Literal('BusinessCalling'),
            Type.Literal('VoiceConnector'),
            Type.Literal('SipMediaApplicationDialIn'),
          ]),
        ),
        'filter-name': Type.Optional(
          Type.Union([
            Type.Literal('AccountId'),
            Type.Literal('UserId'),
            Type.Literal('VoiceConnectorId'),
            Type.Literal('VoiceConnectorGroupId'),
            Type.Literal('SipRuleId'),
          ]),
        ),
        'filter-value': Type.Optional(Type.String()),
        'max-results': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 99,
              () => 'must be <= 99',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'next-token': Type.Optional(Type.String()),
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/phone-numbers/:phoneNumberId#operation=restore',
    tbValidator('param', Type.Object({ phoneNumberId: Type.String({ pattern: '.*\\S.*' }) })),
    tbValidator('query', Type.Object({ operation: Type.Literal('restore') })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
