import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  ThemeBackgroundFillsSchema,
  ThemeColorsSchema,
  ThemeCustomColorsSchema,
  ThemeEffectMapSchema,
  ThemeFillsSchema,
  ThemeFontsSchema,
  ThemeIntensitySchema,
  ThemeLineMapSchema,
  ThemeThemesDetailsSchema,
  ThemeThemesSchema,
} from '../components'

const t = initTRPC.create()

export const ThemesRouter = t.router({
  getThemesBackgroundFillsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ThemeBackgroundFillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesChildObjectsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type(ChildObjectsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesColorsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ThemeColorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesCustomColorsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ThemeCustomColorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesDetailsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ThemeThemesDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesEffectMapId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ThemeEffectMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesFillsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ThemeFillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesFontsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ThemeFontsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesIntensity: t.procedure.output(type(ThemeIntensitySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getThemesIntensityTypeIdTypeId: t.procedure
    .input(type({ type_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ThemeIntensitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesIntensityId: t.procedure
    .input(type({ id: type('string.uuid').describe('') }))
    .output(ThemeIntensitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesLineMapId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(ThemeLineMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesOpenOfficeXmlId: t.procedure
    .input(type({ id: 'string.uuid', 'updated?': 'boolean' }))
    .output(OoxmlDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putThemesOpenOfficeXmlId: t.procedure
    .input(type({ id: 'string', 'openOfficeXml?': 'string | null', 'type?': 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesSvgId: t.procedure
    .input(type({ id: 'string.uuid', 'use_cache?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getThemesId: t.procedure
    .input(type({ id: type('string.uuid').describe('An Id of the respository DTO elemennt') }))
    .output(ThemeThemesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
