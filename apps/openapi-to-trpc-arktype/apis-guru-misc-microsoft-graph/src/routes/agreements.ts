import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphAgreementAcceptanceCollectionResponseSchema,
  MicrosoftGraphAgreementAcceptanceSchema,
  MicrosoftGraphAgreementCollectionResponseSchema,
  MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema,
  MicrosoftGraphAgreementFileLocalizationSchema,
  MicrosoftGraphAgreementFileSchema,
  MicrosoftGraphAgreementFileVersionCollectionResponseSchema,
  MicrosoftGraphAgreementFileVersionSchema,
  MicrosoftGraphAgreementSchema,
} from '../components'

const t = initTRPC.create()

export const agreementsRouter = t.router({
  getAgreements: t.procedure
    .input(
      type({
        '$search?': 'string',
        '$select?': type(
          "'id' | 'displayName' | 'isPerDeviceAcceptanceRequired' | 'isViewingBeforeAcceptanceRequired' | 'termsExpiration' | 'userReacceptRequiredFrequency' | 'acceptances' | 'file' | 'files'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAgreementCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreements: t.procedure
    .input(MicrosoftGraphAgreementSchema)
    .output(MicrosoftGraphAgreementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementId: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        '$select?': type(
          "'id' | 'displayName' | 'isPerDeviceAcceptanceRequired' | 'isViewingBeforeAcceptanceRequired' | 'termsExpiration' | 'userReacceptRequiredFrequency' | 'acceptances' | 'file' | 'files'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAgreementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementId: t.procedure
    .input(type({ 'agreement-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementId: t.procedure
    .input(type({ 'agreement-id': 'string', body: MicrosoftGraphAgreementSchema }))
    .output(MicrosoftGraphAgreementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdAcceptances: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'agreementFileId',
            'agreementFileId desc',
            'agreementId',
            'agreementId desc',
            'deviceDisplayName',
            'deviceDisplayName desc',
            'deviceId',
            'deviceId desc',
            'deviceOSType',
            'deviceOSType desc',
            'deviceOSVersion',
            'deviceOSVersion desc',
            'expirationDateTime',
            'expirationDateTime desc',
            'recordedDateTime',
            'recordedDateTime desc',
            'state',
            'state desc',
            'userDisplayName',
            'userDisplayName desc',
            'userEmail',
            'userEmail desc',
            'userId',
            'userId desc',
            'userPrincipalName',
            'userPrincipalName desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'agreementFileId' | 'agreementId' | 'deviceDisplayName' | 'deviceId' | 'deviceOSType' | 'deviceOSVersion' | 'expirationDateTime' | 'recordedDateTime' | 'state' | 'userDisplayName' | 'userEmail' | 'userId' | 'userPrincipalName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdAcceptances: t.procedure
    .input(type({ 'agreement-id': 'string', body: MicrosoftGraphAgreementAcceptanceSchema }))
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdAcceptancesCount: t.procedure
    .input(type({ 'agreement-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        'agreementAcceptance-id': 'string',
        '$select?': type(
          "'id' | 'agreementFileId' | 'agreementId' | 'deviceDisplayName' | 'deviceId' | 'deviceOSType' | 'deviceOSVersion' | 'expirationDateTime' | 'recordedDateTime' | 'state' | 'userDisplayName' | 'userEmail' | 'userId' | 'userPrincipalName'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementIdAcceptancesAgreementAcceptanceId: t.procedure
    .input(type({ 'agreement-id': 'string', 'agreementAcceptance-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementIdAcceptancesAgreementAcceptanceId: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        'agreementAcceptance-id': 'string',
        body: MicrosoftGraphAgreementAcceptanceSchema,
      }),
    )
    .output(MicrosoftGraphAgreementAcceptanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFile: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'displayName' | 'fileData' | 'fileName' | 'isDefault' | 'isMajorVersion' | 'language' | 'localizations'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'localizations'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAgreementFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementIdFile: t.procedure
    .input(type({ 'agreement-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementIdFile: t.procedure
    .input(type({ 'agreement-id': 'string', body: MicrosoftGraphAgreementFileSchema }))
    .output(MicrosoftGraphAgreementFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizations: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'displayName' | 'displayName desc' | 'fileData' | 'fileData desc' | 'fileName' | 'fileName desc' | 'isDefault' | 'isDefault desc' | 'isMajorVersion' | 'isMajorVersion desc' | 'language' | 'language desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'displayName' | 'fileData' | 'fileName' | 'isDefault' | 'isMajorVersion' | 'language' | 'versions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'versions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdFileLocalizations: t.procedure
    .input(type({ 'agreement-id': 'string', body: MicrosoftGraphAgreementFileLocalizationSchema }))
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsCount: t.procedure
    .input(type({ 'agreement-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        'agreementFileLocalization-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'displayName' | 'fileData' | 'fileName' | 'isDefault' | 'isMajorVersion' | 'language' | 'versions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'versions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId: t.procedure
    .input(type({ 'agreement-id': 'string', 'agreementFileLocalization-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationId: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        'agreementFileLocalization-id': 'string',
        body: MicrosoftGraphAgreementFileLocalizationSchema,
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersions: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        'agreementFileLocalization-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'displayName' | 'displayName desc' | 'fileData' | 'fileData desc' | 'fileName' | 'fileName desc' | 'isDefault' | 'isDefault desc' | 'isMajorVersion' | 'isMajorVersion desc' | 'language' | 'language desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'displayName' | 'fileData' | 'fileName' | 'isDefault' | 'isMajorVersion' | 'language'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAgreementFileVersionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersions: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        'agreementFileLocalization-id': 'string',
        body: MicrosoftGraphAgreementFileVersionSchema,
      }),
    )
    .output(MicrosoftGraphAgreementFileVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsCount: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        'agreementFileLocalization-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          'agreementFileVersion-id': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'displayName' | 'fileData' | 'fileName' | 'isDefault' | 'isMajorVersion' | 'language'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          'agreementFileVersion-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAgreementsAgreementIdFileLocalizationsAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          'agreementFileVersion-id': 'string',
          body: MicrosoftGraphAgreementFileVersionSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getAgreementsAgreementIdFiles: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'displayName' | 'displayName desc' | 'fileData' | 'fileData desc' | 'fileName' | 'fileName desc' | 'isDefault' | 'isDefault desc' | 'isMajorVersion' | 'isMajorVersion desc' | 'language' | 'language desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'displayName' | 'fileData' | 'fileName' | 'isDefault' | 'isMajorVersion' | 'language' | 'versions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'versions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdFiles: t.procedure
    .input(type({ 'agreement-id': 'string', body: MicrosoftGraphAgreementFileLocalizationSchema }))
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesCount: t.procedure
    .input(type({ 'agreement-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesAgreementFileLocalizationId: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        'agreementFileLocalization-id': 'string',
        '$select?': type(
          "'id' | 'createdDateTime' | 'displayName' | 'fileData' | 'fileName' | 'isDefault' | 'isMajorVersion' | 'language' | 'versions'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'versions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgreementsAgreementIdFilesAgreementFileLocalizationId: t.procedure
    .input(type({ 'agreement-id': 'string', 'agreementFileLocalization-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAgreementsAgreementIdFilesAgreementFileLocalizationId: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        'agreementFileLocalization-id': 'string',
        body: MicrosoftGraphAgreementFileLocalizationSchema,
      }),
    )
    .output(MicrosoftGraphAgreementFileLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesAgreementFileLocalizationIdVersions: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        'agreementFileLocalization-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'displayName' | 'displayName desc' | 'fileData' | 'fileData desc' | 'fileName' | 'fileName desc' | 'isDefault' | 'isDefault desc' | 'isMajorVersion' | 'isMajorVersion desc' | 'language' | 'language desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'createdDateTime' | 'displayName' | 'fileData' | 'fileName' | 'isDefault' | 'isMajorVersion' | 'language'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAgreementFileVersionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgreementsAgreementIdFilesAgreementFileLocalizationIdVersions: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        'agreementFileLocalization-id': 'string',
        body: MicrosoftGraphAgreementFileVersionSchema,
      }),
    )
    .output(MicrosoftGraphAgreementFileVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsCount: t.procedure
    .input(
      type({
        'agreement-id': 'string',
        'agreementFileLocalization-id': 'string',
        '$search?': 'string',
        '$filter?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          'agreementFileVersion-id': 'string',
          '$select?': type(
            "'id' | 'createdDateTime' | 'displayName' | 'fileData' | 'fileName' | 'isDefault' | 'isMajorVersion' | 'language'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          'agreementFileVersion-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchAgreementsAgreementIdFilesAgreementFileLocalizationIdVersionsAgreementFileVersionId:
    t.procedure
      .input(
        type({
          'agreement-id': 'string',
          'agreementFileLocalization-id': 'string',
          'agreementFileVersion-id': 'string',
          body: MicrosoftGraphAgreementFileVersionSchema,
        }),
      )
      .output(MicrosoftGraphAgreementFileVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
