import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ColorBasicSchema,
  ColorSchema,
  ListDescriptionSchema,
  PossibleListsSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Docs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1: t.procedure
    .input(
      type({
        'list?': PossibleListsSchema,
        'values?': 'string',
        'noduplicates?': 'boolean',
        'goodnamesonly?': 'boolean',
        'description?': 'boolean',
      }),
    )
    .output(
      type({
        'colors?': type(ColorSchema).array(),
        'paletteTitle?': type('string').describe(
          'A creatively generated name for the color palette when multiple colors are requested',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Names: t.procedure
    .input(
      type({
        'name?': type('string').narrow(
          (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
        ),
        'list?': PossibleListsSchema,
      }),
    )
    .output(
      type({
        'colors?': type(ColorBasicSchema)
          .array()
          .describe('Array of colors matching the search term'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Lists: t.procedure
    .input(type({ 'list?': PossibleListsSchema }))
    .output(
      type(
        type({
          'availableColorNameLists?': type('string[]').describe('Array of all available list keys'),
          'listDescriptions?': type({
            'default?': ListDescriptionSchema,
            'bestOf?': ListDescriptionSchema,
          }).describe('Object containing descriptions for each list'),
        }),
      ).or(ListDescriptionSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Swatch: t.procedure
    .input(
      type({ color: type('string').and(/^([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/), 'name?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
