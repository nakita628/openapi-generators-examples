import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AcceptTermsOfServiceResponseSchema,
  BusinessLinesSchema,
  CalculatePciStatusResponseSchema,
  CalculateTermsOfServiceStatusResponseSchema,
  CheckTaxElectronicDeliveryConsentResponseSchema,
  DataReviewConfirmationResponseSchema,
  GeneratePciDescriptionResponseSchema,
  GetAcceptedTermsOfServiceDocumentResponseSchema,
  GetPciQuestionnaireInfosResponseSchema,
  GetPciQuestionnaireResponseSchema,
  GetTermsOfServiceAcceptanceInfosResponseSchema,
  GetTermsOfServiceDocumentResponseSchema,
  IndividualSchema,
  LegalEntityAssociationSchema,
  LegalEntityCapabilitySchema,
  LegalEntityInfoRequiredTypeSchema,
  LegalEntitySchema,
  OnboardingLinkSchema,
  OnboardingLinkSettingsSchema,
  OrganizationSchema,
  PciSigningResponseSchema,
  SoleProprietorshipSchema,
  TrustSchema,
  UnincorporatedPartnershipSchema,
  VerificationErrorsSchema,
} from '../components'

const t = initTRPC.create()

export const legalEntitiesRouter = t.router({
  postLegalEntities: t.procedure
    .input(Schema.toStandardSchemaV1(LegalEntityInfoRequiredTypeSchema))
    .output(Schema.toStandardSchemaV1(LegalEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalEntitiesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(LegalEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLegalEntitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          capabilities: Schema.optionalKey(
            Schema.Record(Schema.String, LegalEntityCapabilitySchema).annotate({
              description:
                'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
            }),
          ),
          entityAssociations: Schema.optionalKey(
            Schema.Array(LegalEntityAssociationSchema).annotate({
              description:
                'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
            }),
          ),
          individual: Schema.optionalKey(
            IndividualSchema.annotate({
              description:
                'Information about the individual. Required if `type` is **individual**.',
            }),
          ),
          organization: Schema.optionalKey(
            OrganizationSchema.annotate({
              description:
                'Information about the organization. Required if `type` is **organization**.',
            }),
          ),
          reference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 150, {
                expected: 'a string of at most 150 characters',
              }),
            ).annotate({
              description: 'Your reference for the legal entity, maximum 150 characters.',
            }),
          ),
          soleProprietorship: Schema.optionalKey(
            SoleProprietorshipSchema.annotate({
              description:
                'Information about the sole proprietorship. Required if `type` is **soleProprietorship**.',
            }),
          ),
          trust: Schema.optionalKey(
            TrustSchema.annotate({
              description: 'Information about the trust. Required if `type` is **trust**.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'individual',
              'organization',
              'soleProprietorship',
              'trust',
              'unincorporatedPartnership',
            ]).annotate({
              description:
                'The type of legal entity.\n\nPossible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
            }),
          ),
          unincorporatedPartnership: Schema.optionalKey(
            UnincorporatedPartnershipSchema.annotate({
              description:
                'Information about the unincorporated partnership. Required if `type` is **unincorporatedPartnership**.',
            }),
          ),
          verificationPlan: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LegalEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereference: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          termsofserviceacceptancereference: Schema.String,
          termsOfServiceDocumentFormat: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAcceptedTermsOfServiceDocumentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalEntitiesIdBusinessLines: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BusinessLinesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdCheckTaxElectronicDeliveryConsent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CheckTaxElectronicDeliveryConsentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdCheckVerificationErrors: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(VerificationErrorsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdConfirmDataReview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DataReviewConfirmationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdOnboardingLinks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The language that will be used for the page, specified by a combination of two letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language and [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country codes. See possible valuesfor [marketplaces](https://docs.adyen.com/marketplaces/onboard-users/hosted#supported-languages) or [platforms](https://docs.adyen.com/platforms/onboard-users/hosted#supported-languages). \n\nIf not specified in the request or if the language is not supported, the page uses the browser language. If the browser language is not supported, the page uses **en-US** by default.',
            }),
          ),
          redirectUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL where the user is redirected after they complete hosted onboarding.',
            }),
          ),
          settings: Schema.optionalKey(
            OnboardingLinkSettingsSchema.annotate({
              description:
                'Key-value pairs indicating the settings for the hosted onboarding page. The key represents a specific setting.',
            }),
          ),
          themeId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the hosted onboarding theme.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OnboardingLinkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalEntitiesIdPciQuestionnaires: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetPciQuestionnaireInfosResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdPciQuestionnairesGeneratePciTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          additionalSalesChannels: Schema.optionalKey(
            Schema.Array(Schema.Literals(['eCommerce', 'ecomMoto', 'pos', 'posMoto'])).annotate({
              description:
                'An array of additional sales channels to generate PCI questionnaires. Include the relevant sales channels if you need your user to sign PCI questionnaires. Not required if you [create stores](https://docs.adyen.com/platforms) and [add payment methods](https://docs.adyen.com/adyen-for-platforms-model) before you generate the questionnaires.\n\nPossible values:\n*  **eCommerce**\n*  **pos**\n*  **ecomMoto**\n*  **posMoto**\n\n',
            }),
          ),
          language: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Sets the language of the PCI questionnaire. Its value is a two-character [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1) language code, for example, **en**.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GeneratePciDescriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdPciQuestionnairesSignPciTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          pciTemplateReferences: Schema.Array(Schema.String).annotate({
            description: 'The array of Adyen-generated unique identifiers for the questionnaires.',
          }),
          signedBy: Schema.String.annotate({
            description:
              'The [legal entity ID](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) of the individual who signs the PCI questionnaire.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PciSigningResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdPciQuestionnairesSigningRequired: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          additionalSalesChannels: Schema.optionalKey(
            Schema.Array(Schema.Literals(['eCommerce', 'ecomMoto', 'pos', 'posMoto'])).annotate({
              description:
                'An array of additional sales channels to generate PCI questionnaires. Include the relevant sales channels if you need your user to sign PCI questionnaires. Not required if you [create stores](https://docs.adyen.com/platforms) and [add payment methods](https://docs.adyen.com/adyen-for-platforms-model) before you generate the questionnaires.\n\nPossible values:\n*  **eCommerce**\n*  **pos**\n*  **ecomMoto**\n*  **posMoto**\n\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CalculatePciStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalEntitiesIdPciQuestionnairesPciid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, pciid: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetPciQuestionnaireResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdSetTaxElectronicDeliveryConsent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          US1099k: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Consent to electronically deliver tax form US1099-K.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdTermsOfService: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          language: Schema.String.annotate({
            description:
              'The language to be used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible values: **en** for English or **fr** for French.',
          }),
          termsOfServiceDocumentFormat: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The requested format for the Terms of Service document. Default value: JSON. Possible values: **JSON**, **PDF**, or **TXT**.',
            }),
          ),
          type: Schema.Literals([
            'adyenAccount',
            'adyenCapital',
            'adyenCapitalCashAdvance',
            'adyenCard',
            'adyenChargeCard',
            'adyenForPlatformsAdvanced',
            'adyenForPlatformsManage',
            'adyenFranchisee',
            'adyenIssuing',
            'adyenPccr',
            'directDebit',
            'kycOnInvite',
          ]).annotate({
            description:
              'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTermsOfServiceDocumentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLegalEntitiesIdTermsOfServiceTermsofservicedocumentid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          termsofservicedocumentid: Schema.String,
          acceptedBy: Schema.String.annotate({
            description:
              'The legal entity ID of the user accepting the Terms of Service.\n\nFor organizations, this must be the individual legal entity ID of an authorized signatory for the organization.\n\nFor sole proprietorships, this must be the individual legal entity ID of the owner.\n\nFor individuals, this must be the individual legal entity id of either the individual, parent, or guardian.\n\n',
          }),
          ipAddress: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The IP address of the user accepting the Terms of Service.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AcceptTermsOfServiceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalEntitiesIdTermsOfServiceAcceptanceInfos: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetTermsOfServiceAcceptanceInfosResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalEntitiesIdTermsOfServiceStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CalculateTermsOfServiceStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdRequestPeriodicReview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
