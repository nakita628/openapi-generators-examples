import { t, type UnwrapSchema } from 'elysia'

export const HealthModel = {
  getHealthReadyResponse503: t.String({
    description: 'At least one functionality of the system is not operating nominally',
  }),
  getHealthVendorsResponse200: t.Array(
    t.Object(
      {
        displayName: t.Optional(
          t.String({ example: 'Tesla', description: 'Displayable name of the Vendor' }),
        ),
        status: t.Optional(
          t.UnionEnum(['READY', 'ELEVATED_ERROR_RATE', 'OUTAGE'], {
            example: 'READY',
            description: 'Ready-state of the Vendor',
            default: undefined,
          }),
        ),
        vendor: t.Optional(t.Unknown()),
      },
      { description: 'Vendor status and metadata' },
    ),
    {
      example: [
        { displayName: 'Tesla', status: 'READY', vendor: 'TESLA' },
        { displayName: 'BMW', status: 'READY', vendor: 'BMW' },
        { displayName: 'Audi', status: 'READY', vendor: 'AUDI' },
      ],
    },
  ),
} as const

export type HealthModel = { [k in keyof typeof HealthModel]: UnwrapSchema<(typeof HealthModel)[k]> }
