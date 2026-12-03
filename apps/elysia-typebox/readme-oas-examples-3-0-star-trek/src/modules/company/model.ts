import { t, type UnwrapSchema } from 'elysia'

export const CompanyModel = {
  getCompanyQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getCompanySearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postCompanySearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postCompanySearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Company name' })),
    broadcaster: t.Optional(t.BooleanString({ description: 'Whether it should be a broadcaster' })),
    collectibleCompany: t.Optional(
      t.BooleanString({ description: 'Whether it should be a collectible company' }),
    ),
    conglomerate: t.Optional(
      t.BooleanString({ description: 'Whether it should be a conglomerate' }),
    ),
    digitalVisualEffectsCompany: t.Optional(
      t.BooleanString({ description: 'Whether it should be a digital visual effects company' }),
    ),
    distributor: t.Optional(t.BooleanString({ description: 'Whether it should be a distributor' })),
    gameCompany: t.Optional(
      t.BooleanString({ description: 'Whether it should be a game company' }),
    ),
    filmEquipmentCompany: t.Optional(
      t.BooleanString({ description: 'Whether it should be a film equipment company' }),
    ),
    makeUpEffectsStudio: t.Optional(
      t.BooleanString({ description: 'Whether it should be a make-up effects studio' }),
    ),
    mattePaintingCompany: t.Optional(
      t.BooleanString({ description: 'Whether it should be a matte painting company' }),
    ),
    modelAndMiniatureEffectsCompany: t.Optional(
      t.BooleanString({
        description: 'Whether it should be a model and miniature effects company',
      }),
    ),
    postProductionCompany: t.Optional(
      t.BooleanString({ description: 'Whether it should be a post-production company' }),
    ),
    productionCompany: t.Optional(
      t.BooleanString({ description: 'Whether it should be a production company' }),
    ),
    propCompany: t.Optional(
      t.BooleanString({ description: 'Whether it should be a prop company' }),
    ),
    recordLabel: t.Optional(
      t.BooleanString({ description: 'Whether it should be a record label' }),
    ),
    specialEffectsCompany: t.Optional(
      t.BooleanString({ description: 'Whether it should be a special effects company' }),
    ),
    tvAndFilmProductionCompany: t.Optional(
      t.BooleanString({ description: 'Whether it should be a TV and film production company' }),
    ),
    videoGameCompany: t.Optional(
      t.BooleanString({ description: 'Whether it should be a video game company' }),
    ),
  }),
} as const

export type CompanyModel = {
  [k in keyof typeof CompanyModel]: UnwrapSchema<(typeof CompanyModel)[k]>
}
