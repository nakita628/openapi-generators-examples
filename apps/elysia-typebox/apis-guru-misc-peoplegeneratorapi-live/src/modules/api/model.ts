import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getCompressedPerson_1Params: t.Object({
    number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getCompressedPerson_1Response200: t.Array(t.String({ format: 'byte' })),
  getCompressedPersonParams: t.Object({
    number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getCompressedPersonResponse200: t.Array(t.String({ format: 'byte' })),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
