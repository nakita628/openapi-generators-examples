import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphOrganizationalBrandingLocalizationCollectionResponseSchema,
  MicrosoftGraphOrganizationalBrandingLocalizationSchema,
  MicrosoftGraphOrganizationalBrandingSchema,
} from '../components'

const t = initTRPC.create()

export const brandingRouter = t.router({
  getBranding: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'backgroundColor' | 'backgroundImage' | 'backgroundImageRelativeUrl' | 'bannerLogo' | 'bannerLogoRelativeUrl' | 'cdnList' | 'signInPageText' | 'squareLogo' | 'squareLogoRelativeUrl' | 'usernameHintText' | 'localizations'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'localizations'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphOrganizationalBrandingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBranding: t.procedure
    .input(MicrosoftGraphOrganizationalBrandingSchema)
    .output(MicrosoftGraphOrganizationalBrandingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingBackgroundImage: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putBrandingBackgroundImage: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBrandingBannerLogo: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putBrandingBannerLogo: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBrandingLocalizations: t.procedure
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
  postBrandingLocalizations: t.procedure
    .input(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
    .output(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingLocalizationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingLocalizationsOrganizationalBrandingLocalizationId: t.procedure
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
  deleteBrandingLocalizationsOrganizationalBrandingLocalizationId: t.procedure
    .input(type({ 'organizationalBrandingLocalization-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBrandingLocalizationsOrganizationalBrandingLocalizationId: t.procedure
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
  getBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage: t.procedure
    .input(type({ 'organizationalBrandingLocalization-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage: t.procedure
    .input(type({ 'organizationalBrandingLocalization-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo: t.procedure
    .input(type({ 'organizationalBrandingLocalization-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo: t.procedure
    .input(type({ 'organizationalBrandingLocalization-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo: t.procedure
    .input(type({ 'organizationalBrandingLocalization-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo: t.procedure
    .input(type({ 'organizationalBrandingLocalization-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBrandingSquareLogo: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putBrandingSquareLogo: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
