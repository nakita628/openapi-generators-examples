import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AEAssessmentSchema,
  CisInstructionSchema,
  CisLineSchema,
  CisLineTypeSchema,
  CisTransactionSchema,
  CommentarySchema,
  DpsMessageSchema,
  EmployeeSchema,
  EmployeeSecretSchema,
  EmployeeSummarySchema,
  EmployerSchema,
  EmployerSecretSchema,
  EmployerSummarySchema,
  HolidaySchemeSchema,
  JournalInstructionSchema,
  JournalLineSchema,
  LinkCollectionSchema,
  LinkSchema,
  NominalCodeSchema,
  PayCodeSchema,
  PayInstructionSchema,
  PayLineSchema,
  PayRunSchema,
  PayScheduleSchema,
  PensionSchema,
  ReportLineSchema,
  ReportingInstructionSchema,
  RtiTransactionBaseSchema,
  SubContractorSchema,
  TagSchema,
  ThirdPartyTransactionSchema,
} from '../components'

const t = initTRPC.create()

export const EmployerRouter = t.router({
  getEmployerEmployerId: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(EmployerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        'Employer?': type({
          'Address?': type({
            'Address1?': type('string').describe("The addresss' line 1"),
            'Address2?': type('string').describe("The addresss' line 2"),
            'Address3?': type('string').describe("The addresss' line 3"),
            'Address4?': type('string').describe("The addresss' line 4"),
            'Country?': type('string').describe("The addresss' country"),
            'Postcode?': type('string').describe("The addresss' postcode"),
          }).describe("The employers' address"),
          'ApprenticeshipLevyAllowance?': type('number').describe(
            "The employers' apprenticeship levy allowance",
          ),
          'AutoEnrolment?': type({
            'Pension?': type({
              '@href?': type('string').describe("The links' href"),
              '@rel?': type('string').describe("The links' target type"),
              '@title?': type('string').describe("The links' title"),
            }).describe("The employer auto enrolments' pension"),
            'PostponementDate?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe("The employer auto enrolments' postponement date"),
            'PrimaryAddress?': type({
              'Address1?': type('string').describe("The addresss' line 1"),
              'Address2?': type('string').describe("The addresss' line 2"),
              'Address3?': type('string').describe("The addresss' line 3"),
              'Address4?': type('string').describe("The addresss' line 4"),
              'Country?': type('string').describe("The addresss' country"),
              'Postcode?': type('string').describe("The addresss' postcode"),
            }).describe("The employer auto enrolments' primary address"),
            'PrimaryEmail?': type('string').describe("The employer auto enrolments' primary email"),
            'PrimaryFirstName?': type('string').describe(
              "The employer auto enrolments' primary first name",
            ),
            'PrimaryJobTitle?': type('string').describe(
              "The employer auto enrolments' primary job title",
            ),
            'PrimaryLastName?': type('string').describe(
              "The employer auto enrolments' primary last name",
            ),
            'PrimaryTelephone?': type('string').describe(
              "The employer auto enrolments' primary telephone",
            ),
            'ReEnrolmentDayOffset?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe("The employer auto enrolments' re enrolment day offset"),
            'ReEnrolmentMonthOffset?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe("The employer auto enrolments' re enrolment month offset"),
            'RecentOptOutReEnrolmentExcluded?': type('boolean').describe(
              "The employer auto enrolments' recent opt out re enrolment excluded",
            ),
            'SecondaryAddress?': type({
              'Address1?': type('string').describe("The addresss' line 1"),
              'Address2?': type('string').describe("The addresss' line 2"),
              'Address3?': type('string').describe("The addresss' line 3"),
              'Address4?': type('string').describe("The addresss' line 4"),
              'Country?': type('string').describe("The addresss' country"),
              'Postcode?': type('string').describe("The addresss' postcode"),
            }).describe("The employer auto enrolments' secondary address"),
            'SecondaryEmail?': type('string').describe(
              "The employer auto enrolments' secondary email",
            ),
            'SecondaryFirstName?': type('string').describe(
              "The employer auto enrolments' secondary first name",
            ),
            'SecondaryJobTitle?': type('string').describe(
              "The employer auto enrolments' secondary job title",
            ),
            'SecondaryLastName?': type('string').describe(
              "The employer auto enrolments' secondary last name",
            ),
            'SecondaryTelephone?': type('string').describe(
              "The employer auto enrolments' secondary telephone",
            ),
            'StagingDate?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe("The employer auto enrolments' staging date"),
          }).describe("The employers' auto enrolment"),
          'BacsServiceUserNumber?': type('string').describe(
            "The employers' bacs service user number",
          ),
          'BankAccount?': type({
            'AccountName?': type('string').describe("The bank accounts' account name"),
            'AccountNumber?': type('string').describe("The bank accounts' account number"),
            'BranchName?': type('string').describe("The bank accounts' branch name"),
            'Reference?': type('string').describe("The bank accounts' reference"),
            'SortCode?': type('string').describe("The bank accounts' sort code"),
          }).describe("The employers' bank account"),
          'CalculateApprenticeshipLevy?': type('boolean').describe(
            "The employers' calculate apprenticeship levy",
          ),
          'ClaimEmploymentAllowance?': type('boolean').describe(
            "The employers' claim employment allowance",
          ),
          'ClaimSmallEmployerRelief?': type('boolean').describe(
            "The employers' claim small employer relief",
          ),
          'EffectiveDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employers' effective date"),
          'HmrcSettings?': type({
            'AccountingOfficeRef?': type('string').describe(
              "The hmrc settingss' accounting office ref",
            ),
            'COTAXRef?': type('string').describe("The hmrc settingss' c o t a x ref"),
            'ContactEmail?': type('string').describe("The hmrc settingss' contact email"),
            'ContactFax?': type('string').describe("The hmrc settingss' contact fax"),
            'ContactFirstName?': type('string').describe("The hmrc settingss' contact first name"),
            'ContactLastName?': type('string').describe("The hmrc settingss' contact last name"),
            'ContactTelephone?': type('string').describe("The hmrc settingss' contact telephone"),
            'EmploymentAllowanceOverride?': type('number').describe(
              "The hmrc settingss' employment allowance override",
            ),
            'Password?': type('string').describe("The hmrc settingss' password"),
            'SAUTR?': type('string').describe("The hmrc settingss' s a u t r"),
            'Sender?': type(
              "'Employer' | 'Individual' | 'Company' | 'Agent' | 'Bureau' | 'Partnership' | 'Trust' | 'Government' | 'ActingInCapacity' | 'Other'",
            ).describe("The hmrc settingss' sender"),
            'SenderId?': type('string').describe("The hmrc settingss' sender id"),
            'StateAidSector?': type(
              "'Agriculture' | 'FisheriesAquaculture' | 'RoadTransport' | 'Industrial' | 'NotApplicable'",
            ).describe("The hmrc settingss' state aid sector"),
            'TaxOfficeNumber?': type('string').describe("The hmrc settingss' tax office number"),
            'TaxOfficeReference?': type('string').describe(
              "The hmrc settingss' tax office reference",
            ),
          }).describe("The employers' hmrc settings"),
          'MetaData?': type({}).describe("The employers' meta data"),
          'Name?': type('string').describe("The employers' name"),
          'NextRevisionDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employers' next revision date"),
          'Region?': type("'NotSet' | 'England' | 'Scotland' | 'Wales'").describe(
            "The employers' region",
          ),
          'Revision?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The employers' revision"),
          'RuleExclusions?': type
            .enumerated(
              'None',
              'NiMissingPayInstructionRule',
              'TaxMissingPayInstructionRule',
              'TaxCodeUpliftRule',
              'NiSetExpectedLetterRule',
              'NiDateOfBirthChangeRetrospectiveCRule',
              'NiDefermentStatusChangeRule',
              'NiEndContractedOutTransferRule',
              'PaymentAfterLeavingTaxCodeRule',
              'LeaverEndInstructionsRule',
              'P45StudentLoanInstructionRule',
              'P45TaxInstructionRule',
              'P45YtdTaxRule',
              'YtdInstructionRule',
              'TaxCodeRegionChangeRule',
              'AutoEnrolmentStatusChangeRule',
              'EmployeeDeceasedRule',
              'BenefitInstructionAutoEndRule',
            )
            .describe("The employers' rule exclusions"),
          'Territory?': type("'UnitedKingdom'").describe("The employers' territory"),
        }),
      }),
    )
    .output(EmployerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerId: t.procedure.input(type({ EmployerId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchEmployerEmployerId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        'Employer?': type({
          'Address?': type({
            'Address1?': type('string').describe("The addresss' line 1"),
            'Address2?': type('string').describe("The addresss' line 2"),
            'Address3?': type('string').describe("The addresss' line 3"),
            'Address4?': type('string').describe("The addresss' line 4"),
            'Country?': type('string').describe("The addresss' country"),
            'Postcode?': type('string').describe("The addresss' postcode"),
          }).describe("The employers' address"),
          'ApprenticeshipLevyAllowance?': type('number').describe(
            "The employers' apprenticeship levy allowance",
          ),
          'AutoEnrolment?': type({
            'Pension?': type({
              '@href?': type('string').describe("The links' href"),
              '@rel?': type('string').describe("The links' target type"),
              '@title?': type('string').describe("The links' title"),
            }).describe("The employer auto enrolments' pension"),
            'PostponementDate?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe("The employer auto enrolments' postponement date"),
            'PrimaryAddress?': type({
              'Address1?': type('string').describe("The addresss' line 1"),
              'Address2?': type('string').describe("The addresss' line 2"),
              'Address3?': type('string').describe("The addresss' line 3"),
              'Address4?': type('string').describe("The addresss' line 4"),
              'Country?': type('string').describe("The addresss' country"),
              'Postcode?': type('string').describe("The addresss' postcode"),
            }).describe("The employer auto enrolments' primary address"),
            'PrimaryEmail?': type('string').describe("The employer auto enrolments' primary email"),
            'PrimaryFirstName?': type('string').describe(
              "The employer auto enrolments' primary first name",
            ),
            'PrimaryJobTitle?': type('string').describe(
              "The employer auto enrolments' primary job title",
            ),
            'PrimaryLastName?': type('string').describe(
              "The employer auto enrolments' primary last name",
            ),
            'PrimaryTelephone?': type('string').describe(
              "The employer auto enrolments' primary telephone",
            ),
            'ReEnrolmentDayOffset?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe("The employer auto enrolments' re enrolment day offset"),
            'ReEnrolmentMonthOffset?': type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe("The employer auto enrolments' re enrolment month offset"),
            'RecentOptOutReEnrolmentExcluded?': type('boolean').describe(
              "The employer auto enrolments' recent opt out re enrolment excluded",
            ),
            'SecondaryAddress?': type({
              'Address1?': type('string').describe("The addresss' line 1"),
              'Address2?': type('string').describe("The addresss' line 2"),
              'Address3?': type('string').describe("The addresss' line 3"),
              'Address4?': type('string').describe("The addresss' line 4"),
              'Country?': type('string').describe("The addresss' country"),
              'Postcode?': type('string').describe("The addresss' postcode"),
            }).describe("The employer auto enrolments' secondary address"),
            'SecondaryEmail?': type('string').describe(
              "The employer auto enrolments' secondary email",
            ),
            'SecondaryFirstName?': type('string').describe(
              "The employer auto enrolments' secondary first name",
            ),
            'SecondaryJobTitle?': type('string').describe(
              "The employer auto enrolments' secondary job title",
            ),
            'SecondaryLastName?': type('string').describe(
              "The employer auto enrolments' secondary last name",
            ),
            'SecondaryTelephone?': type('string').describe(
              "The employer auto enrolments' secondary telephone",
            ),
            'StagingDate?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ).describe("The employer auto enrolments' staging date"),
          }).describe("The employers' auto enrolment"),
          'BacsServiceUserNumber?': type('string').describe(
            "The employers' bacs service user number",
          ),
          'BankAccount?': type({
            'AccountName?': type('string').describe("The bank accounts' account name"),
            'AccountNumber?': type('string').describe("The bank accounts' account number"),
            'BranchName?': type('string').describe("The bank accounts' branch name"),
            'Reference?': type('string').describe("The bank accounts' reference"),
            'SortCode?': type('string').describe("The bank accounts' sort code"),
          }).describe("The employers' bank account"),
          'CalculateApprenticeshipLevy?': type('boolean').describe(
            "The employers' calculate apprenticeship levy",
          ),
          'ClaimEmploymentAllowance?': type('boolean').describe(
            "The employers' claim employment allowance",
          ),
          'ClaimSmallEmployerRelief?': type('boolean').describe(
            "The employers' claim small employer relief",
          ),
          'EffectiveDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employers' effective date"),
          'HmrcSettings?': type({
            'AccountingOfficeRef?': type('string').describe(
              "The hmrc settingss' accounting office ref",
            ),
            'COTAXRef?': type('string').describe("The hmrc settingss' c o t a x ref"),
            'ContactEmail?': type('string').describe("The hmrc settingss' contact email"),
            'ContactFax?': type('string').describe("The hmrc settingss' contact fax"),
            'ContactFirstName?': type('string').describe("The hmrc settingss' contact first name"),
            'ContactLastName?': type('string').describe("The hmrc settingss' contact last name"),
            'ContactTelephone?': type('string').describe("The hmrc settingss' contact telephone"),
            'EmploymentAllowanceOverride?': type('number').describe(
              "The hmrc settingss' employment allowance override",
            ),
            'Password?': type('string').describe("The hmrc settingss' password"),
            'SAUTR?': type('string').describe("The hmrc settingss' s a u t r"),
            'Sender?': type(
              "'Employer' | 'Individual' | 'Company' | 'Agent' | 'Bureau' | 'Partnership' | 'Trust' | 'Government' | 'ActingInCapacity' | 'Other'",
            ).describe("The hmrc settingss' sender"),
            'SenderId?': type('string').describe("The hmrc settingss' sender id"),
            'StateAidSector?': type(
              "'Agriculture' | 'FisheriesAquaculture' | 'RoadTransport' | 'Industrial' | 'NotApplicable'",
            ).describe("The hmrc settingss' state aid sector"),
            'TaxOfficeNumber?': type('string').describe("The hmrc settingss' tax office number"),
            'TaxOfficeReference?': type('string').describe(
              "The hmrc settingss' tax office reference",
            ),
          }).describe("The employers' hmrc settings"),
          'MetaData?': type({}).describe("The employers' meta data"),
          'Name?': type('string').describe("The employers' name"),
          'NextRevisionDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employers' next revision date"),
          'Region?': type("'NotSet' | 'England' | 'Scotland' | 'Wales'").describe(
            "The employers' region",
          ),
          'Revision?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The employers' revision"),
          'RuleExclusions?': type
            .enumerated(
              'None',
              'NiMissingPayInstructionRule',
              'TaxMissingPayInstructionRule',
              'TaxCodeUpliftRule',
              'NiSetExpectedLetterRule',
              'NiDateOfBirthChangeRetrospectiveCRule',
              'NiDefermentStatusChangeRule',
              'NiEndContractedOutTransferRule',
              'PaymentAfterLeavingTaxCodeRule',
              'LeaverEndInstructionsRule',
              'P45StudentLoanInstructionRule',
              'P45TaxInstructionRule',
              'P45YtdTaxRule',
              'YtdInstructionRule',
              'TaxCodeRegionChangeRule',
              'AutoEnrolmentStatusChangeRule',
              'EmployeeDeceasedRule',
              'BenefitInstructionAutoEndRule',
            )
            .describe("The employers' rule exclusions"),
          'Territory?': type("'UnitedKingdom'").describe("The employers' territory"),
        }),
      }),
    )
    .output(EmployerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypeCisLineTypeId: t.procedure
    .input(type({ EmployerId: 'string', CisLineTypeId: 'string' }))
    .output(CisLineTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdCisLineTypeCisLineTypeId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        CisLineTypeId: 'string',
        'CisLineType?': type({
          'Description?': type('string').describe("The cis line types' description"),
          'LineType?': type('string').describe("The cis line types' line type"),
          'NominalCode?': type({
            '@href?': type('string').describe("The links' href"),
            '@rel?': type('string').describe("The links' target type"),
            '@title?': type('string').describe("The links' title"),
          }).describe("The cis line types' nominal code"),
          'TaxTreatment?': type("'Taxable' | 'NonTaxable' | 'Notional' | 'Materials'").describe(
            "The cis line types' tax treatment",
          ),
        }),
      }),
    )
    .output(CisLineTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdCisLineTypeCisLineTypeId: t.procedure
    .input(type({ EmployerId: 'string', CisLineTypeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', CisLineTypeId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', CisLineTypeId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdCisLineTypeCisLineTypeIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', CisLineTypeId: 'string', TagId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypeCisLineTypeIdTags: t.procedure
    .input(type({ EmployerId: 'string', CisLineTypeId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypes: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdCisLineTypes: t.procedure
    .input(
      type({
        EmployerId: 'string',
        'CisLineType?': type({
          'Description?': type('string').describe("The cis line types' description"),
          'LineType?': type('string').describe("The cis line types' line type"),
          'NominalCode?': type({
            '@href?': type('string').describe("The links' href"),
            '@rel?': type('string').describe("The links' target type"),
            '@title?': type('string').describe("The links' title"),
          }).describe("The cis line types' nominal code"),
          'TaxTreatment?': type("'Taxable' | 'NonTaxable' | 'Notional' | 'Materials'").describe(
            "The cis line types' tax treatment",
          ),
        }),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypesTagTagId: t.procedure
    .input(type({ EmployerId: 'string', TagId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisLineTypesTags: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisTransactionCisTransactionId: t.procedure
    .input(type({ EmployerId: 'string', CisTransactionId: 'string' }))
    .output(CisTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdCisTransactionCisTransactionId: t.procedure
    .input(type({ EmployerId: 'string', CisTransactionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdCisTransactions: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdDpsMessageDpsMessageId: t.procedure
    .input(type({ EmployerId: 'string', DpsMessageId: 'string' }))
    .output(DpsMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdDpsMessageDpsMessageId: t.procedure
    .input(type({ EmployerId: 'string', DpsMessageId: 'string' }))
    .output(DpsMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdDpsMessageDpsMessageId: t.procedure
    .input(type({ EmployerId: 'string', DpsMessageId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdDpsMessageDpsMessageId: t.procedure
    .input(type({ EmployerId: 'string', DpsMessageId: 'string' }))
    .output(DpsMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdDpsMessages: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdDpsMessages: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeId: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string' }))
    .output(EmployeeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        'Employee?': type({
          'AEAssessmentOverride?': type(
            "'None' | 'OptOut' | 'OptIn' | 'VoluntaryJoiner' | 'ContractualPension' | 'CeasedMembership' | 'Leaver' | 'Excluded'",
          ).describe("The employees' a e assessment override"),
          'AEAssessmentOverrideDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' a e assessment override date"),
          'AEExclusionReasonCode?': type(
            "'OtherNotKnown' | 'NotAWorker' | 'NotUKWorker' | 'TemporaryUKWorker' | 'OutsideAgeRange' | 'SingleEmployeeDirector' | 'CeasedMembershipWithin12Months' | 'CeasedMembershipBeyond12Months' | 'WorkerWULSWithin12Month' | 'WorkerWULSBeyond12Month' | 'WorkerInNoticePeriod' | 'WorkerTaxProtection'",
          ).describe("The employees' a e exclusion reason code"),
          'AEPostponementDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' a e postponement date"),
          'Address?': type({
            'Address1?': type('string').describe("The addresss' line 1"),
            'Address2?': type('string').describe("The addresss' line 2"),
            'Address3?': type('string').describe("The addresss' line 3"),
            'Address4?': type('string').describe("The addresss' line 4"),
            'Country?': type('string').describe("The addresss' country"),
            'Postcode?': type('string').describe("The addresss' postcode"),
          }).describe("The employees' address"),
          'BankAccount?': type({
            'AccountName?': type('string').describe("The bank accounts' account name"),
            'AccountNumber?': type('string').describe("The bank accounts' account number"),
            'BranchName?': type('string').describe("The bank accounts' branch name"),
            'Reference?': type('string').describe("The bank accounts' reference"),
            'SortCode?': type('string').describe("The bank accounts' sort code"),
          }).describe("The employees' bank account"),
          'Code?': type('string').describe("The employees' code"),
          'DateOfBirth?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' date of birth"),
          'Deactivated?': type('boolean').describe("The employees' deactivated"),
          'DirectorshipAppointmentDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' directorship appointment date"),
          'EEACitizen?': type('boolean').describe("The employees' e e a citizen"),
          'EPM6?': type('boolean').describe("The employees' e p m6"),
          'EffectiveDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' effective date"),
          'EmployeePartner?': type({
            'FirstName?': type('string').describe("The employee partners' first name"),
            'Initials?': type('string').describe("The employee partners' initials"),
            'LastName?': type('string').describe("The employee partners' last name"),
            'MiddleName?': type('string').describe("The employee partners' middle name"),
            'NiNumber?': type('string').describe("The employee partners' ni number"),
          }).describe("The employees' employee partner"),
          'FirstName?': type('string').describe("The employees' the first name"),
          'Gender?': type("'Unknown' | 'Male' | 'Female'").describe("The employees' gender"),
          'HoursPerWeek?': type('number').describe("The employees' hours per week"),
          'Initials?': type('string').describe("The employees' initials"),
          'IrregularEmployment?': type('boolean').describe("The employees' irregular employment"),
          'IsAgencyWorker?': type('boolean').describe("The employees' is agency worker"),
          'LastName?': type('string').describe("The employees' last name"),
          'LeaverReason?': type(
            "'Resigned' | 'Dismissed' | 'Redundant' | 'Retired' | 'Deceased' | 'LegalCustody' | 'Other'",
          ).describe("The employees' leaver reason"),
          'LeavingDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' leaving date"),
          'MaritalStatus?': type(
            "'NotSet' | 'Single' | 'Married' | 'Divorced' | 'Widowed'",
          ).describe("The employees' marital status"),
          'MetaData?': type({}).describe("The employees' meta data"),
          'MiddleName?': type('string').describe("The employees' middle name"),
          'NextRevisionDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' next revision date"),
          'NiNumber?': type('string').describe("The employees' ni number"),
          'NicLiability?': type(
            "'HasOtherJob' | 'IsFemaleEntitledToReducedRate' | 'IsNotLiable' | 'IsContractedOut' | 'IsFullyLiable' | 'IsApprentice' | 'LeaverBeyond6Weeks' | 'PaymentAfterLeavingIrregular' | 'IsFreePortWorker' | 'IsNotLiableForEmployerNi'",
          ).describe("The employees' nic liability"),
          'OffPayrollWorker?': type('boolean').describe("The employees' off payroll worker"),
          'OnStrike?': type('boolean').describe("The employees' on strike"),
          'P45IssuedDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' p45 issued date"),
          'PassportNumber?': type('string').describe("The employees' passport number"),
          'PaySchedule?': type({
            '@href?': type('string').describe("The links' href"),
            '@rel?': type('string').describe("The links' target type"),
            '@title?': type('string').describe("The links' title"),
          }).describe("The employees' pay schedule"),
          'PaymentMethod?': type(
            "'NotSet' | 'Cash' | 'Cheque' | 'BACS' | 'FasterPayments' | 'Other'",
          ).describe("The employees' payment method"),
          'PaymentToANonIndividual?': type('boolean').describe(
            "The employees' payment to a non individual",
          ),
          'Region?': type("'NotSet' | 'England' | 'Scotland' | 'Wales'").describe(
            "The employees' region",
          ),
          'Revision?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The employees' revision"),
          'RuleExclusions?': type
            .enumerated(
              'None',
              'NiMissingPayInstructionRule',
              'TaxMissingPayInstructionRule',
              'TaxCodeUpliftRule',
              'NiSetExpectedLetterRule',
              'NiDateOfBirthChangeRetrospectiveCRule',
              'NiDefermentStatusChangeRule',
              'NiEndContractedOutTransferRule',
              'PaymentAfterLeavingTaxCodeRule',
              'LeaverEndInstructionsRule',
              'P45StudentLoanInstructionRule',
              'P45TaxInstructionRule',
              'P45YtdTaxRule',
              'YtdInstructionRule',
              'TaxCodeRegionChangeRule',
              'AutoEnrolmentStatusChangeRule',
              'EmployeeDeceasedRule',
              'BenefitInstructionAutoEndRule',
            )
            .describe("The employees' rule exclusions"),
          'Seconded?': type(
            "'NotSet' | 'Stay183DaysOrMore' | 'StayLessThan183Days' | 'InOutUk'",
          ).describe("The employees' seconded"),
          'StartDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' start date"),
          'StarterDeclaration?': type("'PreviouslyReported' | 'A' | 'B' | 'C'").describe(
            "The employees' starter declaration",
          ),
          'Territory?': type("'UnitedKingdom'").describe("The employees' territory"),
          'Title?': type('string').describe("The employees' title"),
          'VeteranPeriodStartDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' veteran period start date"),
          'WorkingWeek?': type(
            "'None' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'AllWeekDays' | 'Saturday' | 'Sunday' | 'AllDays'",
          ).describe("The employees' working week"),
        }),
      }),
    )
    .output(EmployeeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeId: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdEmployeeEmployeeId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        'Employee?': type({
          'AEAssessmentOverride?': type(
            "'None' | 'OptOut' | 'OptIn' | 'VoluntaryJoiner' | 'ContractualPension' | 'CeasedMembership' | 'Leaver' | 'Excluded'",
          ).describe("The employees' a e assessment override"),
          'AEAssessmentOverrideDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' a e assessment override date"),
          'AEExclusionReasonCode?': type(
            "'OtherNotKnown' | 'NotAWorker' | 'NotUKWorker' | 'TemporaryUKWorker' | 'OutsideAgeRange' | 'SingleEmployeeDirector' | 'CeasedMembershipWithin12Months' | 'CeasedMembershipBeyond12Months' | 'WorkerWULSWithin12Month' | 'WorkerWULSBeyond12Month' | 'WorkerInNoticePeriod' | 'WorkerTaxProtection'",
          ).describe("The employees' a e exclusion reason code"),
          'AEPostponementDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' a e postponement date"),
          'Address?': type({
            'Address1?': type('string').describe("The addresss' line 1"),
            'Address2?': type('string').describe("The addresss' line 2"),
            'Address3?': type('string').describe("The addresss' line 3"),
            'Address4?': type('string').describe("The addresss' line 4"),
            'Country?': type('string').describe("The addresss' country"),
            'Postcode?': type('string').describe("The addresss' postcode"),
          }).describe("The employees' address"),
          'BankAccount?': type({
            'AccountName?': type('string').describe("The bank accounts' account name"),
            'AccountNumber?': type('string').describe("The bank accounts' account number"),
            'BranchName?': type('string').describe("The bank accounts' branch name"),
            'Reference?': type('string').describe("The bank accounts' reference"),
            'SortCode?': type('string').describe("The bank accounts' sort code"),
          }).describe("The employees' bank account"),
          'Code?': type('string').describe("The employees' code"),
          'DateOfBirth?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' date of birth"),
          'Deactivated?': type('boolean').describe("The employees' deactivated"),
          'DirectorshipAppointmentDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' directorship appointment date"),
          'EEACitizen?': type('boolean').describe("The employees' e e a citizen"),
          'EPM6?': type('boolean').describe("The employees' e p m6"),
          'EffectiveDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' effective date"),
          'EmployeePartner?': type({
            'FirstName?': type('string').describe("The employee partners' first name"),
            'Initials?': type('string').describe("The employee partners' initials"),
            'LastName?': type('string').describe("The employee partners' last name"),
            'MiddleName?': type('string').describe("The employee partners' middle name"),
            'NiNumber?': type('string').describe("The employee partners' ni number"),
          }).describe("The employees' employee partner"),
          'FirstName?': type('string').describe("The employees' the first name"),
          'Gender?': type("'Unknown' | 'Male' | 'Female'").describe("The employees' gender"),
          'HoursPerWeek?': type('number').describe("The employees' hours per week"),
          'Initials?': type('string').describe("The employees' initials"),
          'IrregularEmployment?': type('boolean').describe("The employees' irregular employment"),
          'IsAgencyWorker?': type('boolean').describe("The employees' is agency worker"),
          'LastName?': type('string').describe("The employees' last name"),
          'LeaverReason?': type(
            "'Resigned' | 'Dismissed' | 'Redundant' | 'Retired' | 'Deceased' | 'LegalCustody' | 'Other'",
          ).describe("The employees' leaver reason"),
          'LeavingDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' leaving date"),
          'MaritalStatus?': type(
            "'NotSet' | 'Single' | 'Married' | 'Divorced' | 'Widowed'",
          ).describe("The employees' marital status"),
          'MetaData?': type({}).describe("The employees' meta data"),
          'MiddleName?': type('string').describe("The employees' middle name"),
          'NextRevisionDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' next revision date"),
          'NiNumber?': type('string').describe("The employees' ni number"),
          'NicLiability?': type(
            "'HasOtherJob' | 'IsFemaleEntitledToReducedRate' | 'IsNotLiable' | 'IsContractedOut' | 'IsFullyLiable' | 'IsApprentice' | 'LeaverBeyond6Weeks' | 'PaymentAfterLeavingIrregular' | 'IsFreePortWorker' | 'IsNotLiableForEmployerNi'",
          ).describe("The employees' nic liability"),
          'OffPayrollWorker?': type('boolean').describe("The employees' off payroll worker"),
          'OnStrike?': type('boolean').describe("The employees' on strike"),
          'P45IssuedDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' p45 issued date"),
          'PassportNumber?': type('string').describe("The employees' passport number"),
          'PaySchedule?': type({
            '@href?': type('string').describe("The links' href"),
            '@rel?': type('string').describe("The links' target type"),
            '@title?': type('string').describe("The links' title"),
          }).describe("The employees' pay schedule"),
          'PaymentMethod?': type(
            "'NotSet' | 'Cash' | 'Cheque' | 'BACS' | 'FasterPayments' | 'Other'",
          ).describe("The employees' payment method"),
          'PaymentToANonIndividual?': type('boolean').describe(
            "The employees' payment to a non individual",
          ),
          'Region?': type("'NotSet' | 'England' | 'Scotland' | 'Wales'").describe(
            "The employees' region",
          ),
          'Revision?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The employees' revision"),
          'RuleExclusions?': type
            .enumerated(
              'None',
              'NiMissingPayInstructionRule',
              'TaxMissingPayInstructionRule',
              'TaxCodeUpliftRule',
              'NiSetExpectedLetterRule',
              'NiDateOfBirthChangeRetrospectiveCRule',
              'NiDefermentStatusChangeRule',
              'NiEndContractedOutTransferRule',
              'PaymentAfterLeavingTaxCodeRule',
              'LeaverEndInstructionsRule',
              'P45StudentLoanInstructionRule',
              'P45TaxInstructionRule',
              'P45YtdTaxRule',
              'YtdInstructionRule',
              'TaxCodeRegionChangeRule',
              'AutoEnrolmentStatusChangeRule',
              'EmployeeDeceasedRule',
              'BenefitInstructionAutoEndRule',
            )
            .describe("The employees' rule exclusions"),
          'Seconded?': type(
            "'NotSet' | 'Stay183DaysOrMore' | 'StayLessThan183Days' | 'InOutUk'",
          ).describe("The employees' seconded"),
          'StartDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' start date"),
          'StarterDeclaration?': type("'PreviouslyReported' | 'A' | 'B' | 'C'").describe(
            "The employees' starter declaration",
          ),
          'Territory?': type("'UnitedKingdom'").describe("The employees' territory"),
          'Title?': type('string').describe("The employees' title"),
          'VeteranPeriodStartDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' veteran period start date"),
          'WorkingWeek?': type(
            "'None' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'AllWeekDays' | 'Saturday' | 'Sunday' | 'AllDays'",
          ).describe("The employees' working week"),
        }),
      }),
    )
    .output(EmployeeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentId: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string', AEAssessmentId: 'string' }))
    .output(AEAssessmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        AEAssessmentId: 'string',
        'AEAssessment?': type({
          'Age?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The a e assessments' age",
          ),
          'AssessmentCode?': type(
            "'Excluded' | 'EligibleJobHolder' | 'NonEligibleJobHolder' | 'EntitledWorker'",
          ).describe("The a e assessments' assessment code"),
          'AssessmentDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The a e assessments' assessment date"),
          'AssessmentEvent?': type(
            "'NonEnrolmentEvent' | 'AutomaticEnrolment' | 'OptIn' | 'VoluntaryJoiner' | 'ContractualEnrolment'",
          ).describe("The a e assessments' assessment event"),
          'AssessmentOverride?': type(
            "'None' | 'OptOut' | 'OptIn' | 'VoluntaryJoiner' | 'ContractualPension' | 'CeasedMembership' | 'Leaver' | 'Excluded'",
          ).describe("The a e assessments' assessment override"),
          'AssessmentResult?': type("'Inconclusive' | 'NoChange' | 'Enrol' | 'Exit'").describe(
            "The a e assessments' assessment result",
          ),
          'IsMemberOfAlternativePensionScheme?': type('boolean').describe(
            "The a e assessments' is member of alternative pension scheme",
          ),
          'OptOutWindowEndDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The a e assessments' opt out window end date"),
          'QualifyingEarnings?': type('number').describe(
            "The a e assessments' qualifying earnings",
          ),
          'ReenrolmentDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The a e assessments' reenrolment date"),
          'StatePensionAge?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The a e assessments' state pension age"),
          'StatePensionDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The a e assessments' state pension date"),
          'TaxPeriod?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The a e assessments' tax period"),
          'TaxYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The a e assessments' tax year",
          ),
        }),
      }),
    )
    .output(AEAssessmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdAEAssessmentAEAssessmentId: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string', AEAssessmentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdAEAssessments: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdEmployeeEmployeeIdAEAssessments: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        'AEAssessment?': type({
          'Age?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The a e assessments' age",
          ),
          'AssessmentCode?': type(
            "'Excluded' | 'EligibleJobHolder' | 'NonEligibleJobHolder' | 'EntitledWorker'",
          ).describe("The a e assessments' assessment code"),
          'AssessmentDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The a e assessments' assessment date"),
          'AssessmentEvent?': type(
            "'NonEnrolmentEvent' | 'AutomaticEnrolment' | 'OptIn' | 'VoluntaryJoiner' | 'ContractualEnrolment'",
          ).describe("The a e assessments' assessment event"),
          'AssessmentOverride?': type(
            "'None' | 'OptOut' | 'OptIn' | 'VoluntaryJoiner' | 'ContractualPension' | 'CeasedMembership' | 'Leaver' | 'Excluded'",
          ).describe("The a e assessments' assessment override"),
          'AssessmentResult?': type("'Inconclusive' | 'NoChange' | 'Enrol' | 'Exit'").describe(
            "The a e assessments' assessment result",
          ),
          'IsMemberOfAlternativePensionScheme?': type('boolean').describe(
            "The a e assessments' is member of alternative pension scheme",
          ),
          'OptOutWindowEndDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The a e assessments' opt out window end date"),
          'QualifyingEarnings?': type('number').describe(
            "The a e assessments' qualifying earnings",
          ),
          'ReenrolmentDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The a e assessments' reenrolment date"),
          'StatePensionAge?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The a e assessments' state pension age"),
          'StatePensionDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The a e assessments' state pension date"),
          'TaxPeriod?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The a e assessments' tax period"),
          'TaxYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The a e assessments' tax year",
          ),
        }),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdCommentaries: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdCommentaryCommentaryId: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string', CommentaryId: 'string' }))
    .output(CommentarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdJournalLines: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string', PayInstructionId: 'string' }))
    .output(PayInstructionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        PayInstructionId: 'string',
        'PayInstruction?': type({
          'Description?': type('string').describe("The pay instructions' description"),
          'EndDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The pay instructions' end date"),
          'PayLineTag?': type('string').describe("The pay instructions' pay line tag"),
          'StartDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The pay instructions' start date"),
        }),
      }),
    )
    .output(PayInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string', PayInstructionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        PayInstructionId: 'string',
        'PayInstruction?': type({
          'Description?': type('string').describe("The pay instructions' description"),
          'EndDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The pay instructions' end date"),
          'PayLineTag?': type('string').describe("The pay instructions' pay line tag"),
          'StartDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The pay instructions' start date"),
        }),
      }),
    )
    .output(PayInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        PayInstructionId: 'string',
        TagId: 'string',
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        PayInstructionId: 'string',
        TagId: 'string',
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTagTagId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        PayInstructionId: 'string',
        TagId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionPayInstructionIdTags: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string', PayInstructionId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructions: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdEmployeeEmployeeIdPayInstructions: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        'PayInstruction?': type({
          'Description?': type('string').describe("The pay instructions' description"),
          'EndDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The pay instructions' end date"),
          'PayLineTag?': type('string').describe("The pay instructions' pay line tag"),
          'StartDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The pay instructions' start date"),
        }),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTagTagId: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string', TagId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayInstructionsTags: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineId: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string', PayLineId: 'string' }))
    .output(PayLineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagId: t.procedure
    .input(
      type({ EmployerId: 'string', EmployeeId: 'string', PayLineId: 'string', TagId: 'string' }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagId: t.procedure
    .input(
      type({ EmployerId: 'string', EmployeeId: 'string', PayLineId: 'string', TagId: 'string' }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTagTagId: t.procedure
    .input(
      type({ EmployerId: 'string', EmployeeId: 'string', PayLineId: 'string', TagId: 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinePayLineIdTags: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string', PayLineId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLines: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinesTagTagId: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string', TagId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayLinesTags: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdPayRuns: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumber: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string', RevisionNumber: 'string' }))
    .output(EmployeeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumber: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string', RevisionNumber: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdRevisionRevisionNumberSummary: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string', RevisionNumber: 'string' }))
    .output(EmployeeSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdRevisions: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdRevisionsSummary: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdSecretSecretId: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string', SecretId: 'string' }))
    .output(EmployeeSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdSecretSecretId: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string', SecretId: 'string' }))
    .output(EmployeeSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdSecretSecretId: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string', SecretId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdSecrets: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdEmployeeEmployeeIdSecrets: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string' }))
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdSummary: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string' }))
    .output(EmployeeSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdEmployeeEmployeeIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string', TagId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdTagTagIdEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        TagId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdTags: t.procedure
    .input(type({ EmployerId: 'string', EmployeeId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdTagsEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(EmployeeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEmployeeEmployeeIdEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeeEmployeeIdEffectiveDateSummary: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EmployeeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(EmployeeSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployees: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdEmployees: t.procedure
    .input(
      type({
        EmployerId: 'string',
        'Employee?': type({
          'AEAssessmentOverride?': type(
            "'None' | 'OptOut' | 'OptIn' | 'VoluntaryJoiner' | 'ContractualPension' | 'CeasedMembership' | 'Leaver' | 'Excluded'",
          ).describe("The employees' a e assessment override"),
          'AEAssessmentOverrideDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' a e assessment override date"),
          'AEExclusionReasonCode?': type(
            "'OtherNotKnown' | 'NotAWorker' | 'NotUKWorker' | 'TemporaryUKWorker' | 'OutsideAgeRange' | 'SingleEmployeeDirector' | 'CeasedMembershipWithin12Months' | 'CeasedMembershipBeyond12Months' | 'WorkerWULSWithin12Month' | 'WorkerWULSBeyond12Month' | 'WorkerInNoticePeriod' | 'WorkerTaxProtection'",
          ).describe("The employees' a e exclusion reason code"),
          'AEPostponementDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' a e postponement date"),
          'Address?': type({
            'Address1?': type('string').describe("The addresss' line 1"),
            'Address2?': type('string').describe("The addresss' line 2"),
            'Address3?': type('string').describe("The addresss' line 3"),
            'Address4?': type('string').describe("The addresss' line 4"),
            'Country?': type('string').describe("The addresss' country"),
            'Postcode?': type('string').describe("The addresss' postcode"),
          }).describe("The employees' address"),
          'BankAccount?': type({
            'AccountName?': type('string').describe("The bank accounts' account name"),
            'AccountNumber?': type('string').describe("The bank accounts' account number"),
            'BranchName?': type('string').describe("The bank accounts' branch name"),
            'Reference?': type('string').describe("The bank accounts' reference"),
            'SortCode?': type('string').describe("The bank accounts' sort code"),
          }).describe("The employees' bank account"),
          'Code?': type('string').describe("The employees' code"),
          'DateOfBirth?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' date of birth"),
          'Deactivated?': type('boolean').describe("The employees' deactivated"),
          'DirectorshipAppointmentDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' directorship appointment date"),
          'EEACitizen?': type('boolean').describe("The employees' e e a citizen"),
          'EPM6?': type('boolean').describe("The employees' e p m6"),
          'EffectiveDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' effective date"),
          'EmployeePartner?': type({
            'FirstName?': type('string').describe("The employee partners' first name"),
            'Initials?': type('string').describe("The employee partners' initials"),
            'LastName?': type('string').describe("The employee partners' last name"),
            'MiddleName?': type('string').describe("The employee partners' middle name"),
            'NiNumber?': type('string').describe("The employee partners' ni number"),
          }).describe("The employees' employee partner"),
          'FirstName?': type('string').describe("The employees' the first name"),
          'Gender?': type("'Unknown' | 'Male' | 'Female'").describe("The employees' gender"),
          'HoursPerWeek?': type('number').describe("The employees' hours per week"),
          'Initials?': type('string').describe("The employees' initials"),
          'IrregularEmployment?': type('boolean').describe("The employees' irregular employment"),
          'IsAgencyWorker?': type('boolean').describe("The employees' is agency worker"),
          'LastName?': type('string').describe("The employees' last name"),
          'LeaverReason?': type(
            "'Resigned' | 'Dismissed' | 'Redundant' | 'Retired' | 'Deceased' | 'LegalCustody' | 'Other'",
          ).describe("The employees' leaver reason"),
          'LeavingDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' leaving date"),
          'MaritalStatus?': type(
            "'NotSet' | 'Single' | 'Married' | 'Divorced' | 'Widowed'",
          ).describe("The employees' marital status"),
          'MetaData?': type({}).describe("The employees' meta data"),
          'MiddleName?': type('string').describe("The employees' middle name"),
          'NextRevisionDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' next revision date"),
          'NiNumber?': type('string').describe("The employees' ni number"),
          'NicLiability?': type(
            "'HasOtherJob' | 'IsFemaleEntitledToReducedRate' | 'IsNotLiable' | 'IsContractedOut' | 'IsFullyLiable' | 'IsApprentice' | 'LeaverBeyond6Weeks' | 'PaymentAfterLeavingIrregular' | 'IsFreePortWorker' | 'IsNotLiableForEmployerNi'",
          ).describe("The employees' nic liability"),
          'OffPayrollWorker?': type('boolean').describe("The employees' off payroll worker"),
          'OnStrike?': type('boolean').describe("The employees' on strike"),
          'P45IssuedDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' p45 issued date"),
          'PassportNumber?': type('string').describe("The employees' passport number"),
          'PaySchedule?': type({
            '@href?': type('string').describe("The links' href"),
            '@rel?': type('string').describe("The links' target type"),
            '@title?': type('string').describe("The links' title"),
          }).describe("The employees' pay schedule"),
          'PaymentMethod?': type(
            "'NotSet' | 'Cash' | 'Cheque' | 'BACS' | 'FasterPayments' | 'Other'",
          ).describe("The employees' payment method"),
          'PaymentToANonIndividual?': type('boolean').describe(
            "The employees' payment to a non individual",
          ),
          'Region?': type("'NotSet' | 'England' | 'Scotland' | 'Wales'").describe(
            "The employees' region",
          ),
          'Revision?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The employees' revision"),
          'RuleExclusions?': type
            .enumerated(
              'None',
              'NiMissingPayInstructionRule',
              'TaxMissingPayInstructionRule',
              'TaxCodeUpliftRule',
              'NiSetExpectedLetterRule',
              'NiDateOfBirthChangeRetrospectiveCRule',
              'NiDefermentStatusChangeRule',
              'NiEndContractedOutTransferRule',
              'PaymentAfterLeavingTaxCodeRule',
              'LeaverEndInstructionsRule',
              'P45StudentLoanInstructionRule',
              'P45TaxInstructionRule',
              'P45YtdTaxRule',
              'YtdInstructionRule',
              'TaxCodeRegionChangeRule',
              'AutoEnrolmentStatusChangeRule',
              'EmployeeDeceasedRule',
              'BenefitInstructionAutoEndRule',
            )
            .describe("The employees' rule exclusions"),
          'Seconded?': type(
            "'NotSet' | 'Stay183DaysOrMore' | 'StayLessThan183Days' | 'InOutUk'",
          ).describe("The employees' seconded"),
          'StartDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' start date"),
          'StarterDeclaration?': type("'PreviouslyReported' | 'A' | 'B' | 'C'").describe(
            "The employees' starter declaration",
          ),
          'Territory?': type("'UnitedKingdom'").describe("The employees' territory"),
          'Title?': type('string').describe("The employees' title"),
          'VeteranPeriodStartDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The employees' veteran period start date"),
          'WorkingWeek?': type(
            "'None' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'AllWeekDays' | 'Saturday' | 'Sunday' | 'AllDays'",
          ).describe("The employees' working week"),
        }),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesSummary: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesTagTagId: t.procedure
    .input(type({ EmployerId: 'string', TagId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesTags: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEmployeesEffectiveDateSummary: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeId: t.procedure
    .input(type({ EmployerId: 'string', HolidaySchemeId: 'string' }))
    .output(HolidaySchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdHolidaySchemeHolidaySchemeId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        HolidaySchemeId: 'string',
        'HolidayScheme?': type({
          'AccrualPayCodes?': type({ 'PayCode?': 'string[]' }).describe(
            "The holiday schemes' accrual pay codes",
          ),
          'AllowExceedAnnualEntitlement?': type('boolean').describe(
            "The holiday schemes' allow exceed annual entitlement",
          ),
          'AllowNegativeBalance?': type('boolean').describe(
            "The holiday schemes' allow negative balance",
          ),
          'AnnualEntitlementWeeks?': type('number').describe(
            "The holiday schemes' annual entitlement weeks",
          ),
          'BankHolidayInclusive?': type('boolean').describe(
            "The holiday schemes' bank holiday inclusive",
          ),
          'Code?': type('string').describe("The holiday schemes' code"),
          'EffectiveDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The holiday schemes' effective date"),
          'MaxCarryOverDays?': type('number').describe("The holiday schemes' max carry over days"),
          'NextRevisionDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The holiday schemes' next revision date"),
          'OffsetPayment?': type('boolean').describe("The holiday schemes' offset payment"),
          'Revision?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The holiday schemes' revision"),
          'SchemeCeasedDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The holiday schemes' scheme ceased date"),
          'SchemeKey?': type('string').describe("The holiday schemes' scheme key"),
          'SchemeName?': type('string').describe("The holiday schemes' scheme name"),
          'YearStartDay?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The holiday schemes' year start day"),
          'YearStartMonth?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The holiday schemes' year start month"),
        }),
      }),
    )
    .output(HolidaySchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeId: t.procedure
    .input(type({ EmployerId: 'string', HolidaySchemeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdHolidaySchemeHolidaySchemeId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        HolidaySchemeId: 'string',
        'HolidayScheme?': type({
          'AccrualPayCodes?': type({ 'PayCode?': 'string[]' }).describe(
            "The holiday schemes' accrual pay codes",
          ),
          'AllowExceedAnnualEntitlement?': type('boolean').describe(
            "The holiday schemes' allow exceed annual entitlement",
          ),
          'AllowNegativeBalance?': type('boolean').describe(
            "The holiday schemes' allow negative balance",
          ),
          'AnnualEntitlementWeeks?': type('number').describe(
            "The holiday schemes' annual entitlement weeks",
          ),
          'BankHolidayInclusive?': type('boolean').describe(
            "The holiday schemes' bank holiday inclusive",
          ),
          'Code?': type('string').describe("The holiday schemes' code"),
          'EffectiveDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The holiday schemes' effective date"),
          'MaxCarryOverDays?': type('number').describe("The holiday schemes' max carry over days"),
          'NextRevisionDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The holiday schemes' next revision date"),
          'OffsetPayment?': type('boolean').describe("The holiday schemes' offset payment"),
          'Revision?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The holiday schemes' revision"),
          'SchemeCeasedDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The holiday schemes' scheme ceased date"),
          'SchemeKey?': type('string').describe("The holiday schemes' scheme key"),
          'SchemeName?': type('string').describe("The holiday schemes' scheme name"),
          'YearStartDay?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The holiday schemes' year start day"),
          'YearStartMonth?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The holiday schemes' year start month"),
        }),
      }),
    )
    .output(HolidaySchemeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumber: t.procedure
    .input(type({ EmployerId: 'string', HolidaySchemeId: 'string', RevisionNumber: 'string' }))
    .output(HolidaySchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisionRevisionNumber: t.procedure
    .input(type({ EmployerId: 'string', HolidaySchemeId: 'string', RevisionNumber: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdRevisions: t.procedure
    .input(type({ EmployerId: 'string', HolidaySchemeId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', HolidaySchemeId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', HolidaySchemeId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', HolidaySchemeId: 'string', TagId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagTagIdEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        HolidaySchemeId: 'string',
        TagId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTags: t.procedure
    .input(type({ EmployerId: 'string', HolidaySchemeId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdTagsEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        HolidaySchemeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        HolidaySchemeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(HolidaySchemeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdHolidaySchemeHolidaySchemeIdEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        HolidaySchemeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemes: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdHolidaySchemes: t.procedure
    .input(
      type({
        EmployerId: 'string',
        'HolidayScheme?': type({
          'AccrualPayCodes?': type({ 'PayCode?': 'string[]' }).describe(
            "The holiday schemes' accrual pay codes",
          ),
          'AllowExceedAnnualEntitlement?': type('boolean').describe(
            "The holiday schemes' allow exceed annual entitlement",
          ),
          'AllowNegativeBalance?': type('boolean').describe(
            "The holiday schemes' allow negative balance",
          ),
          'AnnualEntitlementWeeks?': type('number').describe(
            "The holiday schemes' annual entitlement weeks",
          ),
          'BankHolidayInclusive?': type('boolean').describe(
            "The holiday schemes' bank holiday inclusive",
          ),
          'Code?': type('string').describe("The holiday schemes' code"),
          'EffectiveDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The holiday schemes' effective date"),
          'MaxCarryOverDays?': type('number').describe("The holiday schemes' max carry over days"),
          'NextRevisionDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The holiday schemes' next revision date"),
          'OffsetPayment?': type('boolean').describe("The holiday schemes' offset payment"),
          'Revision?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The holiday schemes' revision"),
          'SchemeCeasedDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The holiday schemes' scheme ceased date"),
          'SchemeKey?': type('string').describe("The holiday schemes' scheme key"),
          'SchemeName?': type('string').describe("The holiday schemes' scheme name"),
          'YearStartDay?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The holiday schemes' year start day"),
          'YearStartMonth?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The holiday schemes' year start month"),
        }),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemesTagTagId: t.procedure
    .input(type({ EmployerId: 'string', TagId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemesTags: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdHolidaySchemesEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalInstructionJournalInstructionId: t.procedure
    .input(type({ EmployerId: 'string', JournalInstructionId: 'string' }))
    .output(JournalInstructionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdJournalInstructionJournalInstructionId: t.procedure
    .input(type({ EmployerId: 'string', JournalInstructionId: 'string' }))
    .output(JournalInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdJournalInstructionJournalInstructionId: t.procedure
    .input(type({ EmployerId: 'string', JournalInstructionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalInstructions: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdJournalInstructions: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLineJournalLineId: t.procedure
    .input(type({ EmployerId: 'string', JournalLineId: 'string' }))
    .output(JournalLineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLineJournalLineIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', JournalLineId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdJournalLineJournalLineIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', JournalLineId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdJournalLineJournalLineIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', JournalLineId: 'string', TagId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLineJournalLineIdTags: t.procedure
    .input(type({ EmployerId: 'string', JournalLineId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLines: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLinesTagTagId: t.procedure
    .input(type({ EmployerId: 'string', TagId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdJournalLinesTags: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdNominalCodeNominalCodeId: t.procedure
    .input(type({ EmployerId: 'string', NominalCodeId: 'string' }))
    .output(NominalCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdNominalCodeNominalCodeId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        NominalCodeId: 'string',
        'NominalCode?': type({
          'Description?': type('string').describe("The nominal codes' description"),
          'Key?': type('string').describe("The nominal codes' key"),
        }),
      }),
    )
    .output(NominalCodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdNominalCodeNominalCodeId: t.procedure
    .input(type({ EmployerId: 'string', NominalCodeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdNominalCodeNominalCodeIdPayCodes: t.procedure
    .input(type({ EmployerId: 'string', NominalCodeId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdNominalCodes: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdNominalCodes: t.procedure
    .input(
      type({
        EmployerId: 'string',
        'NominalCode?': type({
          'Description?': type('string').describe("The nominal codes' description"),
          'Key?': type('string').describe("The nominal codes' key"),
        }),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeId: t.procedure
    .input(type({ EmployerId: 'string', PayCodeId: 'string' }))
    .output(PayCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPayCodePayCodeId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        PayCodeId: 'string',
        'PayCode?': type({
          'Benefit?': type('boolean').describe("The pay codes' benefit"),
          'Code?': type('string').describe("The pay codes' code"),
          'Description?': type('string').describe("The pay codes' description"),
          'EffectiveDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The pay codes' effective date"),
          'MetaData?': type({}).describe("The pay codes' meta data"),
          'NextRevisionDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The pay codes' next revision date"),
          'Niable?': type('boolean').describe("The pay codes' niable"),
          'NominalCode?': type({
            '@href?': type('string').describe("The links' href"),
            '@rel?': type('string').describe("The links' target type"),
            '@title?': type('string').describe("The links' title"),
          }).describe("The pay codes' nominal code"),
          'NonArrestable?': type('boolean').describe("The pay codes' non arrestable"),
          'Notional?': type('boolean').describe("The pay codes' notional"),
          'Readonly?': type('boolean').describe("The pay codes' readonly"),
          'Region?': type("'NotSet' | 'England' | 'Scotland' | 'Wales'").describe(
            "The pay codes' region",
          ),
          'Revision?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The pay codes' revision"),
          'Taxable?': type('boolean').describe("The pay codes' taxable"),
          'Territory?': type("'UnitedKingdom'").describe("The pay codes' territory"),
          'Type?': type("'NotSet' | 'Payment' | 'Deduction'").describe("The pay codes' type"),
        }),
      }),
    )
    .output(PayCodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPayCodePayCodeId: t.procedure
    .input(type({ EmployerId: 'string', PayCodeId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdPayCodePayCodeId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        PayCodeId: 'string',
        'PayCode?': type({
          'Benefit?': type('boolean').describe("The pay codes' benefit"),
          'Code?': type('string').describe("The pay codes' code"),
          'Description?': type('string').describe("The pay codes' description"),
          'EffectiveDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The pay codes' effective date"),
          'MetaData?': type({}).describe("The pay codes' meta data"),
          'NextRevisionDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The pay codes' next revision date"),
          'Niable?': type('boolean').describe("The pay codes' niable"),
          'NominalCode?': type({
            '@href?': type('string').describe("The links' href"),
            '@rel?': type('string').describe("The links' target type"),
            '@title?': type('string').describe("The links' title"),
          }).describe("The pay codes' nominal code"),
          'NonArrestable?': type('boolean').describe("The pay codes' non arrestable"),
          'Notional?': type('boolean').describe("The pay codes' notional"),
          'Readonly?': type('boolean').describe("The pay codes' readonly"),
          'Region?': type("'NotSet' | 'England' | 'Scotland' | 'Wales'").describe(
            "The pay codes' region",
          ),
          'Revision?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The pay codes' revision"),
          'Taxable?': type('boolean').describe("The pay codes' taxable"),
          'Territory?': type("'UnitedKingdom'").describe("The pay codes' territory"),
          'Type?': type("'NotSet' | 'Payment' | 'Deduction'").describe("The pay codes' type"),
        }),
      }),
    )
    .output(PayCodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumber: t.procedure
    .input(type({ EmployerId: 'string', PayCodeId: 'string', RevisionNumber: 'string' }))
    .output(PayCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPayCodePayCodeIdRevisionRevisionNumber: t.procedure
    .input(type({ EmployerId: 'string', PayCodeId: 'string', RevisionNumber: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdRevisions: t.procedure
    .input(type({ EmployerId: 'string', PayCodeId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', PayCodeId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPayCodePayCodeIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', PayCodeId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPayCodePayCodeIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', PayCodeId: 'string', TagId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdTags: t.procedure
    .input(type({ EmployerId: 'string', PayCodeId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodePayCodeIdEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        PayCodeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(PayCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPayCodePayCodeIdEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        PayCodeId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodes: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdPayCodes: t.procedure
    .input(
      type({
        EmployerId: 'string',
        'PayCode?': type({
          'Benefit?': type('boolean').describe("The pay codes' benefit"),
          'Code?': type('string').describe("The pay codes' code"),
          'Description?': type('string').describe("The pay codes' description"),
          'EffectiveDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The pay codes' effective date"),
          'MetaData?': type({}).describe("The pay codes' meta data"),
          'NextRevisionDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The pay codes' next revision date"),
          'Niable?': type('boolean').describe("The pay codes' niable"),
          'NominalCode?': type({
            '@href?': type('string').describe("The links' href"),
            '@rel?': type('string').describe("The links' target type"),
            '@title?': type('string').describe("The links' title"),
          }).describe("The pay codes' nominal code"),
          'NonArrestable?': type('boolean').describe("The pay codes' non arrestable"),
          'Notional?': type('boolean').describe("The pay codes' notional"),
          'Readonly?': type('boolean').describe("The pay codes' readonly"),
          'Region?': type("'NotSet' | 'England' | 'Scotland' | 'Wales'").describe(
            "The pay codes' region",
          ),
          'Revision?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The pay codes' revision"),
          'Taxable?': type('boolean').describe("The pay codes' taxable"),
          'Territory?': type("'UnitedKingdom'").describe("The pay codes' territory"),
          'Type?': type("'NotSet' | 'Payment' | 'Deduction'").describe("The pay codes' type"),
        }),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodesTagTagId: t.procedure
    .input(type({ EmployerId: 'string', TagId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodesTags: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPayCodesEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleId: t.procedure
    .input(type({ EmployerId: 'string', PayScheduleId: 'string' }))
    .output(PayScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPaySchedulePayScheduleId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        PayScheduleId: 'string',
        'PaySchedule?': type({
          'MetaData?': type({}).describe("The pay schedules' meta data"),
          'Name?': type('string').describe("The pay schedules' name"),
          'PayFrequency?': type(
            "'Weekly' | 'Monthly' | 'TwoWeekly' | 'FourWeekly' | 'Yearly'",
          ).describe("The pay schedules' pay frequency"),
        }),
      }),
    )
    .output(PayScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleId: t.procedure
    .input(type({ EmployerId: 'string', PayScheduleId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdEmployees: t.procedure
    .input(type({ EmployerId: 'string', PayScheduleId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdEmployeesEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        PayScheduleId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunId: t.procedure
    .input(type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' }))
    .output(PayRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunId: t.procedure
    .input(type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdAEAssessments: t.procedure
    .input(type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdCommentaries: t.procedure
    .input(type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        PayScheduleId: 'string',
        PayRunId: 'string',
        EmployeeId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployeeEmployeeIdCommentary:
    t.procedure
      .input(
        type({
          EmployerId: 'string',
          PayScheduleId: 'string',
          PayRunId: 'string',
          EmployeeId: 'string',
        }),
      )
      .output(CommentarySchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdEmployees: t.procedure
    .input(type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdJournalLines: t.procedure
    .input(type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdPayLines: t.procedure
    .input(type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdReportLines: t.procedure
    .input(type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagId: t.procedure
    .input(
      type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string', TagId: 'string' }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagId: t.procedure
    .input(
      type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string', TagId: 'string' }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTagTagId: t.procedure
    .input(
      type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string', TagId: 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunPayRunIdTags: t.procedure
    .input(type({ EmployerId: 'string', PayScheduleId: 'string', PayRunId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRuns: t.procedure
    .input(type({ EmployerId: 'string', PayScheduleId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTagTagId: t.procedure
    .input(type({ EmployerId: 'string', PayScheduleId: 'string', TagId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdPayRunsTags: t.procedure
    .input(type({ EmployerId: 'string', PayScheduleId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', PayScheduleId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPaySchedulePayScheduleIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', PayScheduleId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPaySchedulePayScheduleIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', PayScheduleId: 'string', TagId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulePayScheduleIdTags: t.procedure
    .input(type({ EmployerId: 'string', PayScheduleId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedules: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdPaySchedules: t.procedure
    .input(
      type({
        EmployerId: 'string',
        'PaySchedule?': type({
          'MetaData?': type({}).describe("The pay schedules' meta data"),
          'Name?': type('string').describe("The pay schedules' name"),
          'PayFrequency?': type(
            "'Weekly' | 'Monthly' | 'TwoWeekly' | 'FourWeekly' | 'Yearly'",
          ).describe("The pay schedules' pay frequency"),
        }),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulesTagTagId: t.procedure
    .input(type({ EmployerId: 'string', TagId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPaySchedulesTags: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionPensionId: t.procedure
    .input(type({ EmployerId: 'string', PensionId: 'string' }))
    .output(PensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdPensionPensionId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        PensionId: 'string',
        'Pension?': type({
          'AECompatible?': type('boolean').describe("The pensions' a e compatible"),
          'Certification?': type("'NotSet' | 'Set1' | 'Set2' | 'Set3'").describe(
            "The pensions' certification",
          ),
          'Code?': type('string').describe("The pensions' code"),
          'ContributionDeductionDay?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The pensions' contribution deduction day"),
          'EffectiveDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The pensions' effective date"),
          'EmployeeContributionCash?': type('number').describe(
            "The pensions' employee contribution cash",
          ),
          'EmployeeContributionPercent?': type('number').describe(
            "The pensions' employee contribution percent",
          ),
          'EmployerContributionCash?': type('number').describe(
            "The pensions' employer contribution cash",
          ),
          'EmployerContributionPercent?': type('number').describe(
            "The pensions' employer contribution percent",
          ),
          'EmployerNiSaving?': type('boolean').describe("The pensions' employer ni saving"),
          'EmployerNiSavingPercentage?': type('number').describe(
            "The pensions' employer ni saving percentage",
          ),
          'Group?': type('string').describe("The pensions' group"),
          'LowerThreshold?': type('number').describe("The pensions' lower threshold"),
          'MetaData?': type({}).describe("The pensions' meta data"),
          'NextRevisionDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The pensions' next revision date"),
          'PensionablePayCodes?': type({ 'PayCode?': 'string[]' }).describe(
            "The pensions' pensionable pay codes",
          ),
          'ProRataMethod?': type(
            "'NotSet' | 'Annual260Days' | 'Annual365Days' | 'AnnualQualifyingDays' | 'DaysPerCalendarMonth' | 'DaysPerTaxPeriod' | 'WorkingDaysPerCalendarMonth' | 'WeekDaysPerCalendarMonth'",
          ).describe("The pensions' pro rata method"),
          'ProviderEmployerRef?': type('string').describe("The pensions' provider employer ref"),
          'ProviderName?': type('string').describe("The pensions' provider name"),
          'QualifyingPayCodes?': type({ 'PayCode?': 'string[]' }).describe(
            "The pensions' qualifying pay codes",
          ),
          'RasRoundingOverride?': type(
            "'NotSet' | 'PennyUp' | 'PennyDown' | 'Bankers' | 'FiveUp' | 'FiveDown' | 'Floor' | 'Ceiling'",
          ).describe("The pensions' ras rounding override"),
          'Revision?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The pensions' revision"),
          'RoundingOption?': type(
            "'NotSet' | 'PennyUp' | 'PennyDown' | 'Bankers' | 'FiveUp' | 'FiveDown' | 'Floor' | 'Ceiling'",
          ).describe("The pensions' rounding option"),
          'SalarySacrifice?': type('boolean').describe("The pensions' salary sacrifice"),
          'SchemeName?': type('string').describe("The pensions' scheme name"),
          'SubGroup?': type('string').describe("The pensions' sub group"),
          'TaxationMethod?': type(
            "'NotSet' | 'NetBased' | 'ReliefAtSource' | 'TaxReliefExcluded'",
          ).describe("The pensions' taxation method"),
          'UpperThreshold?': type('number').describe("The pensions' upper threshold"),
          'UseAEThresholds?': type('boolean').describe("The pensions' use a e thresholds"),
        }),
      }),
    )
    .output(PensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPensionPensionId: t.procedure
    .input(type({ EmployerId: 'string', PensionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdPensionPensionId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        PensionId: 'string',
        'Pension?': type({
          'AECompatible?': type('boolean').describe("The pensions' a e compatible"),
          'Certification?': type("'NotSet' | 'Set1' | 'Set2' | 'Set3'").describe(
            "The pensions' certification",
          ),
          'Code?': type('string').describe("The pensions' code"),
          'ContributionDeductionDay?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The pensions' contribution deduction day"),
          'EffectiveDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The pensions' effective date"),
          'EmployeeContributionCash?': type('number').describe(
            "The pensions' employee contribution cash",
          ),
          'EmployeeContributionPercent?': type('number').describe(
            "The pensions' employee contribution percent",
          ),
          'EmployerContributionCash?': type('number').describe(
            "The pensions' employer contribution cash",
          ),
          'EmployerContributionPercent?': type('number').describe(
            "The pensions' employer contribution percent",
          ),
          'EmployerNiSaving?': type('boolean').describe("The pensions' employer ni saving"),
          'EmployerNiSavingPercentage?': type('number').describe(
            "The pensions' employer ni saving percentage",
          ),
          'Group?': type('string').describe("The pensions' group"),
          'LowerThreshold?': type('number').describe("The pensions' lower threshold"),
          'MetaData?': type({}).describe("The pensions' meta data"),
          'NextRevisionDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The pensions' next revision date"),
          'PensionablePayCodes?': type({ 'PayCode?': 'string[]' }).describe(
            "The pensions' pensionable pay codes",
          ),
          'ProRataMethod?': type(
            "'NotSet' | 'Annual260Days' | 'Annual365Days' | 'AnnualQualifyingDays' | 'DaysPerCalendarMonth' | 'DaysPerTaxPeriod' | 'WorkingDaysPerCalendarMonth' | 'WeekDaysPerCalendarMonth'",
          ).describe("The pensions' pro rata method"),
          'ProviderEmployerRef?': type('string').describe("The pensions' provider employer ref"),
          'ProviderName?': type('string').describe("The pensions' provider name"),
          'QualifyingPayCodes?': type({ 'PayCode?': 'string[]' }).describe(
            "The pensions' qualifying pay codes",
          ),
          'RasRoundingOverride?': type(
            "'NotSet' | 'PennyUp' | 'PennyDown' | 'Bankers' | 'FiveUp' | 'FiveDown' | 'Floor' | 'Ceiling'",
          ).describe("The pensions' ras rounding override"),
          'Revision?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The pensions' revision"),
          'RoundingOption?': type(
            "'NotSet' | 'PennyUp' | 'PennyDown' | 'Bankers' | 'FiveUp' | 'FiveDown' | 'Floor' | 'Ceiling'",
          ).describe("The pensions' rounding option"),
          'SalarySacrifice?': type('boolean').describe("The pensions' salary sacrifice"),
          'SchemeName?': type('string').describe("The pensions' scheme name"),
          'SubGroup?': type('string').describe("The pensions' sub group"),
          'TaxationMethod?': type(
            "'NotSet' | 'NetBased' | 'ReliefAtSource' | 'TaxReliefExcluded'",
          ).describe("The pensions' taxation method"),
          'UpperThreshold?': type('number').describe("The pensions' upper threshold"),
          'UseAEThresholds?': type('boolean').describe("The pensions' use a e thresholds"),
        }),
      }),
    )
    .output(PensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionPensionIdRevisionRevisionNumber: t.procedure
    .input(type({ EmployerId: 'string', PensionId: 'string', RevisionNumber: 'string' }))
    .output(PensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPensionPensionIdRevisionRevisionNumber: t.procedure
    .input(type({ EmployerId: 'string', PensionId: 'string', RevisionNumber: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionPensionIdRevisions: t.procedure
    .input(type({ EmployerId: 'string', PensionId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionPensionIdEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        PensionId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(PensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdPensionPensionIdEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        PensionId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensions: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdPensions: t.procedure
    .input(
      type({
        EmployerId: 'string',
        'Pension?': type({
          'AECompatible?': type('boolean').describe("The pensions' a e compatible"),
          'Certification?': type("'NotSet' | 'Set1' | 'Set2' | 'Set3'").describe(
            "The pensions' certification",
          ),
          'Code?': type('string').describe("The pensions' code"),
          'ContributionDeductionDay?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The pensions' contribution deduction day"),
          'EffectiveDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The pensions' effective date"),
          'EmployeeContributionCash?': type('number').describe(
            "The pensions' employee contribution cash",
          ),
          'EmployeeContributionPercent?': type('number').describe(
            "The pensions' employee contribution percent",
          ),
          'EmployerContributionCash?': type('number').describe(
            "The pensions' employer contribution cash",
          ),
          'EmployerContributionPercent?': type('number').describe(
            "The pensions' employer contribution percent",
          ),
          'EmployerNiSaving?': type('boolean').describe("The pensions' employer ni saving"),
          'EmployerNiSavingPercentage?': type('number').describe(
            "The pensions' employer ni saving percentage",
          ),
          'Group?': type('string').describe("The pensions' group"),
          'LowerThreshold?': type('number').describe("The pensions' lower threshold"),
          'MetaData?': type({}).describe("The pensions' meta data"),
          'NextRevisionDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The pensions' next revision date"),
          'PensionablePayCodes?': type({ 'PayCode?': 'string[]' }).describe(
            "The pensions' pensionable pay codes",
          ),
          'ProRataMethod?': type(
            "'NotSet' | 'Annual260Days' | 'Annual365Days' | 'AnnualQualifyingDays' | 'DaysPerCalendarMonth' | 'DaysPerTaxPeriod' | 'WorkingDaysPerCalendarMonth' | 'WeekDaysPerCalendarMonth'",
          ).describe("The pensions' pro rata method"),
          'ProviderEmployerRef?': type('string').describe("The pensions' provider employer ref"),
          'ProviderName?': type('string').describe("The pensions' provider name"),
          'QualifyingPayCodes?': type({ 'PayCode?': 'string[]' }).describe(
            "The pensions' qualifying pay codes",
          ),
          'RasRoundingOverride?': type(
            "'NotSet' | 'PennyUp' | 'PennyDown' | 'Bankers' | 'FiveUp' | 'FiveDown' | 'Floor' | 'Ceiling'",
          ).describe("The pensions' ras rounding override"),
          'Revision?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The pensions' revision"),
          'RoundingOption?': type(
            "'NotSet' | 'PennyUp' | 'PennyDown' | 'Bankers' | 'FiveUp' | 'FiveDown' | 'Floor' | 'Ceiling'",
          ).describe("The pensions' rounding option"),
          'SalarySacrifice?': type('boolean').describe("The pensions' salary sacrifice"),
          'SchemeName?': type('string').describe("The pensions' scheme name"),
          'SubGroup?': type('string').describe("The pensions' sub group"),
          'TaxationMethod?': type(
            "'NotSet' | 'NetBased' | 'ReliefAtSource' | 'TaxReliefExcluded'",
          ).describe("The pensions' taxation method"),
          'UpperThreshold?': type('number').describe("The pensions' upper threshold"),
          'UseAEThresholds?': type('boolean').describe("The pensions' use a e thresholds"),
        }),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdPensionsEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdReportLineReportLineId: t.procedure
    .input(type({ EmployerId: 'string', ReportLineId: 'string' }))
    .output(ReportLineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdReportLines: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdReportingInstructionReportingInstructionId: t.procedure
    .input(type({ EmployerId: 'string', ReportingInstructionId: 'string' }))
    .output(ReportingInstructionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdReportingInstructionReportingInstructionId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        ReportingInstructionId: 'string',
        'ReportingInstruction?': type({
          'EndDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The reporting instructions' end date"),
          'StartDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The reporting instructions' start date"),
          'TaxMonth?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The reporting instructions' tax month"),
          'TaxYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The reporting instructions' tax year",
          ),
          'Value?': type('number').describe("The reporting instructions' value"),
        }),
      }),
    )
    .output(ReportingInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdReportingInstructionReportingInstructionId: t.procedure
    .input(type({ EmployerId: 'string', ReportingInstructionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdReportingInstructions: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdReportingInstructions: t.procedure
    .input(
      type({
        EmployerId: 'string',
        'ReportingInstruction?': type({
          'EndDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The reporting instructions' end date"),
          'StartDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The reporting instructions' start date"),
          'TaxMonth?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The reporting instructions' tax month"),
          'TaxYear?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
            "The reporting instructions' tax year",
          ),
          'Value?': type('number').describe("The reporting instructions' value"),
        }),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRevisionRevisionNumber: t.procedure
    .input(type({ EmployerId: 'string', RevisionNumber: 'string' }))
    .output(EmployerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdRevisionRevisionNumber: t.procedure
    .input(type({ EmployerId: 'string', RevisionNumber: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRevisionRevisionNumberSummary: t.procedure
    .input(type({ EmployerId: 'string', RevisionNumber: 'string' }))
    .output(EmployerSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRevisions: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRevisionsSummary: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionRtiTransactionId: t.procedure
    .input(type({ EmployerId: 'string', RtiTransactionId: 'string' }))
    .output(RtiTransactionBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdRtiTransactionRtiTransactionId: t.procedure
    .input(type({ EmployerId: 'string', RtiTransactionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionRtiTransactionIdSummary: t.procedure
    .input(type({ EmployerId: 'string', RtiTransactionId: 'string' }))
    .output(RtiTransactionBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', RtiTransactionId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', RtiTransactionId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdRtiTransactionRtiTransactionIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', RtiTransactionId: 'string', TagId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionRtiTransactionIdTags: t.procedure
    .input(type({ EmployerId: 'string', RtiTransactionId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactions: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionsSummary: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionsTagTagId: t.procedure
    .input(type({ EmployerId: 'string', TagId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdRtiTransactionsTags: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSecretSecretId: t.procedure
    .input(type({ EmployerId: 'string', SecretId: 'string' }))
    .output(EmployerSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSecretSecretId: t.procedure
    .input(type({ EmployerId: 'string', SecretId: 'string' }))
    .output(EmployerSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSecretSecretId: t.procedure
    .input(type({ EmployerId: 'string', SecretId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSecrets: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdSecrets: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorId: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string' }))
    .output(SubContractorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSubContractorSubContractorId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        'SubContractor?': type({
          'Address?': type({
            'Address1?': type('string').describe("The addresss' line 1"),
            'Address2?': type('string').describe("The addresss' line 2"),
            'Address3?': type('string').describe("The addresss' line 3"),
            'Address4?': type('string').describe("The addresss' line 4"),
            'Country?': type('string').describe("The addresss' country"),
            'Postcode?': type('string').describe("The addresss' postcode"),
          }).describe("The sub contractors' address"),
          'BankAccount?': type({
            'AccountName?': type('string').describe("The bank accounts' account name"),
            'AccountNumber?': type('string').describe("The bank accounts' account number"),
            'BranchName?': type('string').describe("The bank accounts' branch name"),
            'Reference?': type('string').describe("The bank accounts' reference"),
            'SortCode?': type('string').describe("The bank accounts' sort code"),
          }).describe("The sub contractors' bank account"),
          'BusinessType?': type("'SoleTrader' | 'Company' | 'Partnership' | 'Trust'").describe(
            "The sub contractors' business type",
          ),
          'CompanyName?': type('string').describe("The sub contractors' company name"),
          'CompanyRegistrationNumber?': type('string').describe(
            "The sub contractors' company registration number",
          ),
          'Deactivated?': type('boolean').describe("The sub contractors' deactivated"),
          'EffectiveDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The sub contractors' effective date"),
          'FirstName?': type('string').describe("The sub contractors' first name"),
          'Initials?': type('string').describe("The sub contractors' initials"),
          'LastName?': type('string').describe("The sub contractors' last name"),
          'MetaData?': type({}).describe("The sub contractors' meta data"),
          'MiddleName?': type('string').describe("The sub contractors' middle name"),
          'NextRevisionDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The sub contractors' next revision date"),
          'NiNumber?': type('string').describe("The sub contractors' ni number"),
          'PartnershipName?': type('string').describe("The sub contractors' partnership name"),
          'PartnershipUniqueTaxReference?': type('string').describe(
            "The sub contractors' partnership unique tax reference",
          ),
          'PayFrequency?': type("'Monthly' | 'Weekly'").describe(
            "The sub contractors' pay frequency",
          ),
          'PaymentMethod?': type(
            "'NotSet' | 'Cash' | 'Cheque' | 'BACS' | 'FasterPayments' | 'Other'",
          ).describe("The sub contractors' payment method"),
          'Region?': type("'NotSet' | 'England' | 'Scotland' | 'Wales'").describe(
            "The sub contractors' region",
          ),
          'Revision?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The sub contractors' revision"),
          'TaxationStatus?': type("'Unmatched' | 'Net' | 'Gross'").describe(
            "The sub contractors' taxation status",
          ),
          'Telephone?': type('string').describe("The sub contractors' telephone"),
          'Territory?': type("'UnitedKingdom'").describe("The sub contractors' territory"),
          'Title?': type('string').describe("The sub contractors' title"),
          'TradingName?': type('string').describe("The sub contractors' trading name"),
          'UniqueTaxReference?': type('string').describe(
            "The sub contractors' unique tax reference",
          ),
          'VatRegistered?': type('boolean').describe("The sub contractors' vat registered"),
          'VatRegistrationNumber?': type('string').describe(
            "The sub contractors' vat registration number",
          ),
          'VerificationDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe("The sub contractors' verification date"),
          'VerificationNumber?': type('string').describe(
            "The sub contractors' verification number",
          ),
          'WorksNumber?': type('string').describe("The sub contractors' works number"),
        }),
      }),
    )
    .output(SubContractorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorId: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdSubContractorSubContractorId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        'SubContractor?': type({
          'Address?': type({
            'Address1?': type('string').describe("The addresss' line 1"),
            'Address2?': type('string').describe("The addresss' line 2"),
            'Address3?': type('string').describe("The addresss' line 3"),
            'Address4?': type('string').describe("The addresss' line 4"),
            'Country?': type('string').describe("The addresss' country"),
            'Postcode?': type('string').describe("The addresss' postcode"),
          }).describe("The sub contractors' address"),
          'BankAccount?': type({
            'AccountName?': type('string').describe("The bank accounts' account name"),
            'AccountNumber?': type('string').describe("The bank accounts' account number"),
            'BranchName?': type('string').describe("The bank accounts' branch name"),
            'Reference?': type('string').describe("The bank accounts' reference"),
            'SortCode?': type('string').describe("The bank accounts' sort code"),
          }).describe("The sub contractors' bank account"),
          'BusinessType?': type("'SoleTrader' | 'Company' | 'Partnership' | 'Trust'").describe(
            "The sub contractors' business type",
          ),
          'CompanyName?': type('string').describe("The sub contractors' company name"),
          'CompanyRegistrationNumber?': type('string').describe(
            "The sub contractors' company registration number",
          ),
          'Deactivated?': type('boolean').describe("The sub contractors' deactivated"),
          'EffectiveDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The sub contractors' effective date"),
          'FirstName?': type('string').describe("The sub contractors' first name"),
          'Initials?': type('string').describe("The sub contractors' initials"),
          'LastName?': type('string').describe("The sub contractors' last name"),
          'MetaData?': type({}).describe("The sub contractors' meta data"),
          'MiddleName?': type('string').describe("The sub contractors' middle name"),
          'NextRevisionDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The sub contractors' next revision date"),
          'NiNumber?': type('string').describe("The sub contractors' ni number"),
          'PartnershipName?': type('string').describe("The sub contractors' partnership name"),
          'PartnershipUniqueTaxReference?': type('string').describe(
            "The sub contractors' partnership unique tax reference",
          ),
          'PayFrequency?': type("'Monthly' | 'Weekly'").describe(
            "The sub contractors' pay frequency",
          ),
          'PaymentMethod?': type(
            "'NotSet' | 'Cash' | 'Cheque' | 'BACS' | 'FasterPayments' | 'Other'",
          ).describe("The sub contractors' payment method"),
          'Region?': type("'NotSet' | 'England' | 'Scotland' | 'Wales'").describe(
            "The sub contractors' region",
          ),
          'Revision?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The sub contractors' revision"),
          'TaxationStatus?': type("'Unmatched' | 'Net' | 'Gross'").describe(
            "The sub contractors' taxation status",
          ),
          'Telephone?': type('string').describe("The sub contractors' telephone"),
          'Territory?': type("'UnitedKingdom'").describe("The sub contractors' territory"),
          'Title?': type('string').describe("The sub contractors' title"),
          'TradingName?': type('string').describe("The sub contractors' trading name"),
          'UniqueTaxReference?': type('string').describe(
            "The sub contractors' unique tax reference",
          ),
          'VatRegistered?': type('boolean').describe("The sub contractors' vat registered"),
          'VatRegistrationNumber?': type('string').describe(
            "The sub contractors' vat registration number",
          ),
          'VerificationDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe("The sub contractors' verification date"),
          'VerificationNumber?': type('string').describe(
            "The sub contractors' verification number",
          ),
          'WorksNumber?': type('string').describe("The sub contractors' works number"),
        }),
      }),
    )
    .output(SubContractorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string', CisInstructionId: 'string' }))
    .output(CisInstructionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisInstructionId: 'string',
        'CisInstruction?': type({
          'CisLineTag?': type('string').describe("The cis instructions' cis line tag"),
          'CisLineType?': type('string').describe("The cis instructions' cis line type"),
          'Description?': type('string').describe("The cis instructions' description"),
          'PayFrequency?': type("'Monthly' | 'Weekly'").describe(
            "The cis instructions' pay frequency",
          ),
          'PeriodEnd?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The cis instructions' period end"),
          'PeriodStart?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The cis instructions' period start"),
          'TaxYearEnd?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The cis instructions' tax year end"),
          'TaxYearStart?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The cis instructions' tax year start"),
          'UOM?': type(
            "'NotSet' | 'Minute' | 'Hour' | 'Day' | 'Week' | 'Month' | 'Year' | 'Unit'",
          ).describe("The cis instructions' u o m"),
          'Units?': type('number').describe("The cis instructions' units"),
          'VAT?': type('number').describe("The cis instructions' v a t"),
          'Value?': type('number').describe("The cis instructions' value"),
        }),
      }),
    )
    .output(CisInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string', CisInstructionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionId: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string', CisInstructionId: 'string' }))
    .output(CisInstructionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagId:
    t.procedure
      .input(
        type({
          EmployerId: 'string',
          SubContractorId: 'string',
          CisInstructionId: 'string',
          TagId: 'string',
        }),
      )
      .output(TagSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagId:
    t.procedure
      .input(
        type({
          EmployerId: 'string',
          SubContractorId: 'string',
          CisInstructionId: 'string',
          TagId: 'string',
        }),
      )
      .output(TagSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTagTagId:
    t.procedure
      .input(
        type({
          EmployerId: 'string',
          SubContractorId: 'string',
          CisInstructionId: 'string',
          TagId: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionCisInstructionIdTags: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string', CisInstructionId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructions: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdSubContractorSubContractorIdCisInstructions: t.procedure
    .input(
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        'CisInstruction?': type({
          'CisLineTag?': type('string').describe("The cis instructions' cis line tag"),
          'CisLineType?': type('string').describe("The cis instructions' cis line type"),
          'Description?': type('string').describe("The cis instructions' description"),
          'PayFrequency?': type("'Monthly' | 'Weekly'").describe(
            "The cis instructions' pay frequency",
          ),
          'PeriodEnd?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The cis instructions' period end"),
          'PeriodStart?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The cis instructions' period start"),
          'TaxYearEnd?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The cis instructions' tax year end"),
          'TaxYearStart?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The cis instructions' tax year start"),
          'UOM?': type(
            "'NotSet' | 'Minute' | 'Hour' | 'Day' | 'Week' | 'Month' | 'Year' | 'Unit'",
          ).describe("The cis instructions' u o m"),
          'Units?': type('number').describe("The cis instructions' units"),
          'VAT?': type('number').describe("The cis instructions' v a t"),
          'Value?': type('number').describe("The cis instructions' value"),
        }),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTagTagId: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string', TagId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisInstructionsTags: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineId: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string', CisLineId: 'string' }))
    .output(CisLineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineId: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string', CisLineId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisLineId: 'string',
        TagId: 'string',
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisLineId: 'string',
        TagId: 'string',
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTagTagId: t.procedure
    .input(
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        CisLineId: 'string',
        TagId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLineCisLineIdTags: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string', CisLineId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLines: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLinesTagTagId: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string', TagId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdCisLinesTags: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdJournalLines: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumber: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string', RevisionNumber: 'string' }))
    .output(SubContractorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdRevisionRevisionNumber: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string', RevisionNumber: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdRevisions: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdSubContractorSubContractorIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string', TagId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdTagTagIdEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        TagId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdTags: t.procedure
    .input(type({ EmployerId: 'string', SubContractorId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdTagsEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorSubContractorIdEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(SubContractorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdSubContractorSubContractorIdEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        SubContractorId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractors: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmployerEmployerIdSubContractors: t.procedure
    .input(
      type({
        EmployerId: 'string',
        'SubContractor?': type({
          'Address?': type({
            'Address1?': type('string').describe("The addresss' line 1"),
            'Address2?': type('string').describe("The addresss' line 2"),
            'Address3?': type('string').describe("The addresss' line 3"),
            'Address4?': type('string').describe("The addresss' line 4"),
            'Country?': type('string').describe("The addresss' country"),
            'Postcode?': type('string').describe("The addresss' postcode"),
          }).describe("The sub contractors' address"),
          'BankAccount?': type({
            'AccountName?': type('string').describe("The bank accounts' account name"),
            'AccountNumber?': type('string').describe("The bank accounts' account number"),
            'BranchName?': type('string').describe("The bank accounts' branch name"),
            'Reference?': type('string').describe("The bank accounts' reference"),
            'SortCode?': type('string').describe("The bank accounts' sort code"),
          }).describe("The sub contractors' bank account"),
          'BusinessType?': type("'SoleTrader' | 'Company' | 'Partnership' | 'Trust'").describe(
            "The sub contractors' business type",
          ),
          'CompanyName?': type('string').describe("The sub contractors' company name"),
          'CompanyRegistrationNumber?': type('string').describe(
            "The sub contractors' company registration number",
          ),
          'Deactivated?': type('boolean').describe("The sub contractors' deactivated"),
          'EffectiveDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The sub contractors' effective date"),
          'FirstName?': type('string').describe("The sub contractors' first name"),
          'Initials?': type('string').describe("The sub contractors' initials"),
          'LastName?': type('string').describe("The sub contractors' last name"),
          'MetaData?': type({}).describe("The sub contractors' meta data"),
          'MiddleName?': type('string').describe("The sub contractors' middle name"),
          'NextRevisionDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe("The sub contractors' next revision date"),
          'NiNumber?': type('string').describe("The sub contractors' ni number"),
          'PartnershipName?': type('string').describe("The sub contractors' partnership name"),
          'PartnershipUniqueTaxReference?': type('string').describe(
            "The sub contractors' partnership unique tax reference",
          ),
          'PayFrequency?': type("'Monthly' | 'Weekly'").describe(
            "The sub contractors' pay frequency",
          ),
          'PaymentMethod?': type(
            "'NotSet' | 'Cash' | 'Cheque' | 'BACS' | 'FasterPayments' | 'Other'",
          ).describe("The sub contractors' payment method"),
          'Region?': type("'NotSet' | 'England' | 'Scotland' | 'Wales'").describe(
            "The sub contractors' region",
          ),
          'Revision?': type(
            'number.integer >= -2147483648 & number.integer <= 2147483647',
          ).describe("The sub contractors' revision"),
          'TaxationStatus?': type("'Unmatched' | 'Net' | 'Gross'").describe(
            "The sub contractors' taxation status",
          ),
          'Telephone?': type('string').describe("The sub contractors' telephone"),
          'Territory?': type("'UnitedKingdom'").describe("The sub contractors' territory"),
          'Title?': type('string').describe("The sub contractors' title"),
          'TradingName?': type('string').describe("The sub contractors' trading name"),
          'UniqueTaxReference?': type('string').describe(
            "The sub contractors' unique tax reference",
          ),
          'VatRegistered?': type('boolean').describe("The sub contractors' vat registered"),
          'VatRegistrationNumber?': type('string').describe(
            "The sub contractors' vat registration number",
          ),
          'VerificationDate?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe("The sub contractors' verification date"),
          'VerificationNumber?': type('string').describe(
            "The sub contractors' verification number",
          ),
          'WorksNumber?': type('string').describe("The sub contractors' works number"),
        }),
      }),
    )
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorsTagTagId: t.procedure
    .input(type({ EmployerId: 'string', TagId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorsTags: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSubContractorsEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdSummary: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(EmployerSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', TagId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdTagTagIdEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        TagId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdTags: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdTagsEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionId: t.procedure
    .input(type({ EmployerId: 'string', ThirdPartyTransactionId: 'string' }))
    .output(ThirdPartyTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionId: t.procedure
    .input(type({ EmployerId: 'string', ThirdPartyTransactionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', ThirdPartyTransactionId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', ThirdPartyTransactionId: 'string', TagId: 'string' }))
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTagTagId: t.procedure
    .input(type({ EmployerId: 'string', ThirdPartyTransactionId: 'string', TagId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionThirdPartyTransactionIdTags: t.procedure
    .input(type({ EmployerId: 'string', ThirdPartyTransactionId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactions: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionsTagTagId: t.procedure
    .input(type({ EmployerId: 'string', TagId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdThirdPartyTransactionsTags: t.procedure
    .input(type({ EmployerId: 'string' }))
    .output(LinkCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(EmployerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmployerEmployerIdEffectiveDate: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmployerEmployerIdEffectiveDateSummary: t.procedure
    .input(
      type({
        EmployerId: 'string',
        EffectiveDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(EmployerSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
