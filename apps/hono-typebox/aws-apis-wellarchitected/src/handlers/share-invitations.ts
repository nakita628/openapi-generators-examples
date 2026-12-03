import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const shareInvitationsHandler = new Hono()
  .get(
    '/shareInvitations',
    tbValidator(
      'query',
      Type.Object({
        WorkloadNamePrefix: Type.Optional(
          Type.String({
            maxLength: 100,
            description:
              'An optional string added to the beginning of each workload name returned in the results.',
          }),
        ),
        LensNamePrefix: Type.Optional(Type.String({ maxLength: 100 })),
        ShareResourceType: Type.Optional(
          Type.Union([Type.Literal('WORKLOAD'), Type.Literal('LENS')]),
        ),
        NextToken: Type.Optional(
          Type.String({ description: 'The token to use to retrieve the next set of results.' }),
        ),
        MaxResults: Type.Optional(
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
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
  .patch(
    '/shareInvitations/:ShareInvitationId',
    tbValidator(
      'param',
      Type.Object({ ShareInvitationId: Type.String({ pattern: '[0-9a-f]{32}' }) }),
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
    tbValidator(
      'json',
      Type.Object({
        ShareInvitationAction: Type.Union([Type.Literal('ACCEPT'), Type.Literal('REJECT')], {
          description: 'Share invitation action taken by contributor.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
