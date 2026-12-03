import { t, type UnwrapSchema } from 'elysia'

export const TechnologyModel = {
  getTechnologyQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getTechnologySearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postTechnologySearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postTechnologySearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Technology name' })),
    borgTechnology: t.Optional(
      t.BooleanString({ description: 'Whether it should be a Borg technology' }),
    ),
    borgComponent: t.Optional(
      t.BooleanString({ description: 'Whether it should be a Borg component' }),
    ),
    communicationsTechnology: t.Optional(
      t.BooleanString({ description: 'Whether it should be a communications technology' }),
    ),
    computerTechnology: t.Optional(
      t.BooleanString({ description: 'Whether it should be a computer technology' }),
    ),
    computerProgramming: t.Optional(
      t.BooleanString({
        description: 'Whether it should be a technology related to computer programming',
      }),
    ),
    subroutine: t.Optional(t.BooleanString({ description: 'Whether it should be a subroutine' })),
    database: t.Optional(t.BooleanString({ description: 'Whether it should be a database' })),
    energyTechnology: t.Optional(
      t.BooleanString({ description: 'Whether it should be a energy technology' }),
    ),
    fictionalTechnology: t.Optional(
      t.BooleanString({ description: 'Whether it should be a fictional technology' }),
    ),
    holographicTechnology: t.Optional(
      t.BooleanString({ description: 'Whether it should be a holographic technology' }),
    ),
    identificationTechnology: t.Optional(
      t.BooleanString({ description: 'Whether it should be a identification technology' }),
    ),
    lifeSupportTechnology: t.Optional(
      t.BooleanString({ description: 'Whether it should be a life support technology' }),
    ),
    sensorTechnology: t.Optional(
      t.BooleanString({ description: 'Whether it should be a sensor technology' }),
    ),
    shieldTechnology: t.Optional(
      t.BooleanString({ description: 'Whether it should be a shield technology' }),
    ),
    tool: t.Optional(t.BooleanString({ description: 'Whether it should be a tool' })),
    culinaryTool: t.Optional(
      t.BooleanString({ description: 'Whether it should be a culinary tool' }),
    ),
    engineeringTool: t.Optional(
      t.BooleanString({ description: 'Whether it should be a engineering tool' }),
    ),
    householdTool: t.Optional(
      t.BooleanString({ description: 'Whether it should be a household tool' }),
    ),
    medicalEquipment: t.Optional(
      t.BooleanString({ description: 'Whether it should be a medical equipment' }),
    ),
    transporterTechnology: t.Optional(
      t.BooleanString({ description: "Whether it's a transporter technology" }),
    ),
  }),
} as const

export type TechnologyModel = {
  [k in keyof typeof TechnologyModel]: UnwrapSchema<(typeof TechnologyModel)[k]>
}
