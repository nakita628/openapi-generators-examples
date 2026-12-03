import { t, type UnwrapSchema } from 'elysia'

export const SpeciesModel = {
  getSpeciesQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getSpeciesSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postSpeciesSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postSpeciesSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Species name' })),
    extinctSpecies: t.Optional(
      t.BooleanString({ description: 'Whether it should be an extinct species' }),
    ),
    warpCapableSpecies: t.Optional(
      t.BooleanString({ description: 'Whether it should be a warp-capable species' }),
    ),
    extraGalacticSpecies: t.Optional(
      t.BooleanString({ description: 'Whether it should be an extra-galactic species' }),
    ),
    humanoidSpecies: t.Optional(
      t.BooleanString({ description: 'Whether it should be a humanoid species' }),
    ),
    reptilianSpecies: t.Optional(
      t.BooleanString({ description: 'Whether it should be a reptilian species' }),
    ),
    nonCorporealSpecies: t.Optional(
      t.BooleanString({ description: 'Whether it should be a non-corporeal species' }),
    ),
    shapeshiftingSpecies: t.Optional(
      t.BooleanString({ description: 'Whether it should be a shapeshifting species' }),
    ),
    spaceborneSpecies: t.Optional(
      t.BooleanString({ description: 'Whether it should be a spaceborne species' }),
    ),
    telepathicSpecies: t.Optional(
      t.BooleanString({ description: 'Whether it should be a telepathic species' }),
    ),
    transDimensionalSpecies: t.Optional(
      t.BooleanString({ description: 'Whether it should be a trans-dimensional species' }),
    ),
    unnamedSpecies: t.Optional(
      t.BooleanString({ description: 'Whether it should be a unnamed species' }),
    ),
    alternateReality: t.Optional(
      t.BooleanString({ description: 'Whether this species should be from alternate reality' }),
    ),
  }),
} as const

export type SpeciesModel = {
  [k in keyof typeof SpeciesModel]: UnwrapSchema<(typeof SpeciesModel)[k]>
}
