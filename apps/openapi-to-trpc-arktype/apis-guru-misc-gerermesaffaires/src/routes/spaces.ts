import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccessSchema,
  AccountingSchema,
  AccountingYearSchema,
  BankSchema,
  BankStatementSchema,
  CollectiveDecisionSchema,
  CompanyEntitySchema,
  ContractSchema,
  ContractualDocumentSchema,
  ContractualRelationshipSchema,
  CorporateTaxDeclarationSchema,
  CustomerSchema,
  DocumentSchema,
  EmployeeSchema,
  ExpenseProofSchema,
  ExpenseReportSchema,
  FolderSchema,
  FollowUpSchema,
  GroupSchema,
  InsuranceSchema,
  InvoiceSchema,
  LegalSchema,
  LoanSchema,
  MessageSchema,
  OtherTaxSchema,
  PasswordSchema,
  PaySlipSchema,
  PayrollSchema,
  PersonSchema,
  PortfolioSchema,
  ProfessionalVehicleSchema,
  ProviderSchema,
  SectionSchema,
  SocialContractSchema,
  SocialDeclarationSchema,
  SocialRegimeSchema,
  SpaceSchema,
  SpacesInvoicingSchema,
  TaxContractSchema,
  TriggerSchema,
  VATDeclarationSchema,
} from '../components'

const t = initTRPC.create()

