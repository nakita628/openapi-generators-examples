import { t } from 'elysia'

export const AmbitDatabaseIdParamsSchema = t.UnionEnum(
  [
    'calibrate',
    'enanomapper',
    'enpra',
    'marina',
    'nanogenotox',
    'nanoinformatix',
    'nanoreg1',
    'nanoreg2',
    'nanotest',
  ],
  { default: 'nanoreg1' },
)
