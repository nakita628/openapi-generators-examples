import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const licenseHandler = new Hono()
  .get('/license', (c) => { throw new Error('Not implemented') })
  .post(
    '/license',
    tbValidator(
      'form',
      Type.Object({
        active: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        currency: Type.Optional(
          Type.String({
            description:
              'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
          }),
        ),
        hidden: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        licenseTemplateNumber: Type.String(),
        licenseeNumber: Type.String(),
        name: Type.Optional(
          Type.String({
            description:
              'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
          }),
        ),
        number: Type.Optional(Type.String()),
        parentfeature: Type.Optional(
          Type.String({
            description: "Mandatory for 'TIMEVOLUME' License Type and 'RENTAL' licensing model",
          }),
        ),
        price: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        quantity: Type.Optional(
          Type.String({ description: "Mandatory for 'Pay-per-Use' License Model." }),
        ),
        startDate: Type.Optional(
          Type.String({
            format: 'date-time',
            description: "Mandatory for 'TIMEVOLUME' License Type.",
          }),
        ),
        timeVolume: Type.Optional(
          Type.String({ description: "Mandatory for 'TIMEVOLUME' License Type." }),
        ),
        timeVolumePeriod: Type.Optional(
          Type.String({ description: "For 'TIMEVOLUME' License Type." }),
        ),
        usedQuantity: Type.Optional(
          Type.String({ description: "Mandatory for 'Pay-per-Use' License Model." }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/license/:licenseNumber',
    tbValidator('param', Type.Object({ licenseNumber: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/license/:licenseNumber',
    tbValidator('param', Type.Object({ licenseNumber: Type.String() })),
    tbValidator(
      'form',
      Type.Object({
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        currency: Type.Optional(
          Type.String({
            description:
              'Specifies currency for the License price. Check data types to discover which currencies are supported. Read-only, set from License Template on creation',
          }),
        ),
        hidden: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'Name for the Licensed item. Set from License Template on creation, if not specified explicitly.',
          }),
        ),
        number: Type.Optional(
          Type.String({
            description:
              'Unique number (across all Products/Licensees of a Vendor) that identifies the License. Vendor can assign this number when creating a License or let NetLicensing generate one. Read-only after corresponding creation Transaction status is set to closed.',
          }),
        ),
        parentfeature: Type.Optional(Type.String()),
        price: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        quantity: Type.Optional(
          Type.String({ description: "Mandatory for 'Pay-per-Use' License Model." }),
        ),
        startDate: Type.Optional(
          Type.String({ format: 'date-time', description: "For 'TIMEVOLUME' License type" }),
        ),
        timeVolume: Type.Optional(
          Type.String({ description: "Mandatory for 'TIMEVOLUME' License Type." }),
        ),
        timeVolumePeriod: Type.Optional(
          Type.String({ description: "For 'TIMEVOLUME' License Type." }),
        ),
        usedQuantity: Type.Optional(
          Type.String({ description: "Mandatory for 'Pay-per-Use' License Model." }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/license/:licenseNumber',
    tbValidator('param', Type.Object({ licenseNumber: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