export const spacesRouter = t.router({
  getSpaces: t.procedure
    .input(
      type({
        'Name?': 'string',
        'Type?': "'private' | 'enterprise' | 'company' | 'association'",
        'RegistrationNumber?': 'string',
      }),
    )
    .output(
      type(
        type({
          'Id?': 'string',
          'ModificationDate?': 'string',
          'Name?': 'string',
          'RegistrationNumber?': 'string',
          'Type?': "'private' | 'enterprise' | 'company' | 'association'",
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpaces: t.procedure
    .input(
      type({
        'LegalStatut?': 'string',
        'Logo?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
        'Name?': 'string',
        'RegistrationNumber?': 'string',
        'TemplateSpaceId?': 'string',
        'Type?': "'enterprise' | 'company' | 'association'",
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesAll: t.procedure
    .input(
      type({ 'Name?': 'string', 'Type?': "'private' | 'enterprise' | 'company' | 'association'" }),
    )
    .output(
      type(
        type({
          'Id?': 'string',
          'ModificationDate?': 'string',
          'Name?': 'string',
          'RegistrationNumber?': 'string',
          'Type?': "'private' | 'enterprise' | 'company' | 'association'",
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        'Id?': 'string',
        'ModificationDate?': 'string',
        'Name?': 'string',
        'Type?': "'private' | 'enterprise' | 'company' | 'association'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSpacesId: t.procedure
    .input(
      type({
        id: 'string',
        body: type({
          'Logo?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Name?': 'string',
          'TemplateSpaceId?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdAccountingYear: t.procedure
    .input(type({ id: 'string', 'End?': 'string', 'EffectiveDate?': 'string' }))
    .output(type(type(AccountingYearSchema).and(type({ 'Id?': 'string' }))).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdAccountingYear: t.procedure
    .input(
      type({
        id: 'string',
        body: type({
          'About?': 'string',
          'Comment?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'NetIncome?': 'number',
          'NetPosition?': 'number',
          'Start?': 'string',
          'Tax?': 'number',
          'TaxableIncome?': 'number',
          'Turnover?': 'number',
        }),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCollectiveDecision: t.procedure
    .input(
      type({
        id: 'string',
        'Date?': 'string',
        'Event?': 'string',
        'Range?': 'string',
        'HasCompanyRegistrationCertificate?': "'true' | 'false'",
        'HasStatus?': "'true' | 'false'",
        'HasSireneRegister?': "'true' | 'false'",
        'HasMinutes?': "'true' | 'false'",
      }),
    )
    .output(type(type(CollectiveDecisionSchema).and(type({ 'Id?': 'string' }))).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdCollectiveDecision: t.procedure
    .input(
      type({
        id: 'string',
        body: type({
          'About?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'DividendDistributions?': 'number',
          'DividendDistributionsDate?': 'string',
          'Event?': type(
            "'EGM' | 'CGM' | 'OGM' | 'ConstituentAssembly' | 'SolePartner' | 'OtherEvent' | 'Other' | 'Office' | 'ExecutiveCommittee' | 'Consulting' | 'Board' | 'PartnersMeeting'",
          ).describe(
            "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
          ),
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
        }),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCompanyEntities: t.procedure
    .input(
      type({
        id: 'string',
        'Name?': 'string',
        'LegalName?': 'string',
        'RegistrationNumber?': 'string',
      }),
    )
    .output(type(CompanyEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdCompanyEntities: t.procedure
    .input(
      type({
        id: 'string',
        body: type({
          'ApeCode?': 'string',
          'ArchivalDate?': 'string',
          'Comment?': 'string',
          'LegalName?': 'string',
          'LegalStatut?': 'string',
          'Name?': 'string',
          'RegistrationNumber?': 'string',
          'Type?': 'string',
          'VatNumber?': 'string',
        }),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCompanyEntitiesAll: t.procedure
    .input(type({ id: 'string', 'Name?': 'string', 'RegistrationNumber?': 'string' }))
    .output(type(CompanyEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCompanyEntitiesCompanyId: t.procedure
    .input(type({ id: 'string', companyId: 'string' }))
    .output(CompanyEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdCompanyEntitiesCompanyId: t.procedure
    .input(
      type({
        id: 'string',
        companyId: 'string',
        body: type({
          'ApeCode?': 'string',
          'ArchivalDate?': 'string',
          'Comment?': 'string',
          'LegalName?': 'string',
          'LegalStatut?': 'string',
          'Name?': 'string',
          'RegistrationNumber?': 'string',
          'Type?': 'string',
          'VatNumber?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdCompanyEntitiesPersonIdDetails: t.procedure
    .input(type({ id: 'string', personId: 'string' }))
    .output(
      type(
        type({
          'Address?': type({
            'City?': 'string',
            'Complement?': 'string',
            'Country?': 'string',
            'Street?': 'string',
            'ZipCode?': 'string',
          }),
          'Designation?': 'string',
          'Email?': 'string[]',
          'Phone?': 'string[]',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdCompanyEntitiesPersonIdDetails: t.procedure
    .input(
      type({
        id: 'string',
        personId: 'string',
        body: type({
          'Address?': type({
            'City?': 'string',
            'Complement?': 'string',
            'Country?': 'string',
            'Street?': 'string',
            'ZipCode?': 'string',
          }),
          'Designation?': 'string',
          'Email?': 'string[]',
          'Phone?': 'string[]',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdCompanyEntitiesPersonIdDetailsDesignation: t.procedure
    .input(type({ id: 'string', personId: 'string', designation: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdDocumentsDownload: t.procedure
    .input(type({ id: 'string', body: type({ 'DocumentId?': 'string[]' }) }))
    .output(type({ 'ZipFile?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdFoldersFolderIdPersonsMemberId: t.procedure
    .input(type({ id: 'string', memberId: 'string', folderId: 'string' }))
    .output(
      type(
        type({
          'Active?': 'string',
          'IsAdmin?': 'string',
          'MemberId?': 'string',
          'Name?': 'string',
          'Role?': 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdFoldersFolderIdPersonsMemberId: t.procedure
    .input(
      type({
        id: 'string',
        memberId: 'string',
        folderId: 'string',
        body: type({
          'Groups?':
            "'tax' | 'wealth management' | 'social' | 'social manager' | 'purchases' | 'sales' | 'legal' | 'accounting'",
          'IsAdmin?': 'boolean',
          'Role?': "'collaborator' | 'assistant' | 'empty'",
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccess: t.procedure
    .input(type({ id: 'string', memberId: 'string', folderId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccess: t.procedure
    .input(type({ id: 'string', memberId: 'string', folderId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpace: t.procedure
    .input(type({ folderId: 'string', personId: 'string', id: 'string', 'PersonId?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdGroups: t.procedure
    .input(type({ id: 'string', 'Name?': 'string' }))
    .output(type(GroupSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdGroups: t.procedure
    .input(type({ id: 'string', body: type({ 'EndDate?': 'string', 'Name?': 'string' }) }))
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdGroupsAll: t.procedure
    .input(type({ id: 'string', 'Name?': 'string' }))
    .output(type(GroupSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdGroupsGroupId: t.procedure
    .input(type({ id: 'string', groupId: 'string' }))
    .output(
      type(GroupSchema).and(
        type({
          'Accesses?': type({ 'Id?': 'string', 'Name?': 'string', 'Right?': "'read' | 'write'" }),
          'Persons?': type({ 'MemberId?': 'string' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdGroupsGroupId: t.procedure
    .input(
      type({
        id: 'string',
        groupId: 'string',
        body: type({ 'EndDate?': 'string', 'Name?': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdGroupsGroupIdFoldersFolderId: t.procedure
    .input(type({ id: 'string', groupId: 'string', folderId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdGroupsGroupIdFoldersFolderId: t.procedure
    .input(
      type({
        id: 'string',
        groupId: 'string',
        folderId: 'string',
        body: type({ 'Right?': "'read' | 'write'" }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdGroupsGroupIdPersonsMemberId: t.procedure
    .input(type({ id: 'string', groupId: 'string', memberId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdGroupsGroupIdPersonsMemberId: t.procedure
    .input(type({ id: 'string', groupId: 'string', memberId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdLegal: t.procedure
    .input(type({ id: 'string' }))
    .output(LegalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdLegal: t.procedure.input(type({ id: 'string', body: LegalSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSpacesIdLogo: t.procedure
    .input(type({ id: 'string' }))
    .output(SpaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersons: t.procedure
    .input(
      type({
        id: 'string',
        'Function?': 'string',
        'Range?': 'string',
        'Name?': 'string',
        'Validated?': "'true' | 'false'",
        'Email?': 'string',
      }),
    )
    .output(type(PersonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdPersons: t.procedure
    .input(
      type({
        id: 'string',
        body: type({
          'Address?': type({
            'City?': 'string',
            'Complement?': 'string',
            'Country?': 'string',
            'Street?': 'string',
            'ZipCode?': 'string',
          }),
          'ArchivalDate?': 'string',
          'Birth?': type({ 'Date?': 'number.integer', 'Place?': 'string' }),
          'Comment?': 'string',
          'Email?': 'string',
          'FirstName?': 'string',
          'Mobile?': 'string',
          'Name?': 'string',
          'Sex?': "'male' | 'female'",
        }),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsAll: t.procedure
    .input(
      type({
        id: 'string',
        'Name?': 'string',
        'Function?': 'string',
        'Range?': 'string',
        'Validated?': "'true' | 'false'",
        'Email?': 'string',
      }),
    )
    .output(type(PersonSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdPersonsMemberIdPlayer: t.procedure
    .input(
      type({
        id: 'string',
        memberId: 'string',
        'ClientManagement?': "'no' | 'manager' | 'adn'",
        'IsAdmin?': 'boolean',
        Player: "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
        'PlayerEnd?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonId: t.procedure
    .input(type({ id: 'string', personId: 'string' }))
    .output(
      type(
        type(type(PersonSchema).and(type({ 'Id?': 'string' }))).and(
          type({ 'ModificationDate?': 'string' }),
        ),
      ).and(type({ 'MemberId?': 'string' })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdPersonsPersonId: t.procedure
    .input(type({ id: 'string', personId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdPersonsPersonId: t.procedure
    .input(
      type({
        id: 'string',
        personId: 'string',
        body: type({
          'Address?': type({
            'City?': 'string',
            'Complement?': 'string',
            'Country?': 'string',
            'Street?': 'string',
            'ZipCode?': 'string',
          }),
          'ArchivalDate?': 'string',
          'Birth?': type({ 'Date?': 'number.integer', 'Place?': 'string' }),
          'Comment?': 'string',
          'Email?': 'string',
          'FirstName?': 'string',
          'Mobile?': 'string',
          'Name?': 'string',
          'Sex?': "'male' | 'female'",
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonIdDetails: t.procedure
    .input(type({ id: 'string', personId: 'string' }))
    .output(
      type(
        type({
          'Address?': type({
            'City?': 'string',
            'Complement?': 'string',
            'Country?': 'string',
            'Street?': 'string',
            'ZipCode?': 'string',
          }),
          'Designation?': 'string',
          'Email?': 'string[]',
          'Phone?': 'string[]',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdPersonsPersonIdDetails: t.procedure
    .input(
      type({
        id: 'string',
        personId: 'string',
        body: type({
          'Address?': type({
            'City?': 'string',
            'Complement?': 'string',
            'Country?': 'string',
            'Street?': 'string',
            'ZipCode?': 'string',
          }),
          'Designation?': 'string',
          'Email?': 'string[]',
          'Phone?': 'string[]',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdPersonsPersonIdDetailsDesignation: t.procedure
    .input(type({ id: 'string', personId: 'string', designation: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonIdFolders: t.procedure
    .input(type({ id: 'string', personId: 'string', 'Range?': 'string' }))
    .output(type(FolderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonIdGroups: t.procedure
    .input(type({ id: 'string', personId: 'string' }))
    .output(type(GroupSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPersonsPersonIdPortfolios: t.procedure
    .input(type({ id: 'string', personId: 'string' }))
    .output(type(type(PortfolioSchema).and(type({ 'Id?': 'string' }))).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdPersonsPersonIdPortfolios: t.procedure
    .input(
      type({
        id: 'string',
        personId: 'string',
        body: type({
          'About?': 'string',
          'ArchivalDate?': 'string',
          'Designation?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Name?': 'string',
        }),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesIdPortfoliosPortfolioIdPersonsMemberId: t.procedure
    .input(
      type({
        id: 'string',
        memberId: 'string',
        portfolioId: 'string',
        body: type({
          'Apply?': 'boolean',
          'Groups?':
            "'tax' | 'wealth management' | 'social' | 'social manager' | 'purchases' | 'sales' | 'legal' | 'accounting'",
          'IsAdmin?': 'boolean',
          'Role?': "'collaborator' | 'assistant' | 'empty'",
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdProfessionalVehicles: t.procedure
    .input(type({ id: 'string', 'Designation?': 'string' }))
    .output(type(type(ProfessionalVehicleSchema).and(type({ 'Id?': 'string' }))).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdProfessionalVehicles: t.procedure
    .input(
      type({
        id: 'string',
        body: type({
          'About?': 'string',
          'Brand?': 'string',
          'Comment?': 'string',
          'CompanyTax?': 'boolean',
          'DateIn?': 'string',
          'DateOut?': 'string',
          'Designation?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Model?': 'string',
          'RegistrationDate?': 'string',
          'RegistrationNumber?': 'string',
          'Type?': 'string',
          'Value?': 'number',
        }),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdSettingsNf203Logs: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'Enabled?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdSettingsNf203Logs: t.procedure
    .input(type({ id: 'string', 'Enabled?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdStatus: t.procedure
    .input(type({ id: 'string' }))
    .output(type(type({ 'Code?': 'string', 'Comment?': 'string', 'Label?': 'string' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdStatus: t.procedure
    .input(
      type({
        id: 'string',
        body: type({ 'Code?': 'string', 'Comment?': 'string', 'Label?': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdStatusCode: t.procedure
    .input(type({ id: 'string', code: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdTaxContracts: t.procedure
    .input(type({ id: 'string' }))
    .output(type(type(TaxContractSchema).and(type({ 'Id?': 'string' }))).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdTaxContracts: t.procedure
    .input(
      type({
        id: 'string',
        body: type({
          'About?': 'string',
          'Comment?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Start?': 'string',
        }),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdTriggers: t.procedure
    .input(type({ id: 'string' }))
    .output(type(TriggerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdTriggersName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdTriggersName: t.procedure
    .input(type({ id: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdCommonFoldersId: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdCommonFoldersId: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'ArchivalDate?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Name?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdCompanyEntitiesIdFollowUps: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type(FolderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdCustomers: t.procedure
    .input(
      type({ spaceId: 'string', 'CustomerNumber?': 'string', 'WithContractingPartner?': 'string' }),
    )
    .output(type(CustomerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdCustomersAll: t.procedure
    .input(
      type({ spaceId: 'string', 'CustomerNumber?': 'string', 'WithContractingPartner?': 'string' }),
    )
    .output(type(CustomerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocuments: t.procedure
    .input(
      type({ spaceId: 'string', 'FullText?': 'string', 'Range?': 'string', 'Class?': 'string' }),
    )
    .output(
      type(
        type({
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'Extension?': 'string',
          'Folders?': type(type({ 'Id?': 'string', 'Name?': 'string' })).array(),
          'Id?': 'string',
          'Title?': 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdDocumentsDocumentId: t.procedure
    .input(
      type({
        spaceId: 'string',
        documentId: 'string',
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'Title?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdExtend: t.procedure
    .input(type({ documentId: 'string', spaceId: 'string' }))
    .output(type(type(DocumentSchema).and(type({ 'Extend?': type({}) }))).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdDocumentsDocumentIdExtend: t.procedure
    .input(type({ documentId: 'string', spaceId: 'string', body: type({}) }))
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdFolders: t.procedure
    .input(type({ documentId: 'string', spaceId: 'string' }))
    .output(
      type({
        'Author?': 'string',
        'Class?': 'string[]',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'Extension?': 'string',
        'FolderDate?': 'string',
        'Folders?': type(type({ 'Id?': 'string', 'Name?': 'string' })).array(),
        'Id?': 'string',
        'Title?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdDocumentsDocumentIdMailing: t.procedure
    .input(
      type({
        documentId: 'string',
        spaceId: 'string',
        'Address?': type({
          'City?': 'string',
          'Complement?': 'string',
          'Country?': 'string',
          'Street?': 'string',
          'ZipCode?': 'string',
        }),
        'Name?': 'string',
      }),
    )
    .output(type({ 'PageNb?': 'number', 'Price?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdMailingprice: t.procedure
    .input(type({ documentId: 'string', spaceId: 'string' }))
    .output(type({ 'PageNb?': 'number', 'Price?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdVersions: t.procedure
    .input(type({ documentId: 'string', spaceId: 'string' }))
    .output(type(DocumentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdDocumentsDocumentIdVersions: t.procedure
    .input(
      type({
        documentId: 'string',
        spaceId: 'string',
        body: type({
          'Author?': 'string',
          'Code?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
          'Title?': 'string',
        }),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsDocumentIdVersionsCurrent: t.procedure
    .input(type({ documentId: 'string', spaceId: 'string' }))
    .output(
      type({
        'Author?': 'string',
        'Class?': 'string[]',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'Extension?': 'string',
        'Id?': 'string',
        'Title?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsIdAccess: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(
      type({
        'Access?': type(
          type({
            'DownloadedOn?': 'string',
            'FirstName?': 'string',
            'Name?': 'string',
            'SeenOn?': 'string',
          }),
        ).array(),
        'Author?': 'string',
        'Class?': 'string[]',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'Extension?': 'string',
        'Id?': 'string',
        'Title?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsIdAccounting: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(
      type({
        'Accounting?': type({
          'AccountedOn?': 'string',
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
        'Author?': 'string',
        'Class?': 'string[]',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'Extension?': 'string',
        'Id?': 'string',
        'Title?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdDocumentsIdDownload: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(
      type({
        'Author?': 'string',
        'Class?': 'string[]',
        'Code?': 'string',
        'Comment?': 'string',
        'Date?': 'string',
        'Extension?': 'string',
        'File?': type({ 'Content64Encoded?': 'string' }),
        'Id?': 'string',
        'Title?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdEmployees: t.procedure
    .input(
      type({
        spaceId: 'string',
        'SSNumber?': 'string',
        'EmployeeNumber?': 'string',
        'WithContractingPartner?': 'string',
      }),
    )
    .output(type(EmployeeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdEmployeesAll: t.procedure
    .input(
      type({
        spaceId: 'string',
        'SSNumber?': 'string',
        'EmployeeNumber?': 'string',
        'WithContractingPartner?': 'string',
      }),
    )
    .output(type(EmployeeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdEmployers: t.procedure
    .input(
      type({ spaceId: 'string', 'EmployeeNumber?': 'string', 'WithContractingPartner?': 'string' }),
    )
    .output(type(EmployeeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdEmployersAll: t.procedure
    .input(
      type({ spaceId: 'string', 'EmployeeNumber?': 'string', 'WithContractingPartner?': 'string' }),
    )
    .output(type(EmployeeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdExtend: t.procedure
    .input(type({ spaceId: 'string' }))
    .output(
      type({
        'Extend?': type({}),
        'Id?': 'string',
        'ModificationDate?': 'string',
        'Name?': 'string',
        'Type?': "'private' | 'enterprise' | 'company' | 'association'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdExtend: t.procedure
    .input(type({ spaceId: 'string', body: type({}) }))
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFolders: t.procedure
    .input(
      type({
        'Name?': 'string',
        'Keywords?': 'string',
        'RootFolders?': "'all'",
        'Range?': 'string',
        'Class?': 'string',
        spaceId: 'string',
      }),
    )
    .output(type(FolderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersAll: t.procedure
    .input(
      type({
        'Name?': 'string',
        'Range?': 'string',
        'Keywords?': 'string',
        'Class?': 'string',
        spaceId: 'string',
      }),
    )
    .output(type(FolderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId: t.procedure
    .input(type({ spaceId: 'string', folderId: 'string', documentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId: t.procedure
    .input(
      type({
        spaceId: 'string',
        folderId: 'string',
        documentId: 'string',
        'Balance?': 'number',
        'Number?': 'number',
        'StatementDate?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentId: t.procedure
    .input(type({ spaceId: 'string', folderId: 'string', documentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentId: t.procedure
    .input(
      type({
        spaceId: 'string',
        folderId: 'string',
        documentId: 'string',
        'Amount?': 'string',
        'Designation?': 'string',
        'Reference?': 'string',
        'StartDate?': 'string',
        'Type?':
          "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentId: t.procedure
    .input(type({ spaceId: 'string', folderId: 'string', documentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentId: t.procedure
    .input(
      type({
        spaceId: 'string',
        folderId: 'string',
        documentId: 'string',
        'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'DeclarationDate?': 'string',
        'Order?':
          "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
        'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'TaxBase?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentId: t.procedure
    .input(type({ spaceId: 'string', folderId: 'string', documentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentId: t.procedure
    .input(
      type({
        spaceId: 'string',
        folderId: 'string',
        documentId: 'string',
        'Account?': "'CAB' | 'IKM' | 'PRK' | 'TXI' | 'VOY' | 'PTT' | 'FHR' | 'DIV' | 'RES'",
        'ArchivalDate?': 'string',
        'BeforeVAT?': 'number',
        'ExpenseDate?': 'string',
        'ExpenseReportId?': 'string',
        'Provider?': 'string',
        'Reason?': 'string',
        'Status?': "'R' | 'V' | 'W'",
        'VAT?': 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentId: t.procedure
    .input(type({ spaceId: 'string', folderId: 'string', documentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentId: t.procedure
    .input(
      type({
        spaceId: 'string',
        folderId: 'string',
        documentId: 'string',
        'BeforeVAT?': 'number',
        'ExpenseDate?': 'string',
        'InclVAT?': 'number',
        'ProcessingDate?': 'string',
        'VAT?': 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentId: t.procedure
    .input(type({ spaceId: 'string', folderId: 'string', documentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdInvoicesDocumentId: t.procedure
    .input(
      type({
        spaceId: 'string',
        folderId: 'string',
        documentId: 'string',
        'BeforeVAT?': 'number',
        'DueDate?': 'string',
        'InclVAT?': 'number',
        'InvoiceDate?': 'string',
        'Number?': 'string',
        'PaymentDate?': 'string',
        'Type?':
          "'commercial-invoice' | 'credit-note' | 'amending-invoice' | 'self-billing' | 'credit-self-billing' | 'down-payment-invoice' | 'informations-invoice'",
        'VAT?': 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentId: t.procedure
    .input(type({ spaceId: 'string', folderId: 'string', documentId: 'string' }))
    .output(type(PayrollSchema).and(type({ 'PayrollId?': 'string' })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId: t.procedure
    .input(type({ spaceId: 'string', folderId: 'string', documentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId: t.procedure
    .input(
      type({
        spaceId: 'string',
        folderId: 'string',
        documentId: 'string',
        'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'DeclarationDate?': 'string',
        'Reference?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentId: t.procedure
    .input(type({ spaceId: 'string', folderId: 'string', documentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdPayrollsDocumentId: t.procedure
    .input(
      type({
        spaceId: 'string',
        folderId: 'string',
        documentId: 'string',
        'Begin?': 'string',
        'EmployeeContributions?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'EmployerContributions?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'End?': 'string',
        'NetAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'TotalGrossAmount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefresh: t.procedure
    .input(type({ spaceId: 'string', folderId: 'string', documentId: 'string' }))
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentId: t.procedure
    .input(type({ spaceId: 'string', folderId: 'string', documentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdPayslipsDocumentId: t.procedure
    .input(
      type({
        spaceId: 'string',
        folderId: 'string',
        documentId: 'string',
        'Begin?': 'string',
        'EmployeeContributions?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'EmployerContributions?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'End?': 'string',
        'FixedGrossAmount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'NetAmount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'TotalGrossAmount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'Vacation?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'VariableGrossAmount?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentId: t.procedure
    .input(type({ spaceId: 'string', folderId: 'string', documentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentId: t.procedure
    .input(
      type({
        spaceId: 'string',
        folderId: 'string',
        documentId: 'string',
        'ContractDate?': 'string',
        'ContractDuration?': 'string',
        'ContractualChange?': 'string',
        'Position?': 'string',
        'WageDevelopments?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentId: t.procedure
    .input(type({ spaceId: 'string', folderId: 'string', documentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentId: t.procedure
    .input(
      type({
        spaceId: 'string',
        folderId: 'string',
        documentId: 'string',
        'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'DeclarationDate?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentId: t.procedure
    .input(type({ spaceId: 'string', folderId: 'string', documentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentId: t.procedure
    .input(
      type({
        spaceId: 'string',
        folderId: 'string',
        documentId: 'string',
        'Begin?': 'string',
        'CollectedVAT?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'CreditVAT?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'DeductibleVAT?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'End?': 'string',
        'ExemptTurnover?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'Number?': 'string',
        'PayableVAT?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'TaxableTurnover?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersId: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(
      type(type(FolderSchema).and(type({ 'Id?': 'string' }))).and(
        type({ 'ModificationDate?': 'string' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersId: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdAccountingYear: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdAccountingYear: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'Comment?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'NetIncome?': 'number',
          'NetPosition?': 'number',
          'Start?': 'string',
          'Tax?': 'number',
          'TaxableIncome?': 'number',
          'Turnover?': 'number',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdAccountings: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        'Date?': 'string',
        'FolderDate?': 'string',
        'Title?': 'string',
        'Workbook?': 'string',
        'Class?': 'string',
        'AccountedOn?': 'string',
        'WithFolders?': 'string',
        'Range?': 'string',
      }),
    )
    .output(type(AccountingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdAccountingsJournal: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        'DeliveryDate?': 'string',
        'AccountingDate?': 'string',
        'Number?': 'number.integer',
        'Workbook?': 'string',
        'YearMonth?': 'string',
        'Class?': 'string',
        'Code?': 'string',
        'TargetFolderName?': 'string',
      }),
    )
    .output(
      type(
        type({
          'AccountingDate?': 'string',
          'AccountingDocumentId?': 'string',
          'Class?': 'string',
          'Code?': 'string',
          'DeliveryDate?': 'string',
          'Id?': 'string',
          'Number?': 'number.integer',
          'TargetFolder?': type({ 'Id?': 'string', 'Name?': 'string' }),
          'Workbook?':
            "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
          'YearMonth?': 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdBank: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(BankSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdBank: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdBank: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'Comment?': 'string',
          'ContractReference?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Start?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdBankStatements: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        'Date?': 'string',
        'Number?': 'string',
        'Range?': 'string',
      }),
    )
    .output(type(BankStatementSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdBankStatements: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type(
          type({
            'Balance?': 'number',
            'DocumentId?': 'string',
            'Number?': 'number',
            'StatementDate?': 'string',
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Author?': 'string',
            'Balance?': 'number',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Number?': 'number',
            'StatementDate?': 'string',
            'Title?': 'string',
          }),
        ),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdCollectiveDecision: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'Comment?': 'string',
          'Date?': 'string',
          'DividendDistributions?': 'number',
          'DividendDistributionsDate?': 'string',
          'Event?': type(
            "'EGM' | 'CGM' | 'OGM' | 'ConstituentAssembly' | 'SolePartner' | 'OtherEvent' | 'Other' | 'Office' | 'ExecutiveCommittee' | 'Consulting' | 'Board' | 'PartnersMeeting'",
          ).describe(
            "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
          ),
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdCommonFolders: t.procedure
    .input(type({ id: 'string', spaceId: 'string', 'Name?': 'string', 'Keywords?': 'string' }))
    .output(type(FolderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdCommonFolders: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'ArchivalDate?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Name?': 'string',
          'Rights?': 'boolean',
        }),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdCommonFoldersAll: t.procedure
    .input(type({ id: 'string', spaceId: 'string', 'Name?': 'string', 'Keywords?': 'string' }))
    .output(type(FolderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdContractingPartner: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(
      type(
        type({ 'Class?': "'CompanyEntity' | 'Person'", 'Id?': 'string', 'Role?': 'string' }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdContractingPartnerSpace: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(
      type(
        type({ 'Class?': "'CompanyEntity' | 'Person'", 'Id?': 'string', 'Role?': 'string' }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdContractualDocuments: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        'Date?': 'string',
        'FolderDate?': 'string',
        'Type?':
          "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
        'Range?': 'string',
      }),
    )
    .output(type(ContractualDocumentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdContractualDocuments: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type(
          type({
            'Amount?': 'string',
            'Designation?': 'string',
            'DocumentId?': 'string',
            'Reference?': 'string',
            'StartDate?': 'string',
            'Type?':
              "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Amount?': 'string',
            'Author?': 'string',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'Designation?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Reference?': 'string',
            'StartDate?': 'string',
            'Title?': 'string',
            'Type?':
              "'contract' | 'engagement-letter' | 'amendment' | 'purchase-order' | 'delivery-order' | 'quotation' | 'other'",
          }),
        ),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdContractualRelationship: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(ContractualRelationshipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdCoporateTaxDeclarations: t.procedure
    .input(type({ id: 'string', spaceId: 'string', 'Date?': 'string', 'Range?': 'string' }))
    .output(type(CorporateTaxDeclarationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdCoporateTaxDeclarations: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type(
          type({
            'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'DeclarationDate?': 'string',
            'DocumentId?': 'string',
            'Order?':
              "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
            'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'TaxBase?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'Author?': 'string',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'DeclarationDate?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Order?':
              "'1st advance' | '2nd advance' | '3rd advance' | '4th advance' | 'regularization'",
            'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'TaxBase?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'Title?': 'string',
          }),
        ),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdCustomer: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(
      type(CustomerSchema).and(
        type({
          'Actors?': type(
            type({
              'Active?': 'string',
              'IsAdmin?': 'string',
              'MemberId?': 'string',
              'Name?': 'string',
              'Role?': 'string',
            }),
          ).array(),
          'ClientSpaceId?': 'string',
          'PortfolioId?': 'string',
          'SecondaryPortfolioIds?': 'string[]',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdCustomer: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdCustomer: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'Comment?': 'string',
          'CustomerNumber?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'KeepOld?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'PortfolioId?': 'string',
          'SecondaryPortfolioId?': 'string',
          'Start?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdDeliveriesJournal: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        'DeliveryDate?': 'string',
        'AccountingDate?': 'string',
        'Number?': 'number.integer',
        'Class?': 'string',
        'TargetFolderName?': 'string',
      }),
    )
    .output(
      type(
        type({
          'Author?': 'string',
          'Class?': 'string',
          'DeleteDate?': 'string',
          'DeliveryDate?': 'string',
          'Id?': 'string',
          'Number?': 'number.integer',
          'TargetFolder?': type({ 'Id?': 'string', 'Name?': 'string' }),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdDocuments: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        'Date?': 'string',
        'Title?': 'string',
        'FolderDate?': 'string',
        'Class?': 'string',
        'Range?': 'string',
      }),
    )
    .output(type(DocumentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdDocuments: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type(type({ 'DocumentId?': 'string' })).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Author?': 'string',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Title?': 'string',
          }),
        ),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetach: t.procedure
    .input(type({ id: 'string', spaceId: 'string', documentId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdEmployee: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(EmployeeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdEmployee: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdEmployee: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'Comment?': 'string',
          'ContractType?': 'string',
          'EmployeeNumber?': 'string',
          'End?': 'string',
          'Function?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'PostalMail?': 'boolean',
          'SSNumber?': 'string',
          'Start?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdExpenseProofs: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        'Date?': 'string',
        'FolderDate?': 'string',
        'Status?': "'R' | 'W' | 'V'",
        'NoExpenseReport?': 'boolean',
        'Range?': 'string',
      }),
    )
    .output(type(ExpenseProofSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdExpenseProofs: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type(
          type({
            'Account?': "'CAB' | 'IKM' | 'PRK' | 'TXI' | 'VOY' | 'PTT' | 'FHR' | 'DIV' | 'RES'",
            'ArchivalDate?': 'string',
            'BeforeVAT?': 'number',
            'DocumentId?': 'string',
            'ExpenseDate?': 'string',
            'ExpenseReportId?': 'string',
            'Provider?': 'string',
            'Reason?': 'string',
            'Status?': "'R' | 'V' | 'W'",
            'VAT?': 'number',
          }),
        ).or(
          type({
            'Account?': "'CAB' | 'IKM' | 'PRK' | 'TXI' | 'VOY' | 'PTT' | 'FHR' | 'DIV' | 'RES'",
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'ArchivalDate?': 'string',
            'Author?': 'string',
            'BeforeVAT?': 'number',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'ExpenseDate?': 'string',
            'ExpenseReportId?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Provider?': 'string',
            'Reason?': 'string',
            'Status?': "'R' | 'V' | 'W'",
            'Title?': 'string',
            'VAT?': 'number',
          }),
        ),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdExpenseReports: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        'Date?': 'string',
        'FolderDate?': 'string',
        'WithExtend?': "'true' | 'false'",
        'Range?': 'string',
        'ProcessingDate?': 'string',
        'ExpenseDate?': 'unknown',
        'SortOrder?': "'asc' | 'desc'",
        'SortName?': "'ExpenseDate' | 'InclVAT' | 'Title'",
      }),
    )
    .output(type(ExpenseReportSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdExpenseReports: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type(
          type({
            'BeforeVAT?': 'number',
            'Date?': 'string',
            'DocumentId?': 'string',
            'ExpenseDate?': 'string',
            'InclVAT?': 'number',
            'ProcessingDate?': 'string',
            'VAT?': 'number',
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Author?': 'string',
            'BeforeVAT?': 'number',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'ExpenseDate?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'InclVAT?': 'number',
            'ProcessingDate?': 'string',
            'Title?': 'string',
            'VAT?': 'number',
          }),
        ),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofs: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        expenseReportId: 'string',
        'Date?': 'string',
        'Status?': "'R' | 'W' | 'V'",
        'FolderDate?': 'string',
      }),
    )
    .output(type(ExpenseProofSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdInsurance: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(InsuranceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdInsurance: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdInsurance: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'Comment?': 'string',
          'CustomerNumber?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'PolicyNumber?': 'string',
          'Start?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdInvoices: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        'Title?': 'string',
        'Date?': 'string',
        'Number?': 'string',
        'InclVAT?': 'number',
        'BeforeVAT?': 'number',
        'DueDate?': 'string',
        'PaymentDate?': 'string',
        'InvoiceDate?': 'string',
        'FolderDate?': 'string',
        'AccountedOn?': 'string',
        'WithExtend?': 'string',
        'Extend?': 'string',
        'Range?': 'string',
        'SortOrder?': "'asc' | 'desc'",
        'SortName?':
          "'DueDate' | 'PaymentDate' | 'InvoiceDate' | 'InclVAT' | 'Contracting' | 'Title'",
      }),
    )
    .output(type(InvoiceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdInvoices: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type(
          type({
            'BeforeVAT?': 'number',
            'Date?': 'string',
            'DocumentId?': 'string',
            'DueDate?': 'string',
            'InclVAT?': 'number',
            'InvoiceDate?': 'string',
            'Number?': 'string',
            'PaymentDate?': 'string',
            'Type?':
              "'commercial-invoice' | 'credit-note' | 'amending-invoice' | 'self-billing' | 'credit-self-billing' | 'down-payment-invoice' | 'informations-invoice'",
            'VAT?': 'number',
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Author?': 'string',
            'BeforeVAT?': 'number',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'DueDate?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'InclVAT?': 'number',
            'InvoiceDate?': 'string',
            'Number?': 'string',
            'PaymentDate?': 'string',
            'Title?': 'string',
            'Type?':
              "'commercial-invoice' | 'credit-note' | 'amending-invoice' | 'self-billing' | 'credit-self-billing' | 'down-payment-invoice' | 'informations-invoice'",
            'VAT?': 'number',
          }),
        ),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdLegalEntity: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type({ 'Class?': "'CompanyEntity' | 'Person'", 'Id?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdLoan: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(LoanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdLoan: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdLoan: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'Category?':
            "'debt spreading' | 'bank loan' | 'current account' | 'overdraft agreement' | 'leasing' | 'obligation'",
          'Comment?': 'string',
          'Designation?': 'string',
          'DueAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'MonthsNumber?': 'number',
          'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'Start?': 'string',
          'TotalCost?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdMessages: t.procedure
    .input(
      type({
        'Text?': 'string',
        'Range?': 'string',
        'MessageDate?': 'string',
        spaceId: 'string',
        id: 'string',
      }),
    )
    .output(type(MessageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdMessages: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'Level?': "'confidential' | 'regular'",
          'MessageDate?': 'string',
          'Notify?': type({ 'How?': "'std' | 'mail' | 'sms'", 'MemberIds?': 'string[]' }),
          'Text?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdMessagesMessageId: t.procedure
    .input(type({ id: 'string', spaceId: 'string', messageId: 'string' }))
    .output(
      type(type(MessageSchema).and(type({ 'Id?': 'string' }))).and(
        type({ 'ModificationDate?': 'string' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdMessagesMessageId: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        messageId: 'string',
        body: type({
          'Level?': "'confidential' | 'regular'",
          'MessageDate?': 'string',
          'Notify?': type({ 'How?': "'std' | 'mail' | 'sms'", 'MemberIds?': 'string[]' }),
          'Text?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdNominativeSocialDeclarations: t.procedure
    .input(type({ id: 'string', spaceId: 'string', 'Date?': 'string', 'Range?': 'string' }))
    .output(type(type(PayrollSchema).and(type({ 'PayrollId?': 'string' }))).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdOtherTaxes: t.procedure
    .input(type({ id: 'string', spaceId: 'string', 'Date?': 'string', 'Range?': 'string' }))
    .output(type(OtherTaxSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdOtherTaxes: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type(
          type({
            'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'DeclarationDate?': 'string',
            'DocumentId?': 'string',
            'Reference?': 'string',
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'Author?': 'string',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'DeclarationDate?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Reference?': 'string',
            'Title?': 'string',
          }),
        ),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdPasswords: t.procedure
    .input(type({ spaceId: 'string', id: 'string' }))
    .output(type(type(PasswordSchema).and(type({ 'Id?': 'string' }))).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdPasswords: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'Comment?': 'string',
          'Designation?': 'string',
          'Ident?': 'string',
          'Link?': 'string',
          'Password?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdPasswordsPasswordId: t.procedure
    .input(type({ id: 'string', spaceId: 'string', passwordId: 'string' }))
    .output(type(PasswordSchema).and(type({ 'Id?': 'string' })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdPasswordsPasswordId: t.procedure
    .input(type({ id: 'string', spaceId: 'string', passwordId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdPasswordsPasswordId: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        passwordId: 'string',
        body: type({
          'Comment?': 'string',
          'Designation?': 'string',
          'Ident?': 'string',
          'Link?': 'string',
          'Password?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdPayrolls: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        'Date?': 'string',
        'Begin?': 'string',
        'End?': 'string',
        'Range?': 'string',
      }),
    )
    .output(type(PayrollSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdPayrolls: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type(
          type({
            'Begin?': 'string',
            'DocumentId?': 'string',
            'EmployeeContributions?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'EmployerContributions?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'End?': 'string',
            'NetAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'TotalGrossAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Author?': 'string',
            'Begin?': 'string',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'EmployeeContributions?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'EmployerContributions?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'End?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'NetAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'Title?': 'string',
            'TotalGrossAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }),
        ),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        payrollId: 'string',
        body: type(type({ 'DocumentId?': 'string' })).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Author?': 'string',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Title?': 'string',
          }),
        ),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration: t.procedure
    .input(type({ id: 'string', spaceId: 'string', payrollId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdPayslips: t.procedure
    .input(type({ id: 'string', spaceId: 'string', 'Date?': 'string', 'Range?': 'string' }))
    .output(type(PaySlipSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdPayslips: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type(
          type({
            'Begin?': 'string',
            'DocumentId?': 'string',
            'EmployeeContributions?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'EmployerContributions?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'End?': 'string',
            'FixedGrossAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'NetAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'TotalGrossAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'Vacation?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'VariableGrossAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Author?': 'string',
            'Begin?': 'string',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'EmployeeContributions?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'EmployerContributions?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'End?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'FixedGrossAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'NetAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'Title?': 'string',
            'TotalGrossAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'Vacation?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'VariableGrossAmount?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }),
        ),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdPortfolioPortfolioId: t.procedure
    .input(type({ id: 'string', spaceId: 'string', portfolioId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdProfessionalVehicle: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdProfessionalVehicle: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'Brand?': 'string',
          'Comment?': 'string',
          'CompanyTax?': 'boolean',
          'DateIn?': 'string',
          'DateOut?': 'string',
          'Designation?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Model?': 'string',
          'RegistrationDate?': 'string',
          'RegistrationNumber?': 'string',
          'Type?': 'string',
          'Value?': 'number',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdProvider: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdProvider: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdProvider: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'Comment?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'ProviderNumber?': 'string',
          'Start?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdRequiredDocuments: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(
      type(
        type({
          'Comment?': 'string',
          'Date?': 'string',
          'DocIds?': 'string[]',
          'Id?': 'string',
          'Name?': 'string',
          'Status?': "'waiting' | 'validated' | 'ended'",
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentid: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        requireddocumentid: 'string',
        body: type({ 'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }) }),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentid: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        requireddocumentid: 'string',
        body: type({ 'Status?': "'waiting' | 'ended' | 'validated'" }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentId: t.procedure
    .input(
      type({ id: 'string', spaceId: 'string', requireddocumentid: 'string', documentId: 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSections: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type(type(SectionSchema).and(type({ 'Type?': 'string' }))).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSocialContracts: t.procedure
    .input(type({ id: 'string', spaceId: 'string', 'Date?': 'string', 'Range?': 'string' }))
    .output(type(SocialContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdSocialContracts: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type(
          type({
            'ContractDate?': 'string',
            'ContractDuration?': 'string',
            'ContractualChange?': 'string',
            'DocumentId?': 'string',
            'Position?': 'string',
            'WageDevelopments?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Author?': 'string',
            'Code?': 'string',
            'Comment?': 'string',
            'ContractDate?': 'string',
            'ContractDuration?': 'string',
            'ContractualChange?': 'string',
            'Date?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Position?': 'string',
            'Title?': 'string',
            'WageDevelopments?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }),
        ),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSocialDeclarations: t.procedure
    .input(type({ id: 'string', spaceId: 'string', 'Date?': 'string', 'Range?': 'string' }))
    .output(type(SocialDeclarationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdSocialDeclarations: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type(
          type({
            'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'DeclarationDate?': 'string',
            'DocumentId?': 'string',
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
            'Author?': 'string',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'DeclarationDate?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Title?': 'string',
          }),
        ),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSocialRegimes: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(SocialRegimeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdSocialRegimes: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdSocialRegimes: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'Comment?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Periodicity?': "'monthly' | 'quarterly' | 'half-yearly' | 'annual' | 'null'",
          'Start?': 'string',
          'Type?': "'mandatory' | 'optional' | 'null'",
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdSumInvoices: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        'Number?': 'string',
        'InclVat?': 'number',
        'BeforeVAT?': 'number',
        'DueDate?': 'string',
        'PaymentDate?': 'string',
        'InvoiceDate?': 'string',
      }),
    )
    .output(type({ 'BeforeVAT?': 'number', 'InclVAT?': 'number', 'VAT?': 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdTaxContract: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdFoldersIdTaxContract: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'ArchivalDate?': 'string',
          'Comment?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Start?': 'string',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdVatDeclarations: t.procedure
    .input(type({ id: 'string', spaceId: 'string', 'Date?': 'string', 'Range?': 'string' }))
    .output(type(VATDeclarationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdVatDeclarations: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type(
          type({
            'Begin?': 'string',
            'CollectedVAT?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'CreditVAT?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'DeductibleVAT?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'DocumentId?': 'string',
            'End?': 'string',
            'ExemptTurnover?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'Number?': 'string',
            'PayableVAT?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'TaxableTurnover?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
          }),
        ).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Author?': 'string',
            'Begin?': 'string',
            'Code?': 'string',
            'CollectedVAT?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'Comment?': 'string',
            'CreditVAT?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'Date?': 'string',
            'DeductibleVAT?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'End?': 'string',
            'ExemptTurnover?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Number?': 'string',
            'PayableVAT?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'TaxableTurnover?': type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38),
            'Title?': 'string',
          }),
        ),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdFoldersIdDocumentClass: t.procedure
    .input(type({ id: 'string', spaceId: 'string', documentClass: 'string' }))
    .output(type(DocumentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdFoldersIdDocumentClass: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        documentClass: 'string',
        body: type(type({ 'DocumentId?': 'string' })).or(
          type({
            'Accounting?': type({
              'AccountedOn?': 'string',
              'Workbook?':
                "'customer' | 'provider' | 'bank' | 'cashWoucher' | 'fiscal' | 'insurance' | 'social' | 'other' | 'permanent'",
              'YearMonth?': 'string',
            }),
            'Author?': 'string',
            'Code?': 'string',
            'Comment?': 'string',
            'Date?': 'string',
            'File?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
            'Title?': 'string',
          }),
        ),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdFoldersIdDocumentClass: t.procedure
    .input(type({ spaceId: 'string', id: 'string', documentClass: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdBanks: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type(BankSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdBanks: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'Comment?': 'string',
          'ContractReference?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Start?': 'string',
        }),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdBanksAll: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type(BankSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdContracts: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type(ContractSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdContractualRelationships: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type(ContractualRelationshipSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAll: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type(ContractualRelationshipSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdCustomers: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type(CustomerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdCustomers: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'Comment?': 'string',
          'CustomerNumber?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'PortfolioId?': 'string',
          'Start?': 'string',
        }),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdCustomersAll: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type(CustomerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdInsurances: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type(InsuranceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdInsurances: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'Comment?': 'string',
          'CustomerNumber?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'PolicyNumber?': 'string',
          'Start?': 'string',
        }),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdInsurancesAll: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type(InsuranceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdLoans: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type(LoanSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdLoans: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'Amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'Category?':
            "'debt spreading' | 'bank loan' | 'current account' | 'overdraft agreement' | 'leasing' | 'obligation'",
          'Comment?': 'string',
          'Designation?': 'string',
          'DueAmount?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'MonthsNumber?': 'number',
          'Rate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
          'Start?': 'string',
          'TotalCost?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38),
        }),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdLoansAll: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type(LoanSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdProviders: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type(ProviderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdProviders: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'Comment?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'ProviderNumber?': 'string',
          'Start?': 'string',
        }),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdProvidersAll: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type(ProviderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdSocialRegimes: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type(SocialRegimeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdLegalEntitiesIdSocialRegimes: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'Comment?': 'string',
          'Designation?': 'string',
          'End?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'Periodicity?': "'monthly' | 'quarterly' | 'half-yearly' | 'annual' | 'null'",
          'Start?': 'string',
          'Type?': "'mandatory' | 'optional' | 'null'",
        }),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLegalEntitiesIdSocialRegimesAll: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type(SocialRegimeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLoans: t.procedure
    .input(type({ spaceId: 'string' }))
    .output(type(LoanSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdLoansAll: t.procedure
    .input(type({ spaceId: 'string' }))
    .output(type(LoanSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdCallForDocument: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        'Categories?': 'string[]',
        'ClientManagement?': "'no' | 'manager' | 'adn'",
        'Comment?': 'string',
        'Contact?': 'string',
        'IsAdmin?': 'boolean',
        'Message?': 'string',
        'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
        'PlayerEnd?': 'string',
        'Signature?': 'string',
        'Subject?': 'string',
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdPersonsIdCallForDocument: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        'Categories?': 'string[]',
        'ClientManagement?': "'no' | 'manager' | 'adn'",
        'IsAdmin?': 'boolean',
        'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
        'PlayerEnd?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdEmployees: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type(EmployeeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdEmployees: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        body: type({
          'About?': 'string',
          'Comment?': 'string',
          'ContractType?': 'string',
          'EmployeeNumber?': 'string',
          'End?': 'string',
          'Function?': 'string',
          'Home?': 'boolean',
          'Keywords?': 'string[]',
          'Level?': "'confidential' | 'regular' | 'public'",
          'PostalMail?': 'boolean',
          'SSNumber?': 'string',
          'Start?': 'string',
        }),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdEmployeesAll: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(type(EmployeeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdExchange: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(
      type(type(FolderSchema).and(type({ 'Id?': 'string' }))).and(
        type({ 'ModificationDate?': 'string' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdFollowUps: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .output(FollowUpSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdGuestInSpace: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        'ClientManagement?': "'no' | 'manager' | 'adn'",
        'Comment?': 'string',
        'Contact?': 'string',
        'Folders?': type(type({ 'Id?': 'string', 'Right?': "'read' | 'write'" })).array(),
        'GroupIds?': 'string[]',
        'IsAdmin?': 'boolean',
        'MemberId?': 'string',
        'Message?': 'string',
        'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
        'PlayerEnd?': 'string',
        'Signature?': 'string',
        'Subject?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdPersonsIdGuestInSpace: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdPersonsIdGuestInSpace: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        'ClientManagement?': "'no' | 'manager' | 'adn'",
        'Folders?': type(type({ 'Id?': 'string', 'Right?': "'read' | 'write'" })).array(),
        'GroupIds?': 'string[]',
        'IsAdmin?': 'boolean',
        'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
        'PlayerEnd?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsIdInvitation: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdInvitation: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        'ClientManagement?': "'no' | 'manager' | 'adn'",
        'EmployeeAccess?': 'boolean',
        'Folders?': type(type({ 'Id?': 'string', 'Right?': "'read' | 'write'" })).array(),
        'GroupIds?': 'string[]',
        'IsAdmin?': 'boolean',
        'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
        'PlayerEnd?': 'string',
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesSpaceIdPersonsIdInvitation: t.procedure
    .input(type({ id: 'string', spaceId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdPersonsIdInvitation: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        'ClientManagement?': "'no' | 'manager' | 'adn'",
        'EmployeeAccess?': 'boolean',
        'Folders?': type(type({ 'Id?': 'string', 'Right?': "'read' | 'write'" })).array(),
        'GroupIds?': 'string[]',
        'IsAdmin?': 'boolean',
        'Player?': "'guest' | 'owner' | 'manager' | 'assistant' | 'collaborator'",
        'PlayerEnd?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdPersonsIdInvitationInvitationIdSend: t.procedure
    .input(
      type({
        id: 'string',
        invitationId: 'string',
        spaceId: 'string',
        'Contact?': 'string',
        'Message?': 'string',
        'Signature?': 'string',
        'Subject?': 'string',
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdPersonsMemberIdFoldersId: t.procedure
    .input(type({ id: 'string', spaceId: 'string', memberId: 'string' }))
    .output(type(AccessSchema).and(FolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpacesSpaceIdPersonsMemberIdFoldersId: t.procedure
    .input(
      type({
        id: 'string',
        spaceId: 'string',
        memberId: 'string',
        body: type(type({ 'Right?': "'write' | 'read' | 'none'" })).and(
          type({
            'About?': 'string',
            'Home?': 'boolean',
            'Keywords?': 'string[]',
            'Level?': "'confidential' | 'regular' | 'public'",
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdProviders: t.procedure
    .input(type({ spaceId: 'string', 'WithContractingPartner?': 'string' }))
    .output(type(ProviderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdProvidersAll: t.procedure
    .input(type({ spaceId: 'string', 'WithContractingPartner?': 'string' }))
    .output(type(ProviderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdSearch: t.procedure
    .input(
      type({
        spaceId: 'string',
        'Query?': 'string',
        'Range?': 'string',
        'QueryContext?': type({
          'Class?': "'Folder' | 'Document' | 'Message'",
          'Filters?': type({
            'DocumentClass?': 'string',
            'ExcludedFolders?': 'string[]',
            'IncludedFolders?': 'string[]',
          }),
        }),
      }),
    )
    .output(
      type({
        'Count?': type(
          type({ 'Class?': "'Document' | 'Message' | 'Folder'", 'Count?': 'number.integer' }),
        ).array(),
        'Results?': type(
          type({
            'Class?': "'Document' | 'Message' | 'Folder'",
            'Extract?': type({ 'Text?': 'string', 'Where?': 'string' }),
            'Id?': 'string',
            'Label?': 'string',
            'Location?': 'string[]',
            'Score?': 'number',
            'Specific?': type({ 'Extension?': 'string' }),
          }),
        ).array(),
        'TotalCount?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdSocialRegimes: t.procedure
    .input(type({ spaceId: 'string', 'WithContractingPartner?': 'string' }))
    .output(type(SocialRegimeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdSocialRegimesAll: t.procedure
    .input(type({ spaceId: 'string', 'WithContractingPartner?': 'string' }))
    .output(type(SocialRegimeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdSpacesInvoicings: t.procedure
    .input(type({ spaceId: 'string', 'Date?': 'string' }))
    .output(type(SpacesInvoicingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
