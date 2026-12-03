import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphOrganizationalBrandingLocalizationCollectionResponseSchema,
  MicrosoftGraphOrganizationalBrandingLocalizationSchema,
} from '../components'

const t = initTRPC.create()

export const localizationsRouter = t.router({
  getLocalizations: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'backgroundColor',
            'backgroundColor desc',
            'backgroundImage',
            'backgroundImage desc',
            'backgroundImageRelativeUrl',
            'backgroundImageRelativeUrl desc',
            'bannerLogo',
            'bannerLogo desc',
            'bannerLogoRelativeUrl',
            'bannerLogoRelativeUrl desc',
            'cdnList',
            'cdnList desc',
            'signInPageText',
            'signInPageText desc',
            'squareLogo',
            'squareLogo desc',
            'squareLogoRelativeUrl',
            'squareLogoRelativeUrl desc',
            'usernameHintText',
            'usernameHintText desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'backgroundColor' | 'backgroundImage' | 'backgroundImageRelativeUrl' | 'bannerLogo' | 'bannerLogoRelativeUrl' | 'cdnList' | 'signInPageText' | 'squareLogo' | 'squareLogoRelativeUrl' | 'usernameHintText'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphOrganizationalBrandingLocalizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLocalizations: t.procedure
    .input(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
    .output(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationsOrganizationalBrandingLocalizationId: t.procedure
    .input(
      type({
        'organizationalBrandingLocalization-id': 'string',
        '$select?': type(
          "'id' | 'backgroundColor' | 'backgroundImage' | 'backgroundImageRelativeUrl' | 'bannerLogo' | 'bannerLogoRelativeUrl' | 'cdnList' | 'signInPageText' | 'squareLogo' | 'squareLogoRelativeUrl' | 'usernameHintText'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocalizationsOrganizationalBrandingLocalizationId: t.procedure
    .input(type({ 'organizationalBrandingLocalization-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLocalizationsOrganizationalBrandingLocalizationId: t.procedure
    .input(
      type({
        'organizationalBrandingLocalization-id': 'string',
        body: MicrosoftGraphOrganizationalBrandingLocalizationSchema,
      }),
    )
    .output(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage: t.procedure
    .input(type({ 'organizationalBrandingLocalization-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage: t.procedure
    .input(type({ 'organizationalBrandingLocalization-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationsOrganizationalBrandingLocalizationIdBannerLogo: t.procedure
    .input(type({ 'organizationalBrandingLocalization-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocalizationsOrganizationalBrandingLocalizationIdBannerLogo: t.procedure
    .input(type({ 'organizationalBrandingLocalization-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocalizationsOrganizationalBrandingLocalizationIdSquareLogo: t.procedure
    .input(type({ 'organizationalBrandingLocalization-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocalizationsOrganizationalBrandingLocalizationIdSquareLogo: t.procedure
    .input(type({ 'organizationalBrandingLocalization-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
