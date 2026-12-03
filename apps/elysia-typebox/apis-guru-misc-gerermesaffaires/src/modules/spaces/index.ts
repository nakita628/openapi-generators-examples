import { Elysia, t } from 'elysia'
import {
  AccessSchema,
  AccountingSchema,
  AccountingYearSchema,
  BankSchema,
  BankStatementSchema,
  CallForDocumentSchema,
  CollectiveDecisionSchema,
  CompanyEntitySchema,
  ContractSchema,
  ContractualRelationshipSchema,
  ContractualDocumentSchema,
  CorporateTaxDeclarationSchema,
  CustomerSchema,
  DocumentSchema,
  EmployeeSchema,
  ExpenseProofSchema,
  ExpenseReportSchema,
  FolderSchema,
  FollowUpSchema,
  GroupSchema,
  GuestInSpaceSchema,
  InsuranceSchema,
  InvitationPersonSchema,
  InvoiceSchema,
  LegalSchema,
  LegalEntitySchema,
  LoanSchema,
  MessageSchema,
  ModifyCollectSchema,
  ModifyInvitationSchema,
  OtherTaxSchema,
  PasswordSchema,
  PaySlipSchema,
  PayrollSchema,
  PersonSchema,
  PortfolioSchema,
  ProfessionalPropertiesSchema,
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
} from '../../components/schemas'
import { SpacesModel } from './model'

