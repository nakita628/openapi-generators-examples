import { t } from 'elysia'

export const AcceptParamsSchema = t.String({ example: 'application/json' })

export const ContentTypeParamsSchema = t.String({ example: 'application/json' })

export const AddressIdParamsSchema = t.String({ example: 'bf82180e-cf9e-4089-9af6-ae1518555992' })

export const AddressVersionIdParamsSchema = t.String({
  example: '86dfae79-1d23-43f2-a643-2fc8f1839461',
})

export const AlternativeKeyParamsSchema = t.String({ example: 'email' })

export const OnBehalfOfParamsSchema = t.String({ example: 'johndoe@store.com' })

export const ProfileIdParamsSchema = t.String({ example: '70caf394-8534-447e-a0ca-1803c669c771' })

export const ProfileVersionIdParamsSchema = t.String({
  example: '70caf394-8534-447e-a0ca-1803c669c771',
})

export const ProspectIdParamsSchema = t.String({ example: '51clk394-8534-447e-a0ca-1803p669c987' })

export const ReasonParamsSchema = t.String({ example: 'data-validation' })

export const TtlParamsSchema = t.Integer({ maximum: 9007199254740991, example: 365 })