export const spaces = new Elysia()
  .model({
    Access: AccessSchema,
    Accounting: AccountingSchema,
    AccountingYear: AccountingYearSchema,
    Bank: BankSchema,
    BankStatement: BankStatementSchema,
    CallForDocument: CallForDocumentSchema,
    CollectiveDecision: CollectiveDecisionSchema,
    CompanyEntity: CompanyEntitySchema,
    Contract: ContractSchema,
    ContractualRelationship: ContractualRelationshipSchema,
    ContractualDocument: ContractualDocumentSchema,
    CorporateTaxDeclaration: CorporateTaxDeclarationSchema,
    Customer: CustomerSchema,
    Document: DocumentSchema,
    Employee: EmployeeSchema,
    ExpenseProof: ExpenseProofSchema,
    ExpenseReport: ExpenseReportSchema,
    Folder: FolderSchema,
    FollowUp: FollowUpSchema,
    Group: GroupSchema,
    GuestInSpace: GuestInSpaceSchema,
    Insurance: InsuranceSchema,
    InvitationPerson: InvitationPersonSchema,
    Invoice: InvoiceSchema,
    Legal: LegalSchema,
    LegalEntity: LegalEntitySchema,
    Loan: LoanSchema,
    Message: MessageSchema,
    ModifyCollect: ModifyCollectSchema,
    ModifyInvitation: ModifyInvitationSchema,
    OtherTax: OtherTaxSchema,
    Password: PasswordSchema,
    PaySlip: PaySlipSchema,
    Payroll: PayrollSchema,
    Person: PersonSchema,
    Portfolio: PortfolioSchema,
    ProfessionalProperties: ProfessionalPropertiesSchema,
    ProfessionalVehicle: ProfessionalVehicleSchema,
    Provider: ProviderSchema,
    Section: SectionSchema,
    SocialContract: SocialContractSchema,
    SocialDeclaration: SocialDeclarationSchema,
    SocialRegime: SocialRegimeSchema,
    Space: SpaceSchema,
    SpacesInvoicing: SpacesInvoicingSchema,
    TaxContract: TaxContractSchema,
    Trigger: TriggerSchema,
    VATDeclaration: VATDeclarationSchema,
  })
  .get('/spaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpacesModel.getSpacesQuery,
    response: { 200: SpacesModel.getSpacesResponse200 },
    detail: { tags: [], description: 'Returns spaces of my group', operationId: 'getSpaces' },
  })
  .post('/spaces', ({ body }) => { throw new Error('Not implemented') }, {
    body: SpacesModel.postSpacesBody,
    response: { 201: SpacesModel.postSpacesResponse201 },
    detail: {
      tags: [],
      description: 'Add a Space in my group',
      operationId: 'postSpaces',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/all', ({ query }) => { throw new Error('Not implemented') }, {
    query: SpacesModel.getSpacesAllQuery,
    response: { 200: SpacesModel.getSpacesAllResponse200 },
    detail: { tags: [], description: 'Returns all spaces', operationId: 'getSpacesAll' },
  })
  .get('/spaces/:spaceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdResponse200 },
    detail: { tags: [], description: 'Returns a space', operationId: 'getSpacesBySpaceId' },
  })
  .delete('/spaces/:spaceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Delete a Space (only space not delivered to customer)',
      operationId: 'deleteSpacesBySpaceId',
    },
  })
  .patch('/spaces/:spaceId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdParams,
    body: SpacesModel.patchSpacesBySpaceIdBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Modify a Space (except private)',
      operationId: 'patchSpacesBySpaceId',
    },
  })
  .get('/spaces/:spaceId/accounting-year', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdAccountingYearParams,
    query: SpacesModel.getSpacesBySpaceIdAccountingYearQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdAccountingYearResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of accounting years for the space {id}',
      operationId: 'getSpacesBySpaceIdAccountingYear',
    },
  })
  .post('/spaces/:spaceId/accounting-year', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdAccountingYearParams,
    body: SpacesModel.postSpacesBySpaceIdAccountingYearBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdAccountingYearResponse201 },
    detail: {
      tags: [],
      description: 'Create a accounting year for the space id',
      operationId: 'postSpacesBySpaceIdAccountingYear',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/collective-decision', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdCollectiveDecisionParams,
    query: SpacesModel.getSpacesBySpaceIdCollectiveDecisionQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdCollectiveDecisionResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of collective decisions for the space {id}',
      operationId: 'getSpacesBySpaceIdCollectiveDecision',
    },
  })
  .post('/spaces/:spaceId/collective-decision', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdCollectiveDecisionParams,
    body: SpacesModel.postSpacesBySpaceIdCollectiveDecisionBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdCollectiveDecisionResponse201 },
    detail: {
      tags: [],
      description: 'Create a colletive decision for the space id',
      operationId: 'postSpacesBySpaceIdCollectiveDecision',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/company-entities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdCompanyEntitiesParams,
    query: SpacesModel.getSpacesBySpaceIdCompanyEntitiesQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdCompanyEntitiesResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of company entities',
      operationId: 'getSpacesBySpaceIdCompanyEntities',
    },
  })
  .post('/spaces/:spaceId/company-entities', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdCompanyEntitiesParams,
    body: SpacesModel.postSpacesBySpaceIdCompanyEntitiesBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdCompanyEntitiesResponse201 },
    detail: {
      tags: [],
      description: 'Add a Company Entity in a Space',
      operationId: 'postSpacesBySpaceIdCompanyEntities',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/company-entities/all', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdCompanyEntitiesAllParams,
    query: SpacesModel.getSpacesBySpaceIdCompanyEntitiesAllQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdCompanyEntitiesAllResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of company entities even company entities archived',
      operationId: 'getSpacesBySpaceIdCompanyEntitiesAll',
    },
  })
  .get('/spaces/:spaceId/company-entities/:companyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdCompanyEntitiesByCompanyIdParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdCompanyEntitiesByCompanyIdResponse200 },
    detail: {
      tags: [],
      description: 'Returns a compay entity',
      operationId: 'getSpacesBySpaceIdCompanyEntitiesByCompanyId',
    },
  })
  .patch('/spaces/:spaceId/company-entities/:companyId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdCompanyEntitiesByCompanyIdParams,
    body: SpacesModel.patchSpacesBySpaceIdCompanyEntitiesByCompanyIdBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Modify a company entity',
      operationId: 'patchSpacesBySpaceIdCompanyEntitiesByCompanyId',
    },
  })
  .get('/spaces/:spaceId/company-entities/:companyId/details', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdCompanyEntitiesByCompanyIdDetailsParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdCompanyEntitiesByCompanyIdDetailsResponse200 },
    detail: {
      tags: [],
      description: 'Returns all details of a company entity',
      operationId: 'getSpacesBySpaceIdCompanyEntitiesByCompanyIdDetails',
    },
  })
  .post('/spaces/:spaceId/company-entities/:companyId/details', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdCompanyEntitiesByCompanyIdDetailsParams,
    body: SpacesModel.postSpacesBySpaceIdCompanyEntitiesByCompanyIdDetailsBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Replace or Add a contact detail for a person',
      operationId: 'postSpacesBySpaceIdCompanyEntitiesByCompanyIdDetails',
    },
  })
  .delete('/spaces/:spaceId/company-entities/:companyId/details/:designation', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdCompanyEntitiesByCompanyIdDetailsByDesignationParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete a contact detail for a company entity',
      operationId: 'deleteSpacesBySpaceIdCompanyEntitiesByCompanyIdDetailsByDesignation',
    },
  })
  .post('/spaces/:spaceId/documents/download', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdDocumentsDownloadParams,
    body: SpacesModel.postSpacesBySpaceIdDocumentsDownloadBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdDocumentsDownloadResponse201 },
    detail: {
      tags: [],
      description: 'create an archive with documents',
      operationId: 'postSpacesBySpaceIdDocumentsDownload',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/persons/:memberId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdPersonsByMemberIdParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdPersonsByMemberIdResponse200 },
    detail: {
      tags: [],
      description: 'return the access of a person in a customer contract',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdPersonsByMemberId',
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/persons/:memberId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdPersonsByMemberIdParams,
    body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdPersonsByMemberIdBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Add/Modify/Delete a person in a customer contract (except manager)',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdPersonsByMemberId',
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/persons/:memberId/activeaccess', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdPersonsByMemberIdActiveaccessParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'open an access',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdPersonsByMemberIdActiveaccess',
    },
  })
  .patch(
    '/spaces/:spaceId/folders/:folderId/persons/:memberId/unactiveaccess',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdPersonsByMemberIdUnactiveaccessParams,
      response: { 204: t.Void() },
      detail: {
        tags: [],
        description: 'close an access',
        operationId: 'patchSpacesBySpaceIdFoldersByFolderIdPersonsByMemberIdUnactiveaccess',
      },
    },
  )
  .post(
    '/spaces/:spaceId/folders/:folderId/persons/:memberId/guest-in-space',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdPersonsByMemberIdGuestInSpaceParams,
      body: 'InvitationPerson',
      response: { 204: t.Void() },
      detail: {
        tags: [],
        description: 'invite a owner in a space',
        operationId: 'postSpacesBySpaceIdFoldersByFolderIdPersonsByMemberIdGuestInSpace',
        security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
      },
    },
  )
  .get('/spaces/:spaceId/groups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdGroupsParams,
    query: SpacesModel.getSpacesBySpaceIdGroupsQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdGroupsResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of groups',
      operationId: 'getSpacesBySpaceIdGroups',
    },
  })
  .post('/spaces/:spaceId/groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdGroupsParams,
    body: SpacesModel.postSpacesBySpaceIdGroupsBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdGroupsResponse201 },
    detail: {
      tags: [],
      description: 'Add a group in a Space',
      operationId: 'postSpacesBySpaceIdGroups',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/groups/all', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdGroupsAllParams,
    query: SpacesModel.getSpacesBySpaceIdGroupsAllQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdGroupsAllResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of groups even archived of the space',
      operationId: 'getSpacesBySpaceIdGroupsAll',
    },
  })
  .get('/spaces/:spaceId/groups/:groupId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdGroupsByGroupIdParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdGroupsByGroupIdResponse200 },
    detail: {
      tags: [],
      description: 'Returns a group',
      operationId: 'getSpacesBySpaceIdGroupsByGroupId',
    },
  })
  .patch('/spaces/:spaceId/groups/:groupId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdGroupsByGroupIdParams,
    body: SpacesModel.patchSpacesBySpaceIdGroupsByGroupIdBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Modify a group',
      operationId: 'patchSpacesBySpaceIdGroupsByGroupId',
    },
  })
  .delete('/spaces/:spaceId/groups/:groupId/folders/:folderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdGroupsByGroupIdFoldersByFolderIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete access to a folder for a group',
      operationId: 'deleteSpacesBySpaceIdGroupsByGroupIdFoldersByFolderId',
    },
  })
  .patch('/spaces/:spaceId/groups/:groupId/folders/:folderId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdGroupsByGroupIdFoldersByFolderIdParams,
    body: SpacesModel.patchSpacesBySpaceIdGroupsByGroupIdFoldersByFolderIdBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Add access to a folder for a group',
      operationId: 'patchSpacesBySpaceIdGroupsByGroupIdFoldersByFolderId',
    },
  })
  .delete('/spaces/:spaceId/groups/:groupId/persons/:memberId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdGroupsByGroupIdPersonsByMemberIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Delete a person of a group',
      operationId: 'deleteSpacesBySpaceIdGroupsByGroupIdPersonsByMemberId',
    },
  })
  .patch('/spaces/:spaceId/groups/:groupId/persons/:memberId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdGroupsByGroupIdPersonsByMemberIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Add a person to a group',
      operationId: 'patchSpacesBySpaceIdGroupsByGroupIdPersonsByMemberId',
    },
  })
  .get('/spaces/:spaceId/legal', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdLegalParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdLegalResponse200 },
    detail: {
      tags: [],
      description: 'Returns legal information of a space (except private)',
      operationId: 'getSpacesBySpaceIdLegal',
    },
  })
  .patch('/spaces/:spaceId/legal', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdLegalParams,
    body: SpacesModel.patchSpacesBySpaceIdLegalBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Modify legal information of a Space (except private)',
      operationId: 'patchSpacesBySpaceIdLegal',
    },
  })
  .get('/spaces/:spaceId/logo', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdLogoParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdLogoResponse200 },
    detail: {
      tags: [],
      description: 'Returns a space with the logo',
      operationId: 'getSpacesBySpaceIdLogo',
    },
  })
  .get('/spaces/:spaceId/persons', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdPersonsParams,
    query: SpacesModel.getSpacesBySpaceIdPersonsQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdPersonsResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of persons',
      operationId: 'getSpacesBySpaceIdPersons',
    },
  })
  .post('/spaces/:spaceId/persons', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdPersonsParams,
    body: SpacesModel.postSpacesBySpaceIdPersonsBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdPersonsResponse201 },
    detail: {
      tags: [],
      description: 'Add a Person in a Space',
      operationId: 'postSpacesBySpaceIdPersons',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/persons/all', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdPersonsAllParams,
    query: SpacesModel.getSpacesBySpaceIdPersonsAllQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdPersonsAllResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of persons even persons archived',
      operationId: 'getSpacesBySpaceIdPersonsAll',
    },
  })
  .patch('/spaces/:spaceId/persons/:memberId/player', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdPersonsByMemberIdPlayerParams,
    body: SpacesModel.patchSpacesBySpaceIdPersonsByMemberIdPlayerBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Modify the role of a person',
      operationId: 'patchSpacesBySpaceIdPersonsByMemberIdPlayer',
    },
  })
  .get('/spaces/:spaceId/persons/:memberId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdResponse200 },
    detail: {
      tags: [],
      description: 'Returns a person',
      operationId: 'getSpacesBySpaceIdPersonsByMemberId',
    },
  })
  .delete('/spaces/:spaceId/persons/:memberId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdPersonsByMemberIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete a person',
      operationId: 'deleteSpacesBySpaceIdPersonsByMemberId',
    },
  })
  .patch('/spaces/:spaceId/persons/:memberId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdPersonsByMemberIdParams,
    body: SpacesModel.patchSpacesBySpaceIdPersonsByMemberIdBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Modify a person',
      operationId: 'patchSpacesBySpaceIdPersonsByMemberId',
    },
  })
  .get('/spaces/:spaceId/persons/:memberId/details', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdDetailsParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdDetailsResponse200 },
    detail: {
      tags: [],
      description: 'Returns all details of a person',
      operationId: 'getSpacesBySpaceIdPersonsByMemberIdDetails',
    },
  })
  .post('/spaces/:spaceId/persons/:memberId/details', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdPersonsByMemberIdDetailsParams,
    body: SpacesModel.postSpacesBySpaceIdPersonsByMemberIdDetailsBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Replace or Add a contact detail for a person',
      operationId: 'postSpacesBySpaceIdPersonsByMemberIdDetails',
    },
  })
  .delete('/spaces/:spaceId/persons/:memberId/details/:designation', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdPersonsByMemberIdDetailsByDesignationParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete a contact detail for a person',
      operationId: 'deleteSpacesBySpaceIdPersonsByMemberIdDetailsByDesignation',
    },
  })
  .get('/spaces/:spaceId/persons/:memberId/folders', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdFoldersParams,
    query: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdFoldersQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdFoldersResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of folders with exceptionnal access of the person personId',
      operationId: 'getSpacesBySpaceIdPersonsByMemberIdFolders',
    },
  })
  .get('/spaces/:spaceId/persons/:memberId/groups', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdGroupsParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdGroupsResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of groups of the person personId',
      operationId: 'getSpacesBySpaceIdPersonsByMemberIdGroups',
    },
  })
  .get('/spaces/:spaceId/persons/:memberId/portfolios', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdPortfoliosParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdPortfoliosResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of portfolios of the person personId',
      operationId: 'getSpacesBySpaceIdPersonsByMemberIdPortfolios',
    },
  })
  .post('/spaces/:spaceId/persons/:memberId/portfolios', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdPersonsByMemberIdPortfoliosParams,
    body: SpacesModel.postSpacesBySpaceIdPersonsByMemberIdPortfoliosBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdPersonsByMemberIdPortfoliosResponse201 },
    detail: {
      tags: [],
      description: 'Create a portfolio for the person personId',
      operationId: 'postSpacesBySpaceIdPersonsByMemberIdPortfolios',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .patch('/spaces/:spaceId/portfolios/:portfolioId/persons/:memberId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdPortfoliosByPortfolioIdPersonsByMemberIdParams,
    body: SpacesModel.patchSpacesBySpaceIdPortfoliosByPortfolioIdPersonsByMemberIdBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Add/Modify/Delete a person in a portfolio (except manager)',
      operationId: 'patchSpacesBySpaceIdPortfoliosByPortfolioIdPersonsByMemberId',
    },
  })
  .get('/spaces/:spaceId/professional-vehicles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdProfessionalVehiclesParams,
    query: SpacesModel.getSpacesBySpaceIdProfessionalVehiclesQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdProfessionalVehiclesResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of professionalvehicles for the space {id}',
      operationId: 'getSpacesBySpaceIdProfessionalVehicles',
    },
  })
  .post('/spaces/:spaceId/professional-vehicles', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdProfessionalVehiclesParams,
    body: SpacesModel.postSpacesBySpaceIdProfessionalVehiclesBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdProfessionalVehiclesResponse201 },
    detail: {
      tags: [],
      description: 'Create a professional vehicle for the space',
      operationId: 'postSpacesBySpaceIdProfessionalVehicles',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/settings/nf203/logs', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdSettingsNf203LogsParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdSettingsNf203LogsResponse200 },
    detail: {
      tags: [],
      description: 'Returns state of activation of logs',
      operationId: 'getSpacesBySpaceIdSettingsNf203Logs',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .post('/spaces/:spaceId/settings/nf203/logs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdSettingsNf203LogsParams,
    body: SpacesModel.postSpacesBySpaceIdSettingsNf203LogsBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Enable/Disable logs',
      operationId: 'postSpacesBySpaceIdSettingsNf203Logs',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdStatusParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdStatusResponse200 },
    detail: {
      tags: [],
      description: 'Returns all status of the space',
      operationId: 'getSpacesBySpaceIdStatus',
    },
  })
  .post('/spaces/:spaceId/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdStatusParams,
    body: SpacesModel.postSpacesBySpaceIdStatusBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Replace or Add a status',
      operationId: 'postSpacesBySpaceIdStatus',
    },
  })
  .delete('/spaces/:spaceId/status/:code', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdStatusByCodeParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete a status of the space',
      operationId: 'deleteSpacesBySpaceIdStatusByCode',
    },
  })
  .get('/spaces/:spaceId/tax-contracts', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdTaxContractsParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdTaxContractsResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of tax contracts for the space {id}',
      operationId: 'getSpacesBySpaceIdTaxContracts',
    },
  })
  .post('/spaces/:spaceId/tax-contracts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdTaxContractsParams,
    body: SpacesModel.postSpacesBySpaceIdTaxContractsBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdTaxContractsResponse201 },
    detail: {
      tags: [],
      description: 'Create a tax contract for the space',
      operationId: 'postSpacesBySpaceIdTaxContracts',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/triggers', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdTriggersParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdTriggersResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of triggers for the space {id}',
      operationId: 'getSpacesBySpaceIdTriggers',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .post('/spaces/:spaceId/triggers/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdTriggersByNameParams,
    response: { 201: t.Void() },
    detail: {
      tags: [],
      description: 'Creates a trigger for the space id',
      operationId: 'postSpacesBySpaceIdTriggersByName',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .delete('/spaces/:spaceId/triggers/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdTriggersByNameParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes a trigger for the space id',
      operationId: 'deleteSpacesBySpaceIdTriggersByName',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .delete('/spaces/:spaceId/common-folders/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdCommonFoldersByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Delete a common folder',
      operationId: 'deleteSpacesBySpaceIdCommonFoldersById',
    },
  })
  .patch('/spaces/:spaceId/common-folders/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdCommonFoldersByIdParams,
    body: SpacesModel.patchSpacesBySpaceIdCommonFoldersByIdBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Modify a common folder',
      operationId: 'patchSpacesBySpaceIdCommonFoldersById',
    },
  })
  .get('/spaces/:spaceId/company-entities/:companyId/follow-ups', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdCompanyEntitiesByCompanyIdFollowUpsParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdCompanyEntitiesByCompanyIdFollowUpsResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder of the company entity',
      operationId: 'getSpacesBySpaceIdCompanyEntitiesByCompanyIdFollowUps',
    },
  })
  .get('/spaces/:spaceId/customers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdCustomersParams,
    query: SpacesModel.getSpacesBySpaceIdCustomersQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdCustomersResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder with Id and customer data',
      operationId: 'getSpacesBySpaceIdCustomers',
    },
  })
  .get('/spaces/:spaceId/customers/all', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdCustomersAllParams,
    query: SpacesModel.getSpacesBySpaceIdCustomersAllQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdCustomersAllResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder with Id and customer data (even archived)',
      operationId: 'getSpacesBySpaceIdCustomersAll',
    },
  })
  .get('/spaces/:spaceId/documents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdDocumentsParams,
    query: SpacesModel.getSpacesBySpaceIdDocumentsQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdDocumentsResponse200 },
    detail: {
      tags: [],
      description: 'Returns documents of the folder',
      operationId: 'getSpacesBySpaceIdDocuments',
    },
  })
  .patch('/spaces/:spaceId/documents/:documentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdDocumentsByDocumentIdParams,
    body: SpacesModel.patchSpacesBySpaceIdDocumentsByDocumentIdBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'modify a doc',
      operationId: 'patchSpacesBySpaceIdDocumentsByDocumentId',
    },
  })
  .get('/spaces/:spaceId/documents/:documentId/extend', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdDocumentsByDocumentIdExtendParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdDocumentsByDocumentIdExtendResponse200 },
    detail: {
      tags: [],
      description: 'read the data of a document',
      operationId: 'getSpacesBySpaceIdDocumentsByDocumentIdExtend',
    },
  })
  .post('/spaces/:spaceId/documents/:documentId/extend', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdDocumentsByDocumentIdExtendParams,
    body: SpacesModel.postSpacesBySpaceIdDocumentsByDocumentIdExtendBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdDocumentsByDocumentIdExtendResponse201 },
    detail: {
      tags: [],
      description: 'Add a data to a document',
      operationId: 'postSpacesBySpaceIdDocumentsByDocumentIdExtend',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/documents/:documentId/folders', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdDocumentsByDocumentIdFoldersParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdDocumentsByDocumentIdFoldersResponse200 },
    detail: {
      tags: [],
      description: 'Returns versions of the document',
      operationId: 'getSpacesBySpaceIdDocumentsByDocumentIdFolders',
    },
  })
  .post('/spaces/:spaceId/documents/:documentId/mailing', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdDocumentsByDocumentIdMailingParams,
    body: SpacesModel.postSpacesBySpaceIdDocumentsByDocumentIdMailingBody,
    response: { 200: SpacesModel.postSpacesBySpaceIdDocumentsByDocumentIdMailingResponse200 },
    detail: {
      tags: [],
      description: 'send by mail a document',
      operationId: 'postSpacesBySpaceIdDocumentsByDocumentIdMailing',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/documents/:documentId/mailingprice', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdDocumentsByDocumentIdMailingpriceParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdDocumentsByDocumentIdMailingpriceResponse200 },
    detail: {
      tags: [],
      description: 'returns the number of pages and the price of the pdf to send by mail',
      operationId: 'getSpacesBySpaceIdDocumentsByDocumentIdMailingprice',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/documents/:documentId/versions', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdDocumentsByDocumentIdVersionsParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdDocumentsByDocumentIdVersionsResponse200 },
    detail: {
      tags: [],
      description: 'Returns versions of the document',
      operationId: 'getSpacesBySpaceIdDocumentsByDocumentIdVersions',
    },
  })
  .post('/spaces/:spaceId/documents/:documentId/versions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdDocumentsByDocumentIdVersionsParams,
    body: SpacesModel.postSpacesBySpaceIdDocumentsByDocumentIdVersionsBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdDocumentsByDocumentIdVersionsResponse201 },
    detail: {
      tags: [],
      description: 'Add a version to a document and set it as current',
      operationId: 'postSpacesBySpaceIdDocumentsByDocumentIdVersions',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/documents/:documentId/versions/current', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdDocumentsByDocumentIdVersionsCurrentParams,
    response: {
      200: SpacesModel.getSpacesBySpaceIdDocumentsByDocumentIdVersionsCurrentResponse200,
    },
    detail: {
      tags: [],
      description: 'Returns current version of the document',
      operationId: 'getSpacesBySpaceIdDocumentsByDocumentIdVersionsCurrent',
    },
  })
  .get('/spaces/:spaceId/documents/:documentId/access', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdDocumentsByDocumentIdAccessParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdDocumentsByDocumentIdAccessResponse200 },
    detail: {
      tags: [],
      description: 'Returns accesses of one document',
      operationId: 'getSpacesBySpaceIdDocumentsByDocumentIdAccess',
    },
  })
  .get('/spaces/:spaceId/documents/:documentId/accounting', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdDocumentsByDocumentIdAccountingParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdDocumentsByDocumentIdAccountingResponse200 },
    detail: {
      tags: [],
      description: 'Returns the document with the accounting property',
      operationId: 'getSpacesBySpaceIdDocumentsByDocumentIdAccounting',
    },
  })
  .get('/spaces/:spaceId/documents/:documentId/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdDocumentsByDocumentIdDownloadParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdDocumentsByDocumentIdDownloadResponse200 },
    detail: {
      tags: [],
      description: 'Returns content of one document',
      operationId: 'getSpacesBySpaceIdDocumentsByDocumentIdDownload',
    },
  })
  .get('/spaces/:spaceId/employees', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdEmployeesParams,
    query: SpacesModel.getSpacesBySpaceIdEmployeesQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdEmployeesResponse200 },
    detail: {
      tags: [],
      description: 'Returns folders with Id and employee data',
      operationId: 'getSpacesBySpaceIdEmployees',
    },
  })
  .get('/spaces/:spaceId/employees/all', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdEmployeesAllParams,
    query: SpacesModel.getSpacesBySpaceIdEmployeesAllQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdEmployeesAllResponse200 },
    detail: {
      tags: [],
      description: 'Returns folders with Id and employee data (even archived)',
      operationId: 'getSpacesBySpaceIdEmployeesAll',
    },
  })
  .get('/spaces/:spaceId/employers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdEmployersParams,
    query: SpacesModel.getSpacesBySpaceIdEmployersQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdEmployersResponse200 },
    detail: {
      tags: [],
      description: 'Returns folders with Id and employer data',
      operationId: 'getSpacesBySpaceIdEmployers',
    },
  })
  .get('/spaces/:spaceId/employers/all', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdEmployersAllParams,
    query: SpacesModel.getSpacesBySpaceIdEmployersAllQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdEmployersAllResponse200 },
    detail: {
      tags: [],
      description: 'Returns folders with Id and employer data (even archived)',
      operationId: 'getSpacesBySpaceIdEmployersAll',
    },
  })
  .get('/spaces/:spaceId/extend', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdExtendParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdExtendResponse200 },
    detail: {
      tags: [],
      description: 'read the data of a space',
      operationId: 'getSpacesBySpaceIdExtend',
    },
  })
  .post('/spaces/:spaceId/extend', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdExtendParams,
    body: SpacesModel.postSpacesBySpaceIdExtendBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdExtendResponse201 },
    detail: {
      tags: [],
      description: 'Add a data to a space',
      operationId: 'postSpacesBySpaceIdExtend',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/folders', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersResponse200 },
    detail: {
      tags: [],
      description: 'Returns folders of the space',
      operationId: 'getSpacesBySpaceIdFolders',
    },
  })
  .get('/spaces/:spaceId/folders/all', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersAllParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersAllQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersAllResponse200 },
    detail: {
      tags: [],
      description: 'Returns folders of the space (even archived)',
      operationId: 'getSpacesBySpaceIdFoldersAll',
    },
  })
  .delete('/spaces/:spaceId/folders/:folderId/bank-statements/:documentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdBankStatementsByDocumentIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete a bank statement',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdBankStatementsByDocumentId',
    },
  })
  .patch(
    '/spaces/:spaceId/folders/:folderId/bank-statements/:documentId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdBankStatementsByDocumentIdParams,
      body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdBankStatementsByDocumentIdBody,
      response: { 204: t.Void() },
      detail: {
        tags: [],
        description: 'modify a bank statement',
        operationId: 'patchSpacesBySpaceIdFoldersByFolderIdBankStatementsByDocumentId',
      },
    },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/contractual-documents/:documentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdContractualDocumentsByDocumentIdParams,
      response: { 204: t.Void() },
      detail: {
        tags: [],
        description: 'delete a contractual document',
        operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdContractualDocumentsByDocumentId',
      },
    },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/contractual-documents/:documentId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdContractualDocumentsByDocumentIdParams,
      body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdContractualDocumentsByDocumentIdBody,
      response: { 204: t.Void() },
      detail: {
        tags: [],
        description: 'modify a contractual document',
        operationId: 'patchSpacesBySpaceIdFoldersByFolderIdContractualDocumentsByDocumentId',
      },
    },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/corporate-tax-declarations/:documentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdCorporateTaxDeclarationsByDocumentIdParams,
      response: { 204: t.Void() },
      detail: {
        tags: [],
        description: 'delete a corporate tax declaration',
        operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdCorporateTaxDeclarationsByDocumentId',
      },
    },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/corporate-tax-declarations/:documentId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdCorporateTaxDeclarationsByDocumentIdParams,
      body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdCorporateTaxDeclarationsByDocumentIdBody,
      response: { 204: t.Void() },
      detail: {
        tags: [],
        description: 'modify a coporate tax declaration',
        operationId: 'patchSpacesBySpaceIdFoldersByFolderIdCorporateTaxDeclarationsByDocumentId',
      },
    },
  )
  .delete('/spaces/:spaceId/folders/:folderId/expense-proofs/:documentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdExpenseProofsByDocumentIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete an expense proof',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdExpenseProofsByDocumentId',
    },
  })
  .patch(
    '/spaces/:spaceId/folders/:folderId/expense-proofs/:documentId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdExpenseProofsByDocumentIdParams,
      body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdExpenseProofsByDocumentIdBody,
      response: { 204: t.Void() },
      detail: {
        tags: [],
        description: 'modify an expense report',
        operationId: 'patchSpacesBySpaceIdFoldersByFolderIdExpenseProofsByDocumentId',
      },
    },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/expense-reports/:expenseReportId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdExpenseReportsByExpenseReportIdParams,
      response: { 204: t.Void() },
      detail: {
        tags: [],
        description: 'delete an expense report',
        operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdExpenseReportsByExpenseReportId',
      },
    },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/expense-reports/:expenseReportId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdExpenseReportsByExpenseReportIdParams,
      body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdExpenseReportsByExpenseReportIdBody,
      response: { 204: t.Void() },
      detail: {
        tags: [],
        description: 'modify an expense report',
        operationId: 'patchSpacesBySpaceIdFoldersByFolderIdExpenseReportsByExpenseReportId',
      },
    },
  )
  .delete('/spaces/:spaceId/folders/:folderId/invoices/:documentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdInvoicesByDocumentIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete an invoice document',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdInvoicesByDocumentId',
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/invoices/:documentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdInvoicesByDocumentIdParams,
    body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdInvoicesByDocumentIdBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'modify a invoice',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdInvoicesByDocumentId',
    },
  })
  .get(
    '/spaces/:spaceId/folders/:folderId/nominative-social-declarations/:documentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        SpacesModel.getSpacesBySpaceIdFoldersByFolderIdNominativeSocialDeclarationsByDocumentIdParams,
      response: {
        200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdNominativeSocialDeclarationsByDocumentIdResponse200,
      },
      detail: {
        tags: [],
        description: 'get a nominative social declaration',
        operationId: 'getSpacesBySpaceIdFoldersByFolderIdNominativeSocialDeclarationsByDocumentId',
      },
    },
  )
  .delete('/spaces/:spaceId/folders/:folderId/other-taxes/:documentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdOtherTaxesByDocumentIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete a tax declaration',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdOtherTaxesByDocumentId',
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/other-taxes/:documentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdOtherTaxesByDocumentIdParams,
    body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdOtherTaxesByDocumentIdBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'modify an other tax declaration',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdOtherTaxesByDocumentId',
    },
  })
  .delete('/spaces/:spaceId/folders/:folderId/payrolls/:documentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete a payroll',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentId',
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/payrolls/:documentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdParams,
    body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'modify a payroll',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentId',
    },
  })
  .post('/spaces/:spaceId/folders/:folderId/payrolls/:documentId/refresh', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdRefreshParams,
    response: {
      201: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdRefreshResponse201,
      204: t.Void(),
    },
    detail: {
      tags: [],
      description: 'recalculate a payroll',
      operationId: 'postSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdRefresh',
    },
  })
  .delete('/spaces/:spaceId/folders/:folderId/payslips/:documentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdPayslipsByDocumentIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete a payslip',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdPayslipsByDocumentId',
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/payslips/:documentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdPayslipsByDocumentIdParams,
    body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdPayslipsByDocumentIdBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'modify a payslip',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdPayslipsByDocumentId',
    },
  })
  .delete('/spaces/:spaceId/folders/:folderId/social-contracts/:documentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdSocialContractsByDocumentIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete a social contract',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdSocialContractsByDocumentId',
    },
  })
  .patch(
    '/spaces/:spaceId/folders/:folderId/social-contracts/:documentId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdSocialContractsByDocumentIdParams,
      body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdSocialContractsByDocumentIdBody,
      response: { 204: t.Void() },
      detail: {
        tags: [],
        description: 'modify a social contract',
        operationId: 'patchSpacesBySpaceIdFoldersByFolderIdSocialContractsByDocumentId',
      },
    },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/social-declarations/:documentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsByDocumentIdParams,
      response: { 204: t.Void() },
      detail: {
        tags: [],
        description: 'delete a social declaration',
        operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsByDocumentId',
      },
    },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/social-declarations/:documentId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsByDocumentIdParams,
      body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsByDocumentIdBody,
      response: { 204: t.Void() },
      detail: {
        tags: [],
        description: 'modify a social declaration',
        operationId: 'patchSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsByDocumentId',
      },
    },
  )
  .delete('/spaces/:spaceId/folders/:folderId/vat-declarations/:documentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdVatDeclarationsByDocumentIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete a VAT declaration',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdVatDeclarationsByDocumentId',
    },
  })
  .patch(
    '/spaces/:spaceId/folders/:folderId/vat-declarations/:documentId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdVatDeclarationsByDocumentIdParams,
      body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdVatDeclarationsByDocumentIdBody,
      response: { 204: t.Void() },
      detail: {
        tags: [],
        description: 'modify a vat declaration',
        operationId: 'patchSpacesBySpaceIdFoldersByFolderIdVatDeclarationsByDocumentId',
      },
    },
  )
  .get('/spaces/:spaceId/folders/:folderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder with Id',
      operationId: 'getSpacesBySpaceIdFoldersByFolderId',
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdParams,
    body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate)',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderId',
    },
  })
  .delete('/spaces/:spaceId/folders/:folderId/accounting-year', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdAccountingYearParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete an AccountingYear',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdAccountingYear',
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/accounting-year', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdAccountingYearParams,
    body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdAccountingYearBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and AccountingYear data',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdAccountingYear',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/accountings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdAccountingsParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdAccountingsQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdAccountingsResponse200 },
    detail: {
      tags: [],
      description:
        'Returns accountings documents of the folder (results and taxation or accountingyear)',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdAccountings',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/accountings-journal', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdAccountingsJournalParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdAccountingsJournalQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdAccountingsJournalResponse200 },
    detail: {
      tags: [],
      description: 'journal of accountings document delivered to a customer',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdAccountingsJournal',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/bank', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdBankParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdBankResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder with Id and bank data',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdBank',
    },
  })
  .delete('/spaces/:spaceId/folders/:folderId/bank', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdBankParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Bank data',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdBank',
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/bank', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdBankParams,
    body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdBankBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Bank data',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdBank',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/bank-statements', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdBankStatementsParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdBankStatementsQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdBankStatementsResponse200 },
    detail: {
      tags: [],
      description: 'Returns bank statements of the folder bank',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdBankStatements',
    },
  })
  .post('/spaces/:spaceId/folders/:folderId/bank-statements', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdBankStatementsParams,
    body: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdBankStatementsBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdBankStatementsResponse201 },
    detail: {
      tags: [],
      description: 'Add a bank statement in a folder bank',
      operationId: 'postSpacesBySpaceIdFoldersByFolderIdBankStatements',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/collective-decision', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdCollectiveDecisionParams,
    body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdCollectiveDecisionBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Collective Decision data',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdCollectiveDecision',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/common-folders', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdCommonFoldersParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdCommonFoldersQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdCommonFoldersResponse200 },
    detail: {
      tags: [],
      description: 'Returns common folders of a folder',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdCommonFolders',
    },
  })
  .post('/spaces/:spaceId/folders/:folderId/common-folders', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdCommonFoldersParams,
    body: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdCommonFoldersBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdCommonFoldersResponse201 },
    detail: {
      tags: [],
      description: 'Add a common folder in another folder',
      operationId: 'postSpacesBySpaceIdFoldersByFolderIdCommonFolders',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/common-folders/all', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdCommonFoldersAllParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdCommonFoldersAllQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdCommonFoldersAllResponse200 },
    detail: {
      tags: [],
      description: 'Returns common folders (even archived) of a folder',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdCommonFoldersAll',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/contracting-partner', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdContractingPartnerParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdContractingPartnerResponse200 },
    detail: {
      tags: [],
      description: 'Returns all contracting partners of a contract',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdContractingPartner',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/contracting-partner/space', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdContractingPartnerSpaceParams,
    response: {
      200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdContractingPartnerSpaceResponse200,
    },
    detail: {
      tags: [],
      description: 'Returns collector space of a contract',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdContractingPartnerSpace',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/contractual-documents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdContractualDocumentsParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdContractualDocumentsQuery,
    response: {
      200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdContractualDocumentsResponse200,
    },
    detail: {
      tags: [],
      description: 'Returns documents of the folder',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdContractualDocuments',
    },
  })
  .post('/spaces/:spaceId/folders/:folderId/contractual-documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdContractualDocumentsParams,
    body: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdContractualDocumentsBody,
    response: {
      201: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdContractualDocumentsResponse201,
    },
    detail: {
      tags: [],
      description: 'Add a document in a folder',
      operationId: 'postSpacesBySpaceIdFoldersByFolderIdContractualDocuments',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/contractual-relationship', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdContractualRelationshipParams,
    response: {
      200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdContractualRelationshipResponse200,
    },
    detail: {
      tags: [],
      description: 'Returns folder with Id and contractual-relationship data',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdContractualRelationship',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/coporate-tax-declarations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdCoporateTaxDeclarationsParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdCoporateTaxDeclarationsQuery,
    response: {
      200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdCoporateTaxDeclarationsResponse200,
    },
    detail: {
      tags: [],
      description: 'Returns corporate tax declarations',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdCoporateTaxDeclarations',
    },
  })
  .post('/spaces/:spaceId/folders/:folderId/coporate-tax-declarations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdCoporateTaxDeclarationsParams,
    body: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdCoporateTaxDeclarationsBody,
    response: {
      201: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdCoporateTaxDeclarationsResponse201,
    },
    detail: {
      tags: [],
      description: 'Add a corporate tax declaration',
      operationId: 'postSpacesBySpaceIdFoldersByFolderIdCoporateTaxDeclarations',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/customer', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdCustomerParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdCustomerResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder with Id and customer data',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdCustomer',
    },
  })
  .delete('/spaces/:spaceId/folders/:folderId/customer', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdCustomerParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete a customer',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdCustomer',
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/customer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdCustomerParams,
    body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdCustomerBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Customer data',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdCustomer',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/deliveries-journal', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdDeliveriesJournalParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdDeliveriesJournalQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdDeliveriesJournalResponse200 },
    detail: {
      tags: [],
      description: 'journal of documents delivered to a customer',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdDeliveriesJournal',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/documents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdDocumentsParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdDocumentsQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdDocumentsResponse200 },
    detail: {
      tags: [],
      description: 'Returns documents of the folder',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdDocuments',
    },
  })
  .post('/spaces/:spaceId/folders/:folderId/documents', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdDocumentsParams,
    body: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdDocumentsBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdDocumentsResponse201 },
    detail: {
      tags: [],
      description: 'Add a document in a folder',
      operationId: 'postSpacesBySpaceIdFoldersByFolderIdDocuments',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/documents/:documentId/detach', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdDocumentsByDocumentIdDetachParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Detach a doc of a folder',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdDocumentsByDocumentIdDetach',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/employee', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdEmployeeParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdEmployeeResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder with Id and employee data',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdEmployee',
    },
  })
  .delete('/spaces/:spaceId/folders/:folderId/employee', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdEmployeeParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Employee data',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdEmployee',
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/employee', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdEmployeeParams,
    body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdEmployeeBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Employee data',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdEmployee',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/expense-proofs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdExpenseProofsParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdExpenseProofsQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdExpenseProofsResponse200 },
    detail: {
      tags: [],
      description: 'Returns expense proofs of the folder (social, followup or exchange)',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdExpenseProofs',
    },
  })
  .post('/spaces/:spaceId/folders/:folderId/expense-proofs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdExpenseProofsParams,
    body: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdExpenseProofsBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdExpenseProofsResponse201 },
    detail: {
      tags: [],
      description: 'Add a expense proof in a folder followup or exchange',
      operationId: 'postSpacesBySpaceIdFoldersByFolderIdExpenseProofs',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/expense-reports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdExpenseReportsParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdExpenseReportsQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdExpenseReportsResponse200 },
    detail: {
      tags: [],
      description: 'Returns expense reports of the folder (social or followup)',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdExpenseReports',
    },
  })
  .post('/spaces/:spaceId/folders/:folderId/expense-reports', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdExpenseReportsParams,
    body: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdExpenseReportsBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdExpenseReportsResponse201 },
    detail: {
      tags: [],
      description: 'Add a expense report in a folder followup',
      operationId: 'postSpacesBySpaceIdFoldersByFolderIdExpenseReports',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get(
    '/spaces/:spaceId/folders/:folderId/expense-reports/:expenseReportId/expense-proofs',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        SpacesModel.getSpacesBySpaceIdFoldersByFolderIdExpenseReportsByExpenseReportIdExpenseProofsParams,
      query:
        SpacesModel.getSpacesBySpaceIdFoldersByFolderIdExpenseReportsByExpenseReportIdExpenseProofsQuery,
      response: {
        200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdExpenseReportsByExpenseReportIdExpenseProofsResponse200,
      },
      detail: {
        tags: [],
        description: 'Returns expense proofs linked to the expenseReportId',
        operationId:
          'getSpacesBySpaceIdFoldersByFolderIdExpenseReportsByExpenseReportIdExpenseProofs',
      },
    },
  )
  .get('/spaces/:spaceId/folders/:folderId/insurance', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdInsuranceParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdInsuranceResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder with Id and insurance data',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdInsurance',
    },
  })
  .delete('/spaces/:spaceId/folders/:folderId/insurance', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdInsuranceParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Insurance data',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdInsurance',
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/insurance', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdInsuranceParams,
    body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdInsuranceBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Insurance data',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdInsurance',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/invoices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdInvoicesParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdInvoicesQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdInvoicesResponse200 },
    detail: {
      tags: [],
      description:
        'Returns invoices of the folder (customer, provider, accountingyear or root folders customers or providers)',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdInvoices',
    },
  })
  .post('/spaces/:spaceId/folders/:folderId/invoices', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdInvoicesParams,
    body: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdInvoicesBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdInvoicesResponse201 },
    detail: {
      tags: [],
      description: 'Add a invoice in a folder of a customer or a provider',
      operationId: 'postSpacesBySpaceIdFoldersByFolderIdInvoices',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/legal-entity', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdLegalEntityParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdLegalEntityResponse200 },
    detail: {
      tags: [],
      description: 'Returns legal entity of a follow up folder',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdLegalEntity',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/loan', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdLoanParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdLoanResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder with Id and loan data',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdLoan',
    },
  })
  .delete('/spaces/:spaceId/folders/:folderId/loan', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdLoanParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Loan data',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdLoan',
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/loan', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdLoanParams,
    body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdLoanBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Loan data',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdLoan',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdMessagesParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdMessagesQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdMessagesResponse200 },
    detail: {
      tags: [],
      description: 'Returns messages of the folder',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdMessages',
    },
  })
  .post('/spaces/:spaceId/folders/:folderId/messages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdMessagesParams,
    body: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdMessagesBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Write a message in the journal of a folder',
      operationId: 'postSpacesBySpaceIdFoldersByFolderIdMessages',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/messages/:messageId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdMessagesByMessageIdParams,
    response: {
      200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdMessagesByMessageIdResponse200,
    },
    detail: {
      tags: [],
      description: 'Returns message with Id',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdMessagesByMessageId',
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/messages/:messageId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdMessagesByMessageIdParams,
    body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdMessagesByMessageIdBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Modify a Message',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdMessagesByMessageId',
    },
  })
  .get(
    '/spaces/:spaceId/folders/:folderId/nominative-social-declarations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdNominativeSocialDeclarationsParams,
      query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdNominativeSocialDeclarationsQuery,
      response: {
        200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdNominativeSocialDeclarationsResponse200,
      },
      detail: {
        tags: [],
        description: 'Returns nominative social declarations of the folder social',
        operationId: 'getSpacesBySpaceIdFoldersByFolderIdNominativeSocialDeclarations',
      },
    },
  )
  .get('/spaces/:spaceId/folders/:folderId/other-taxes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdOtherTaxesParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdOtherTaxesQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdOtherTaxesResponse200 },
    detail: {
      tags: [],
      description: 'Returns other taxes declarations',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdOtherTaxes',
    },
  })
  .post('/spaces/:spaceId/folders/:folderId/other-taxes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdOtherTaxesParams,
    body: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdOtherTaxesBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdOtherTaxesResponse201 },
    detail: {
      tags: [],
      description: 'Add a tax declaration',
      operationId: 'postSpacesBySpaceIdFoldersByFolderIdOtherTaxes',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/passwords', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdPasswordsParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdPasswordsResponse200 },
    detail: {
      tags: [],
      description: 'Returns identifiers/passwords of the folder',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdPasswords',
    },
  })
  .post('/spaces/:spaceId/folders/:folderId/passwords', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdPasswordsParams,
    body: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdPasswordsBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Write a identifier/password in aa folder',
      operationId: 'postSpacesBySpaceIdFoldersByFolderIdPasswords',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/passwords/:passwordId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdPasswordsByPasswordIdParams,
    response: {
      200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdPasswordsByPasswordIdResponse200,
    },
    detail: {
      tags: [],
      description: 'Returns password with Id',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdPasswordsByPasswordId',
    },
  })
  .delete('/spaces/:spaceId/folders/:folderId/passwords/:passwordId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdPasswordsByPasswordIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete a password',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdPasswordsByPasswordId',
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/passwords/:passwordId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdPasswordsByPasswordIdParams,
    body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdPasswordsByPasswordIdBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Modify a Password',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdPasswordsByPasswordId',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/payrolls', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdPayrollsParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdPayrollsQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdPayrollsResponse200 },
    detail: {
      tags: [],
      description: 'Returns payrolls of the folder social',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdPayrolls',
    },
  })
  .post('/spaces/:spaceId/folders/:folderId/payrolls', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdPayrollsParams,
    body: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdPayrollsBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdPayrollsResponse201 },
    detail: {
      tags: [],
      description: 'Add a payroll in a folder social',
      operationId: 'postSpacesBySpaceIdFoldersByFolderIdPayrolls',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .post(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId/nominative-social-declaration',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        SpacesModel.postSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdNominativeSocialDeclarationParams,
      body: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdNominativeSocialDeclarationBody,
      response: {
        201: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdNominativeSocialDeclarationResponse201,
      },
      detail: {
        tags: [],
        description: 'Add a nominative social declaration in a folder social',
        operationId:
          'postSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdNominativeSocialDeclaration',
        security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
      },
    },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId/nominative-social-declaration',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdNominativeSocialDeclarationParams,
      response: { 204: t.Void() },
      detail: {
        tags: [],
        description: 'delete a nominative social declaration in a folder social',
        operationId:
          'deleteSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdNominativeSocialDeclaration',
        security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
      },
    },
  )
  .get('/spaces/:spaceId/folders/:folderId/payslips', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdPayslipsParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdPayslipsQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdPayslipsResponse200 },
    detail: {
      tags: [],
      description: 'Returns payslips of the folder employee',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdPayslips',
    },
  })
  .post('/spaces/:spaceId/folders/:folderId/payslips', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdPayslipsParams,
    body: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdPayslipsBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdPayslipsResponse201 },
    detail: {
      tags: [],
      description: 'Add a payslip in a folder employee',
      operationId: 'postSpacesBySpaceIdFoldersByFolderIdPayslips',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .delete('/spaces/:spaceId/folders/:folderId/portfolio/:portfolioId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdPortfolioByPortfolioIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete a secondary portfolio of a customer contract',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdPortfolioByPortfolioId',
    },
  })
  .delete('/spaces/:spaceId/folders/:folderId/professional-vehicle', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdProfessionalVehicleParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete a Professional Vehicle',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdProfessionalVehicle',
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/professional-vehicle', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdProfessionalVehicleParams,
    body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdProfessionalVehicleBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Professional Vehicle data',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdProfessionalVehicle',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/provider', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdProviderParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdProviderResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder with Id and provider data',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdProvider',
    },
  })
  .delete('/spaces/:spaceId/folders/:folderId/provider', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdProviderParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete a provider',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdProvider',
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/provider', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdProviderParams,
    body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdProviderBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Provider data',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdProvider',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/required-documents', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdRequiredDocumentsParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdRequiredDocumentsResponse200 },
    detail: {
      tags: [],
      description: 'list of the required documents for a person',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdRequiredDocuments',
    },
  })
  .post(
    '/spaces/:spaceId/folders/:folderId/required-documents/:requireddocumentid',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        SpacesModel.postSpacesBySpaceIdFoldersByFolderIdRequiredDocumentsByRequireddocumentidParams,
      body: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdRequiredDocumentsByRequireddocumentidBody,
      response: {
        201: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdRequiredDocumentsByRequireddocumentidResponse201,
      },
      detail: {
        tags: [],
        description: 'Add a required document to a line',
        operationId: 'postSpacesBySpaceIdFoldersByFolderIdRequiredDocumentsByRequireddocumentid',
        security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
      },
    },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/required-documents/:requireddocumentid',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdRequiredDocumentsByRequireddocumentidParams,
      body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdRequiredDocumentsByRequireddocumentidBody,
      response: { 204: t.Void() },
      detail: {
        tags: [],
        description: 'Modify the status of a requireddocument',
        operationId: 'patchSpacesBySpaceIdFoldersByFolderIdRequiredDocumentsByRequireddocumentid',
      },
    },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/required-documents/:requireddocumentid/documents/:documentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdRequiredDocumentsByRequireddocumentidDocumentsByDocumentIdParams,
      response: { 204: t.Void() },
      detail: {
        tags: [],
        description: 'delete a document from a required document',
        operationId:
          'deleteSpacesBySpaceIdFoldersByFolderIdRequiredDocumentsByRequireddocumentidDocumentsByDocumentId',
        security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
      },
    },
  )
  .get('/spaces/:spaceId/folders/:folderId/sections', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdSectionsParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdSectionsResponse200 },
    detail: {
      tags: [],
      description: 'Returns sections of the folder',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdSections',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/social-contracts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdSocialContractsParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdSocialContractsQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdSocialContractsResponse200 },
    detail: {
      tags: [],
      description: 'Returns social contracts of the folder employee',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdSocialContracts',
    },
  })
  .post('/spaces/:spaceId/folders/:folderId/social-contracts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdSocialContractsParams,
    body: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdSocialContractsBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdSocialContractsResponse201 },
    detail: {
      tags: [],
      description: 'Add a social contract in a folder employee',
      operationId: 'postSpacesBySpaceIdFoldersByFolderIdSocialContracts',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/social-declarations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsResponse200 },
    detail: {
      tags: [],
      description: 'Returns social declarations',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdSocialDeclarations',
    },
  })
  .post('/spaces/:spaceId/folders/:folderId/social-declarations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsParams,
    body: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsBody,
    response: {
      201: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsResponse201,
    },
    detail: {
      tags: [],
      description: 'Add a social declaration',
      operationId: 'postSpacesBySpaceIdFoldersByFolderIdSocialDeclarations',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/social-regimes', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdSocialRegimesParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdSocialRegimesResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder with Id and social regime data',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdSocialRegimes',
    },
  })
  .delete('/spaces/:spaceId/folders/:folderId/social-regimes', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdSocialRegimesParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete a social regime',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdSocialRegimes',
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/social-regimes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdSocialRegimesParams,
    body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdSocialRegimesBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Social Regime data',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdSocialRegimes',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/sum-invoices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdSumInvoicesParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdSumInvoicesQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdSumInvoicesResponse200 },
    detail: {
      tags: [],
      description:
        'Returns sum of invoices of the folder (customer, provider, accountingyear or root folders customers or providers)',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdSumInvoices',
    },
  })
  .delete('/spaces/:spaceId/folders/:folderId/tax-contract', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdTaxContractParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and tax contract data',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdTaxContract',
    },
  })
  .patch('/spaces/:spaceId/folders/:folderId/tax-contract', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdTaxContractParams,
    body: SpacesModel.patchSpacesBySpaceIdFoldersByFolderIdTaxContractBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Tax Contract data',
      operationId: 'patchSpacesBySpaceIdFoldersByFolderIdTaxContract',
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/vat-declarations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdVatDeclarationsParams,
    query: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdVatDeclarationsQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdVatDeclarationsResponse200 },
    detail: {
      tags: [],
      description: 'Returns vat declarations',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdVatDeclarations',
    },
  })
  .post('/spaces/:spaceId/folders/:folderId/vat-declarations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdVatDeclarationsParams,
    body: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdVatDeclarationsBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdVatDeclarationsResponse201 },
    detail: {
      tags: [],
      description: 'Add a vat declaration',
      operationId: 'postSpacesBySpaceIdFoldersByFolderIdVatDeclarations',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/folders/:folderId/:documentClass', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdByDocumentClassParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdFoldersByFolderIdByDocumentClassResponse200 },
    detail: {
      tags: [],
      description: 'Returns document of documentClass (without specific data) of the folder',
      operationId: 'getSpacesBySpaceIdFoldersByFolderIdByDocumentClass',
    },
  })
  .post('/spaces/:spaceId/folders/:folderId/:documentClass', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdByDocumentClassParams,
    body: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdByDocumentClassBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdFoldersByFolderIdByDocumentClassResponse201 },
    detail: {
      tags: [],
      description: 'Add a document in a folder',
      operationId: 'postSpacesBySpaceIdFoldersByFolderIdByDocumentClass',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .delete('/spaces/:spaceId/folders/:folderId/:documentClass', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdFoldersByFolderIdByDocumentClassParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete a class document',
      operationId: 'deleteSpacesBySpaceIdFoldersByFolderIdByDocumentClass',
    },
  })
  .get('/spaces/:spaceId/legal-entities/:id/banks', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdBanksParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdBanksResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of bank folders for a legal-entity',
      operationId: 'getSpacesBySpaceIdLegalEntitiesByIdBanks',
    },
  })
  .post('/spaces/:spaceId/legal-entities/:id/banks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdLegalEntitiesByIdBanksParams,
    body: SpacesModel.postSpacesBySpaceIdLegalEntitiesByIdBanksBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdLegalEntitiesByIdBanksResponse201 },
    detail: {
      tags: [],
      description: 'Add a folder for a bank',
      operationId: 'postSpacesBySpaceIdLegalEntitiesByIdBanks',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/legal-entities/:id/banks/all', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdBanksAllParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdBanksAllResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder of the banks even archived',
      operationId: 'getSpacesBySpaceIdLegalEntitiesByIdBanksAll',
    },
  })
  .get('/spaces/:spaceId/legal-entities/:id/contracts', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdContractsParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdContractsResponse200 },
    detail: {
      tags: [],
      description: 'Returns all contract folders of the legal entity',
      operationId: 'getSpacesBySpaceIdLegalEntitiesByIdContracts',
    },
  })
  .get('/spaces/:spaceId/legal-entities/:id/contractual-relationships', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdContractualRelationshipsParams,
    response: {
      200: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdContractualRelationshipsResponse200,
    },
    detail: {
      tags: [],
      description: 'Returns folder of the others contract with legal entity',
      operationId: 'getSpacesBySpaceIdLegalEntitiesByIdContractualRelationships',
    },
  })
  .get('/spaces/:spaceId/legal-entities/:id/contractual-relationships/all', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdContractualRelationshipsAllParams,
    response: {
      200: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdContractualRelationshipsAllResponse200,
    },
    detail: {
      tags: [],
      description: 'Returns folder of the others contract with legal entity (even archived)',
      operationId: 'getSpacesBySpaceIdLegalEntitiesByIdContractualRelationshipsAll',
    },
  })
  .get('/spaces/:spaceId/legal-entities/:id/customers', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdCustomersParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdCustomersResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder of the customer',
      operationId: 'getSpacesBySpaceIdLegalEntitiesByIdCustomers',
    },
  })
  .post('/spaces/:spaceId/legal-entities/:id/customers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdLegalEntitiesByIdCustomersParams,
    body: SpacesModel.postSpacesBySpaceIdLegalEntitiesByIdCustomersBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdLegalEntitiesByIdCustomersResponse201 },
    detail: {
      tags: [],
      description: 'Add a folder for a customer',
      operationId: 'postSpacesBySpaceIdLegalEntitiesByIdCustomers',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/legal-entities/:id/customers/all', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdCustomersAllParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdCustomersAllResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder of the customers (even archived)',
      operationId: 'getSpacesBySpaceIdLegalEntitiesByIdCustomersAll',
    },
  })
  .get('/spaces/:spaceId/legal-entities/:id/insurances', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdInsurancesParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdInsurancesResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of insurance folders for a legal-entity',
      operationId: 'getSpacesBySpaceIdLegalEntitiesByIdInsurances',
    },
  })
  .post('/spaces/:spaceId/legal-entities/:id/insurances', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdLegalEntitiesByIdInsurancesParams,
    body: SpacesModel.postSpacesBySpaceIdLegalEntitiesByIdInsurancesBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdLegalEntitiesByIdInsurancesResponse201 },
    detail: {
      tags: [],
      description: 'Add a folder for a insurance',
      operationId: 'postSpacesBySpaceIdLegalEntitiesByIdInsurances',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/legal-entities/:id/insurances/all', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdInsurancesAllParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdInsurancesAllResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder of the insurances even archived',
      operationId: 'getSpacesBySpaceIdLegalEntitiesByIdInsurancesAll',
    },
  })
  .get('/spaces/:spaceId/legal-entities/:id/loans', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdLoansParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdLoansResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder of the loan',
      operationId: 'getSpacesBySpaceIdLegalEntitiesByIdLoans',
    },
  })
  .post('/spaces/:spaceId/legal-entities/:id/loans', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdLegalEntitiesByIdLoansParams,
    body: SpacesModel.postSpacesBySpaceIdLegalEntitiesByIdLoansBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdLegalEntitiesByIdLoansResponse201 },
    detail: {
      tags: [],
      description: 'Add a folder for a loan',
      operationId: 'postSpacesBySpaceIdLegalEntitiesByIdLoans',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/legal-entities/:id/loans/all', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdLoansAllParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdLoansAllResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder of the loans even archived',
      operationId: 'getSpacesBySpaceIdLegalEntitiesByIdLoansAll',
    },
  })
  .get('/spaces/:spaceId/legal-entities/:id/providers', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdProvidersParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdProvidersResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of providers folders for a legal-entity',
      operationId: 'getSpacesBySpaceIdLegalEntitiesByIdProviders',
    },
  })
  .post('/spaces/:spaceId/legal-entities/:id/providers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdLegalEntitiesByIdProvidersParams,
    body: SpacesModel.postSpacesBySpaceIdLegalEntitiesByIdProvidersBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdLegalEntitiesByIdProvidersResponse201 },
    detail: {
      tags: [],
      description: 'Add a folder for a provider',
      operationId: 'postSpacesBySpaceIdLegalEntitiesByIdProviders',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/legal-entities/:id/providers/all', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdProvidersAllParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdProvidersAllResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder of the providers even archived',
      operationId: 'getSpacesBySpaceIdLegalEntitiesByIdProvidersAll',
    },
  })
  .get('/spaces/:spaceId/legal-entities/:id/social-regimes', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdSocialRegimesParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdSocialRegimesResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of social regimes folders for a legal-entity',
      operationId: 'getSpacesBySpaceIdLegalEntitiesByIdSocialRegimes',
    },
  })
  .post('/spaces/:spaceId/legal-entities/:id/social-regimes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdLegalEntitiesByIdSocialRegimesParams,
    body: SpacesModel.postSpacesBySpaceIdLegalEntitiesByIdSocialRegimesBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdLegalEntitiesByIdSocialRegimesResponse201 },
    detail: {
      tags: [],
      description: 'Add a folder for a social regime',
      operationId: 'postSpacesBySpaceIdLegalEntitiesByIdSocialRegimes',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/legal-entities/:id/social-regimes/all', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdSocialRegimesAllParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdLegalEntitiesByIdSocialRegimesAllResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder of the social regimes even archived',
      operationId: 'getSpacesBySpaceIdLegalEntitiesByIdSocialRegimesAll',
    },
  })
  .get('/spaces/:spaceId/loans', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdLoansParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdLoansResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of all loan folders of the space',
      operationId: 'getSpacesBySpaceIdLoans',
    },
  })
  .get('/spaces/:spaceId/loans/all', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdLoansAllParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdLoansAllResponse200 },
    detail: {
      tags: [],
      description: 'Returns list of all loan folders even archived of the space',
      operationId: 'getSpacesBySpaceIdLoansAll',
    },
  })
  .post('/spaces/:spaceId/persons/:memberId/call-for-document', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdPersonsByMemberIdCallForDocumentParams,
    body: 'CallForDocument',
    response: { 201: SpacesModel.postSpacesBySpaceIdPersonsByMemberIdCallForDocumentResponse201 },
    detail: {
      tags: [],
      description: 'invite a person to collect documents',
      operationId: 'postSpacesBySpaceIdPersonsByMemberIdCallForDocument',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .patch('/spaces/:spaceId/persons/:memberId/call-for-document', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdPersonsByMemberIdCallForDocumentParams,
    body: 'ModifyCollect',
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'modify the invitation of a person to collect documents',
      operationId: 'patchSpacesBySpaceIdPersonsByMemberIdCallForDocument',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/persons/:memberId/employees', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdEmployeesParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdEmployeesResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder of the employee',
      operationId: 'getSpacesBySpaceIdPersonsByMemberIdEmployees',
    },
  })
  .post('/spaces/:spaceId/persons/:memberId/employees', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdPersonsByMemberIdEmployeesParams,
    body: SpacesModel.postSpacesBySpaceIdPersonsByMemberIdEmployeesBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdPersonsByMemberIdEmployeesResponse201 },
    detail: {
      tags: [],
      description: 'Add a folder for a employee',
      operationId: 'postSpacesBySpaceIdPersonsByMemberIdEmployees',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/persons/:memberId/employees/all', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdEmployeesAllParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdEmployeesAllResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder of all employees (even archived)',
      operationId: 'getSpacesBySpaceIdPersonsByMemberIdEmployeesAll',
    },
  })
  .get('/spaces/:spaceId/persons/:memberId/exchange', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdExchangeParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdExchangeResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder exchange of the person',
      operationId: 'getSpacesBySpaceIdPersonsByMemberIdExchange',
    },
  })
  .get('/spaces/:spaceId/persons/:memberId/follow-ups', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdFollowUpsParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdFollowUpsResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder of the person',
      operationId: 'getSpacesBySpaceIdPersonsByMemberIdFollowUps',
    },
  })
  .post('/spaces/:spaceId/persons/:memberId/guest-in-space', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdPersonsByMemberIdGuestInSpaceParams,
    body: 'GuestInSpace',
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'invite a person in a space',
      operationId: 'postSpacesBySpaceIdPersonsByMemberIdGuestInSpace',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .delete('/spaces/:spaceId/persons/:memberId/guest-in-space', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdPersonsByMemberIdGuestInSpaceParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete the invitation of a person in a space',
      operationId: 'deleteSpacesBySpaceIdPersonsByMemberIdGuestInSpace',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .patch('/spaces/:spaceId/persons/:memberId/guest-in-space', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdPersonsByMemberIdGuestInSpaceParams,
    body: 'ModifyInvitation',
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'invite a person in a space',
      operationId: 'patchSpacesBySpaceIdPersonsByMemberIdGuestInSpace',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .get('/spaces/:spaceId/persons/:memberId/invitation', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdInvitationParams,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns invitation of a person',
      operationId: 'getSpacesBySpaceIdPersonsByMemberIdInvitation',
    },
  })
  .post('/spaces/:spaceId/persons/:memberId/invitation', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.postSpacesBySpaceIdPersonsByMemberIdInvitationParams,
    body: SpacesModel.postSpacesBySpaceIdPersonsByMemberIdInvitationBody,
    response: { 201: SpacesModel.postSpacesBySpaceIdPersonsByMemberIdInvitationResponse201 },
    detail: {
      tags: [],
      description: 'create an invitation in a space for a person',
      operationId: 'postSpacesBySpaceIdPersonsByMemberIdInvitation',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .delete('/spaces/:spaceId/persons/:memberId/invitation', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.deleteSpacesBySpaceIdPersonsByMemberIdInvitationParams,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'delete the invitation of a person in a space',
      operationId: 'deleteSpacesBySpaceIdPersonsByMemberIdInvitation',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .patch('/spaces/:spaceId/persons/:memberId/invitation', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdPersonsByMemberIdInvitationParams,
    body: SpacesModel.patchSpacesBySpaceIdPersonsByMemberIdInvitationBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'modify an invitation',
      operationId: 'patchSpacesBySpaceIdPersonsByMemberIdInvitation',
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    },
  })
  .post(
    '/spaces/:spaceId/persons/:memberId/invitation/:invitationId/send',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: SpacesModel.postSpacesBySpaceIdPersonsByMemberIdInvitationByInvitationIdSendParams,
      body: SpacesModel.postSpacesBySpaceIdPersonsByMemberIdInvitationByInvitationIdSendBody,
      response: {
        201: SpacesModel.postSpacesBySpaceIdPersonsByMemberIdInvitationByInvitationIdSendResponse201,
      },
      detail: {
        tags: [],
        description: 'send the invitation of a person in a space',
        operationId: 'postSpacesBySpaceIdPersonsByMemberIdInvitationByInvitationIdSend',
        security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
      },
    },
  )
  .get('/spaces/:spaceId/persons/:memberId/folders/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdFoldersByIdParams,
    response: { 200: SpacesModel.getSpacesBySpaceIdPersonsByMemberIdFoldersByIdResponse200 },
    detail: {
      tags: [],
      description: 'Returns folderId with the access of the person',
      operationId: 'getSpacesBySpaceIdPersonsByMemberIdFoldersById',
    },
  })
  .patch('/spaces/:spaceId/persons/:memberId/folders/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.patchSpacesBySpaceIdPersonsByMemberIdFoldersByIdParams,
    body: SpacesModel.patchSpacesBySpaceIdPersonsByMemberIdFoldersByIdBody,
    response: { 204: t.Void() },
    detail: {
      tags: [],
      description: 'Modify an access',
      operationId: 'patchSpacesBySpaceIdPersonsByMemberIdFoldersById',
    },
  })
  .get('/spaces/:spaceId/providers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdProvidersParams,
    query: SpacesModel.getSpacesBySpaceIdProvidersQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdProvidersResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder with Id and provider data',
      operationId: 'getSpacesBySpaceIdProviders',
    },
  })
  .get('/spaces/:spaceId/providers/all', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdProvidersAllParams,
    query: SpacesModel.getSpacesBySpaceIdProvidersAllQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdProvidersAllResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder with Id and provider data (even archived)',
      operationId: 'getSpacesBySpaceIdProvidersAll',
    },
  })
  .get('/spaces/:spaceId/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdSearchParams,
    query: SpacesModel.getSpacesBySpaceIdSearchQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdSearchResponse200 },
    detail: {
      tags: [],
      description: 'Research text inside documents, folders or messages',
      operationId: 'getSpacesBySpaceIdSearch',
    },
  })
  .get('/spaces/:spaceId/social-regimes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdSocialRegimesParams,
    query: SpacesModel.getSpacesBySpaceIdSocialRegimesQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdSocialRegimesResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder with Id and social regime data',
      operationId: 'getSpacesBySpaceIdSocialRegimes',
    },
  })
  .get('/spaces/:spaceId/social-regimes/all', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdSocialRegimesAllParams,
    query: SpacesModel.getSpacesBySpaceIdSocialRegimesAllQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdSocialRegimesAllResponse200 },
    detail: {
      tags: [],
      description: 'Returns folder with Id and social regime data (even archived)',
      operationId: 'getSpacesBySpaceIdSocialRegimesAll',
    },
  })
  .get('/spaces/:spaceId/spaces-invoicings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SpacesModel.getSpacesBySpaceIdSpacesInvoicingsParams,
    query: SpacesModel.getSpacesBySpaceIdSpacesInvoicingsQuery,
    response: { 200: SpacesModel.getSpacesBySpaceIdSpacesInvoicingsResponse200 },
    detail: {
      tags: [],
      description: 'Returns CSV Invoicings of the spaces for the account of the spaceId',
      operationId: 'getSpacesBySpaceIdSpacesInvoicings',
    },
  })
