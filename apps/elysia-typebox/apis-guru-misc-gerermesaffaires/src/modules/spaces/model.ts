import { t, type UnwrapSchema } from 'elysia'
import {
  AccessSchema,
  AccountingSchema,
  AccountingYearSchema,
  BankSchema,
  BankStatementSchema,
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
} from '../../components/schemas'

export const SpacesModel = {
  getSpacesQuery: t.Object({
    Name: t.Optional(t.String({ example: 'Mon Entreprise' })),
    Type: t.Optional(
      t.UnionEnum(['private', 'enterprise', 'company', 'association'], {
        example: 'private',
        default: undefined,
      }),
    ),
    RegistrationNumber: t.Optional(t.String({ example: '12345' })),
  }),
  getSpacesResponse200: t.Array(
    t.Object({
      Id: t.Optional(t.String({ example: 'P12345' })),
      ModificationDate: t.Optional(t.String({ example: '20190325125042' })),
      Name: t.Optional(t.String({ example: 'Mon Entreprise' })),
      RegistrationNumber: t.Optional(t.String({ example: '123456' })),
      Type: t.Optional(
        t.UnionEnum(['private', 'enterprise', 'company', 'association'], {
          example: 'company',
          default: undefined,
        }),
      ),
    }),
  ),
  postSpacesBody: t.Object({
    LegalStatut: t.Optional(t.String({ example: 'SA' })),
    Logo: t.Optional(
      t.Object({
        Content64Encoded: t.Optional(t.String({ example: 'NIFHAZFA07GA=' })),
        Name: t.Optional(t.String({ example: 'toto.png' })),
      }),
    ),
    Name: t.Optional(t.String({ example: 'Mon Entreprise' })),
    RegistrationNumber: t.Optional(t.String({ example: 5146486846 })),
    TemplateSpaceId: t.Optional(t.String({ example: 'PKOJOFOFKAOKF' })),
    Type: t.Optional(
      t.UnionEnum(['enterprise', 'company', 'association'], {
        example: 'company',
        default: undefined,
      }),
    ),
  }),
  postSpacesResponse201: t.Object({ Id: t.Optional(t.String({ example: 'P1234' })) }),
  getSpacesAllQuery: t.Object({
    Name: t.Optional(t.String({ example: 'Mon Entreprise' })),
    Type: t.Optional(
      t.UnionEnum(['private', 'enterprise', 'company', 'association'], {
        example: 'private',
        default: undefined,
      }),
    ),
  }),
  getSpacesAllResponse200: t.Array(
    t.Object({
      Id: t.Optional(t.String({ example: 'P12345' })),
      ModificationDate: t.Optional(t.String({ example: '20190325125042' })),
      Name: t.Optional(t.String({ example: 'Mon Entreprise' })),
      RegistrationNumber: t.Optional(t.String({ example: '123456' })),
      Type: t.Optional(
        t.UnionEnum(['private', 'enterprise', 'company', 'association'], {
          example: 'company',
          default: undefined,
        }),
      ),
    }),
  ),
  getSpacesBySpaceIdParams: t.Object({ spaceId: t.String({ example: 'P18784' }) }),
  getSpacesBySpaceIdResponse200: t.Object({
    Id: t.Optional(t.String({ example: 'P12345' })),
    ModificationDate: t.Optional(t.String({ example: '20190325125042' })),
    Name: t.Optional(t.String({ example: 'Mon Entreprise' })),
    Type: t.Optional(
      t.UnionEnum(['private', 'enterprise', 'company', 'association'], {
        example: 'company',
        default: undefined,
      }),
    ),
  }),
  deleteSpacesBySpaceIdParams: t.Object({ spaceId: t.String({ example: 'P18784' }) }),
  patchSpacesBySpaceIdParams: t.Object({ spaceId: t.String({ example: 'P18784' }) }),
  patchSpacesBySpaceIdBody: t.Object({
    Logo: t.Optional(
      t.Object({
        Content64Encoded: t.Optional(t.String({ example: 'NIFHAZFA07GA=' })),
        Name: t.Optional(t.String({ example: 'toto.png' })),
      }),
    ),
    Name: t.Optional(t.String({ example: 'Mon Entreprise' })),
    TemplateSpaceId: t.Optional(t.String({ example: 'PHAOH8486' })),
  }),
  getSpacesBySpaceIdAccountingYearParams: t.Object({ spaceId: t.String({ example: 'P15646476' }) }),
  getSpacesBySpaceIdAccountingYearQuery: t.Object({
    End: t.Optional(t.String({ example: '201603' })),
    EffectiveDate: t.Optional(t.String({ example: '20160301' })),
  }),
  getSpacesBySpaceIdAccountingYearResponse200: t.Array(
    t.Intersect([
      AccountingYearSchema,
      t.Object({ Id: t.Optional(t.String({ example: 'P45IHFA' })) }),
    ]),
  ),
  postSpacesBySpaceIdAccountingYearParams: t.Object({ spaceId: t.String({ example: 'P198746' }) }),
  postSpacesBySpaceIdAccountingYearBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Comment: t.Optional(t.String({ example: 'ogm of the company' })),
    End: t.Optional(t.String({ example: '20181231' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    NetIncome: t.Optional(t.Number({ example: 52634.36 })),
    NetPosition: t.Optional(t.Number({ example: 14580.36 })),
    Start: t.Optional(t.String({ example: '20180101' })),
    Tax: t.Optional(t.Number({ example: 45698.36 })),
    TaxableIncome: t.Optional(t.Number({ example: 869523.36 })),
    Turnover: t.Optional(t.Number({ example: 1025.36 })),
  }),
  postSpacesBySpaceIdAccountingYearResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdCollectiveDecisionParams: t.Object({
    spaceId: t.String({ example: 'P15646476' }),
  }),
  getSpacesBySpaceIdCollectiveDecisionQuery: t.Object({
    Date: t.Optional(t.String({ example: '20160302,null' })),
    Event: t.Optional(t.String({ example: 'OGM' })),
    Range: t.Optional(t.String({ example: '10-19' })),
    HasCompanyRegistrationCertificate: t.Optional(
      t.UnionEnum(['true', 'false'], { example: 'true', default: undefined }),
    ),
    HasStatus: t.Optional(t.UnionEnum(['true', 'false'], { example: 'true', default: undefined })),
    HasSireneRegister: t.Optional(
      t.UnionEnum(['true', 'false'], { example: 'true', default: undefined }),
    ),
    HasMinutes: t.Optional(t.UnionEnum(['true', 'false'], { example: 'true', default: undefined })),
  }),
  getSpacesBySpaceIdCollectiveDecisionResponse200: t.Array(
    t.Intersect([
      CollectiveDecisionSchema,
      t.Object({ Id: t.Optional(t.String({ example: 'P45IHFA' })) }),
    ]),
  ),
  postSpacesBySpaceIdCollectiveDecisionParams: t.Object({
    spaceId: t.String({ example: 'P198746' }),
  }),
  postSpacesBySpaceIdCollectiveDecisionBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Comment: t.Optional(t.String({ example: 'ogm of the company' })),
    Date: t.Optional(t.String({ example: '20180202' })),
    DividendDistributions: t.Optional(t.Number({ example: 1025.36 })),
    DividendDistributionsDate: t.Optional(t.String({ example: '20180203' })),
    Event: t.Optional(
      t.UnionEnum(
        [
          'EGM',
          'CGM',
          'OGM',
          'ConstituentAssembly',
          'SolePartner',
          'OtherEvent',
          'Other',
          'Office',
          'ExecutiveCommittee',
          'Consulting',
          'Board',
          'PartnersMeeting',
        ],
        {
          example: 'EGM',
          description:
            "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
          default: undefined,
        },
      ),
    ),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
  }),
  postSpacesBySpaceIdCollectiveDecisionResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdCompanyEntitiesParams: t.Object({
    spaceId: t.String({ example: 'P15646476' }),
  }),
  getSpacesBySpaceIdCompanyEntitiesQuery: t.Object({
    Name: t.Optional(t.String({ example: 'Source de France' })),
    LegalName: t.Optional(t.String({ example: 'Source de France SAS' })),
    RegistrationNumber: t.Optional(t.String({ example: '12356213854' })),
  }),
  getSpacesBySpaceIdCompanyEntitiesResponse200: t.Array(CompanyEntitySchema),
  postSpacesBySpaceIdCompanyEntitiesParams: t.Object({ spaceId: t.String({ example: 'T198746' }) }),
  postSpacesBySpaceIdCompanyEntitiesBody: t.Object({
    ApeCode: t.Optional(t.String({ example: '420F' })),
    ArchivalDate: t.Optional(t.String({ example: '20160203' })),
    Comment: t.Optional(t.String({ example: 'my brother' })),
    LegalName: t.Optional(t.String({ example: 'Mon entreprise Dupond' })),
    LegalStatut: t.Optional(t.String({ example: 'SAS' })),
    Name: t.Optional(t.String({ example: 'Dupond' })),
    RegistrationNumber: t.Optional(t.String({ example: '236542158' })),
    Type: t.Optional(t.String({ example: 'EPT' })),
    VatNumber: t.Optional(t.String({ example: '46546847864' })),
  }),
  postSpacesBySpaceIdCompanyEntitiesResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdCompanyEntitiesAllParams: t.Object({
    spaceId: t.String({ example: 'P15646476' }),
  }),
  getSpacesBySpaceIdCompanyEntitiesAllQuery: t.Object({
    Name: t.Optional(t.String({ example: 'Source de France' })),
    RegistrationNumber: t.Optional(t.String({ example: '12356213854' })),
  }),
  getSpacesBySpaceIdCompanyEntitiesAllResponse200: t.Array(CompanyEntitySchema),
  getSpacesBySpaceIdCompanyEntitiesByCompanyIdParams: t.Object({
    spaceId: t.String({ example: 'P15646476' }),
    companyId: t.String({ example: 'P15646476' }),
  }),
  getSpacesBySpaceIdCompanyEntitiesByCompanyIdResponse200: CompanyEntitySchema,
  patchSpacesBySpaceIdCompanyEntitiesByCompanyIdParams: t.Object({
    spaceId: t.String({ example: 'P187867864' }),
    companyId: t.String({ example: 'P1863763784' }),
  }),
  patchSpacesBySpaceIdCompanyEntitiesByCompanyIdBody: t.Object({
    ApeCode: t.Optional(t.String({ example: '420F' })),
    ArchivalDate: t.Optional(t.String({ example: '20160203' })),
    Comment: t.Optional(t.String({ example: 'my brother' })),
    LegalName: t.Optional(t.String({ example: 'Mon entreprise Dupond' })),
    LegalStatut: t.Optional(t.String({ example: 'SAS' })),
    Name: t.Optional(t.String({ example: 'Dupond' })),
    RegistrationNumber: t.Optional(t.String({ example: '236542158' })),
    Type: t.Optional(t.String({ example: 'EPT' })),
    VatNumber: t.Optional(t.String({ example: '46546847864' })),
  }),
  getSpacesBySpaceIdCompanyEntitiesByCompanyIdDetailsParams: t.Object({
    spaceId: t.String({ example: 'P15646476' }),
    companyId: t.String({ example: 'T18784' }),
  }),
  getSpacesBySpaceIdCompanyEntitiesByCompanyIdDetailsResponse200: t.Array(
    t.Object({
      Address: t.Optional(
        t.Object({
          City: t.Optional(t.String({ example: 'Paris' })),
          Complement: t.Optional(t.String({ example: 'batiment A' })),
          Country: t.Optional(t.String({ example: 'France' })),
          Street: t.Optional(t.String({ example: '2, rue du chateau' })),
          ZipCode: t.Optional(t.String({ example: '75001' })),
        }),
      ),
      Designation: t.Optional(t.String({ example: 'Office' })),
      Email: t.Optional(t.Array(t.String({ example: ['bertrand@monmail.com'] }))),
      Phone: t.Optional(t.Array(t.String({ example: ['+33606060606'] }))),
    }),
  ),
  postSpacesBySpaceIdCompanyEntitiesByCompanyIdDetailsParams: t.Object({
    spaceId: t.String({ example: 'P18784' }),
    companyId: t.String({ example: 'P18784' }),
  }),
  postSpacesBySpaceIdCompanyEntitiesByCompanyIdDetailsBody: t.Object({
    Address: t.Optional(
      t.Object({
        City: t.Optional(t.String({ example: 'Paris' })),
        Complement: t.Optional(t.String({ example: 'batiment A' })),
        Country: t.Optional(t.String({ example: 'France' })),
        Street: t.Optional(t.String({ example: '2, rue du chateau' })),
        ZipCode: t.Optional(t.String({ example: '75001' })),
      }),
    ),
    Designation: t.Optional(t.String({ example: 'Office' })),
    Email: t.Optional(t.Array(t.String({ example: ['bertrand@monmail.com'] }))),
    Phone: t.Optional(t.Array(t.String({ example: ['+33606060606'] }))),
  }),
  deleteSpacesBySpaceIdCompanyEntitiesByCompanyIdDetailsByDesignationParams: t.Object({
    spaceId: t.String({ example: 'P18784' }),
    companyId: t.String({ example: 'P18784' }),
    designation: t.String({ example: 'P18784' }),
  }),
  postSpacesBySpaceIdDocumentsDownloadParams: t.Object({
    spaceId: t.String({ example: 'P198746' }),
  }),
  postSpacesBySpaceIdDocumentsDownloadBody: t.Object({
    DocumentId: t.Optional(t.Array(t.String({ example: 'POFA872498' }))),
  }),
  postSpacesBySpaceIdDocumentsDownloadResponse201: t.Object({
    ZipFile: t.Optional(t.String({ example: 'KPFKPKAAFKFJ' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdPersonsByMemberIdParams: t.Object({
    spaceId: t.String({ example: 'P18784' }),
    memberId: t.String({ example: 'P18784' }),
    folderId: t.String({ example: 'T18784' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdPersonsByMemberIdResponse200: t.Array(
    t.Object({
      Active: t.Optional(t.String({ example: 'no' })),
      IsAdmin: t.Optional(t.String({ example: 'yes' })),
      MemberId: t.Optional(t.String({ example: 'P12345' })),
      Name: t.Optional(t.String({ example: 'Antoine Dupond' })),
      Role: t.Optional(t.String({ example: 'collaborator' })),
    }),
  ),
  patchSpacesBySpaceIdFoldersByFolderIdPersonsByMemberIdParams: t.Object({
    spaceId: t.String({ example: 'P18784' }),
    memberId: t.String({ example: 'P18784' }),
    folderId: t.String({ example: 'T18784' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdPersonsByMemberIdBody: t.Object({
    Groups: t.Optional(
      t.UnionEnum(
        [
          'tax',
          'wealth management',
          'social',
          'social manager',
          'purchases',
          'sales',
          'legal',
          'accounting',
        ],
        { example: ['social', 'legal'], default: undefined },
      ),
    ),
    IsAdmin: t.Optional(t.Boolean({ example: false })),
    Role: t.Optional(
      t.UnionEnum(['collaborator', 'assistant', 'empty'], {
        example: 'collaborator',
        default: undefined,
      }),
    ),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdPersonsByMemberIdActiveaccessParams: t.Object({
    spaceId: t.String({ example: 'P18784' }),
    memberId: t.String({ example: 'P18784' }),
    folderId: t.String({ example: 'T18784' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdPersonsByMemberIdUnactiveaccessParams: t.Object({
    spaceId: t.String({ example: 'P18784' }),
    memberId: t.String({ example: 'P18784' }),
    folderId: t.String({ example: 'T18784' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdPersonsByMemberIdGuestInSpaceParams: t.Object({
    folderId: t.String({ example: 'T198NFNIAJFAA46' }),
    memberId: t.String({ example: 'P198NFNIAJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdGroupsParams: t.Object({ spaceId: t.String({ example: 'P15646476' }) }),
  getSpacesBySpaceIdGroupsQuery: t.Object({ Name: t.Optional(t.String({ example: 'RH' })) }),
  getSpacesBySpaceIdGroupsResponse200: t.Array(GroupSchema),
  postSpacesBySpaceIdGroupsParams: t.Object({ spaceId: t.String({ example: 'T198746' }) }),
  postSpacesBySpaceIdGroupsBody: t.Object({
    EndDate: t.Optional(t.String({ example: '20160203' })),
    Name: t.Optional(t.String({ example: 'RH' })),
  }),
  postSpacesBySpaceIdGroupsResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdGroupsAllParams: t.Object({ spaceId: t.String({ example: 'P15646476' }) }),
  getSpacesBySpaceIdGroupsAllQuery: t.Object({ Name: t.Optional(t.String({ example: 'RH' })) }),
  getSpacesBySpaceIdGroupsAllResponse200: t.Array(GroupSchema),
  getSpacesBySpaceIdGroupsByGroupIdParams: t.Object({
    spaceId: t.String({ example: 'P15646476' }),
    groupId: t.String({ example: 'P15646476' }),
  }),
  getSpacesBySpaceIdGroupsByGroupIdResponse200: t.Intersect([
    GroupSchema,
    t.Object({
      Accesses: t.Optional(
        t.Object({
          Id: t.Optional(t.String({ example: 'PAHIA1564165' })),
          Name: t.Optional(t.String({ example: 'Social' })),
          Right: t.Optional(
            t.UnionEnum(['read', 'write'], { example: 'read', default: undefined }),
          ),
        }),
      ),
      Persons: t.Optional(
        t.Object({ MemberId: t.Optional(t.String({ example: 'PAHIA1564165' })) }),
      ),
    }),
  ]),
  patchSpacesBySpaceIdGroupsByGroupIdParams: t.Object({
    spaceId: t.String({ example: 'P187867864' }),
    groupId: t.String({ example: 'P1863763784' }),
  }),
  patchSpacesBySpaceIdGroupsByGroupIdBody: t.Object({
    EndDate: t.Optional(t.String({ example: '20160203' })),
    Name: t.Optional(t.String({ example: 'RH' })),
  }),
  deleteSpacesBySpaceIdGroupsByGroupIdFoldersByFolderIdParams: t.Object({
    spaceId: t.String({ example: 'P187867864' }),
    groupId: t.String({ example: 'P1863763784' }),
    folderId: t.String({ example: 'P1863763784' }),
  }),
  patchSpacesBySpaceIdGroupsByGroupIdFoldersByFolderIdParams: t.Object({
    spaceId: t.String({ example: 'P187867864' }),
    groupId: t.String({ example: 'P1863763784' }),
    folderId: t.String({ example: 'P1863763784' }),
  }),
  patchSpacesBySpaceIdGroupsByGroupIdFoldersByFolderIdBody: t.Object({
    Right: t.Optional(t.UnionEnum(['read', 'write'], { example: 'read', default: undefined })),
  }),
  deleteSpacesBySpaceIdGroupsByGroupIdPersonsByMemberIdParams: t.Object({
    spaceId: t.String({ example: 'P187867864' }),
    groupId: t.String({ example: 'P1863763784' }),
    memberId: t.String({ example: 'P1863763784' }),
  }),
  patchSpacesBySpaceIdGroupsByGroupIdPersonsByMemberIdParams: t.Object({
    spaceId: t.String({ example: 'P187867864' }),
    groupId: t.String({ example: 'P1863763784' }),
    memberId: t.String({ example: 'P1863763784' }),
  }),
  getSpacesBySpaceIdLegalParams: t.Object({ spaceId: t.String({ example: 'P18784' }) }),
  getSpacesBySpaceIdLegalResponse200: LegalSchema,
  patchSpacesBySpaceIdLegalParams: t.Object({ spaceId: t.String({ example: 'P18784' }) }),
  patchSpacesBySpaceIdLegalBody: LegalSchema,
  getSpacesBySpaceIdLogoParams: t.Object({ spaceId: t.String({ example: 'P18784' }) }),
  getSpacesBySpaceIdLogoResponse200: SpaceSchema,
  getSpacesBySpaceIdPersonsParams: t.Object({ spaceId: t.String({ example: 'P15646476' }) }),
  getSpacesBySpaceIdPersonsQuery: t.Object({
    Function: t.Optional(t.String({ example: 'employee' })),
    Range: t.Optional(t.String({ example: '10-19' })),
    Name: t.Optional(t.String({ example: 'Germain' })),
    Validated: t.Optional(t.UnionEnum(['true', 'false'], { example: 'true', default: undefined })),
    Email: t.Optional(t.String({ example: 'maxgermain@maxgermain.com' })),
  }),
  getSpacesBySpaceIdPersonsResponse200: t.Array(PersonSchema),
  postSpacesBySpaceIdPersonsParams: t.Object({ spaceId: t.String({ example: 'P198746' }) }),
  postSpacesBySpaceIdPersonsBody: t.Object({
    Address: t.Optional(
      t.Object({
        City: t.Optional(t.String({ example: 'Paris' })),
        Complement: t.Optional(t.String({ example: 'batiment A' })),
        Country: t.Optional(t.String({ example: 'France' })),
        Street: t.Optional(t.String({ example: '2, rue du chateau' })),
        ZipCode: t.Optional(t.String({ example: '75001' })),
      }),
    ),
    ArchivalDate: t.Optional(t.String({ example: '20160203' })),
    Birth: t.Optional(
      t.Object({
        Date: t.Optional(t.Integer({ maximum: 9007199254740991, example: 19671231 })),
        Place: t.Optional(t.String({ example: 'Lille' })),
      }),
    ),
    Comment: t.Optional(t.String({ example: 'my brother' })),
    Email: t.Optional(t.String({ example: 'bertrand@monmail.com' })),
    FirstName: t.Optional(t.String({ example: 'Bertrand' })),
    Mobile: t.Optional(t.String({ example: '+33606060606' })),
    Name: t.Optional(t.String({ example: 'Dupond' })),
    Sex: t.Optional(t.UnionEnum(['male', 'female'], { example: 'male', default: undefined })),
  }),
  postSpacesBySpaceIdPersonsResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdPersonsAllParams: t.Object({ spaceId: t.String({ example: 'P15646476' }) }),
  getSpacesBySpaceIdPersonsAllQuery: t.Object({
    Name: t.Optional(t.String({ example: 'Germain' })),
    Function: t.Optional(t.String({ example: 'employee' })),
    Range: t.Optional(t.String({ example: '10-19' })),
    Validated: t.Optional(t.UnionEnum(['true', 'false'], { example: 'true', default: undefined })),
    Email: t.Optional(t.String({ example: 'maxgermain@maxgermain.com' })),
  }),
  getSpacesBySpaceIdPersonsAllResponse200: t.Array(PersonSchema),
  patchSpacesBySpaceIdPersonsByMemberIdPlayerParams: t.Object({
    spaceId: t.String({ example: 'P18784' }),
    memberId: t.String({ example: 'P18784' }),
  }),
  patchSpacesBySpaceIdPersonsByMemberIdPlayerBody: t.Object({
    ClientManagement: t.Optional(t.UnionEnum(['no', 'manager', 'adn'], { default: undefined })),
    IsAdmin: t.Optional(t.Boolean({ example: true })),
    Player: t.UnionEnum(['guest', 'owner', 'manager', 'assistant', 'collaborator'], {
      example: 'guest',
      default: undefined,
    }),
    PlayerEnd: t.Optional(t.String({ example: '20210203' })),
  }),
  getSpacesBySpaceIdPersonsByMemberIdParams: t.Object({
    spaceId: t.String({ example: 'P15646476' }),
    memberId: t.String({ example: 'T18784' }),
  }),
  getSpacesBySpaceIdPersonsByMemberIdResponse200: t.Intersect([
    PersonSchema,
    t.Object({ Id: t.Optional(t.String({ example: 'T45IHFA' })) }),
    t.Object({ ModificationDate: t.Optional(t.String({ example: '20190325125042' })) }),
    t.Object({ MemberId: t.Optional(t.String({ example: 'P1A6FD090A' })) }),
  ]),
  deleteSpacesBySpaceIdPersonsByMemberIdParams: t.Object({
    spaceId: t.String({ example: 'P18784' }),
    memberId: t.String({ example: 'P18784' }),
  }),
  patchSpacesBySpaceIdPersonsByMemberIdParams: t.Object({
    spaceId: t.String({ example: 'P18784' }),
    memberId: t.String({ example: 'P18784' }),
  }),
  patchSpacesBySpaceIdPersonsByMemberIdBody: t.Object({
    Address: t.Optional(
      t.Object({
        City: t.Optional(t.String({ example: 'Paris' })),
        Complement: t.Optional(t.String({ example: 'batiment A' })),
        Country: t.Optional(t.String({ example: 'France' })),
        Street: t.Optional(t.String({ example: '2, rue du chateau' })),
        ZipCode: t.Optional(t.String({ example: '75001' })),
      }),
    ),
    ArchivalDate: t.Optional(t.String({ example: '20160203' })),
    Birth: t.Optional(
      t.Object({
        Date: t.Optional(t.Integer({ maximum: 9007199254740991, example: 19671231 })),
        Place: t.Optional(t.String({ example: 'Lille' })),
      }),
    ),
    Comment: t.Optional(t.String({ example: 'my brother' })),
    Email: t.Optional(t.String({ example: 'bertrand@monmail.com' })),
    FirstName: t.Optional(t.String({ example: 'Bertrand' })),
    Mobile: t.Optional(t.String({ example: '+33606060606' })),
    Name: t.Optional(t.String({ example: 'Dupond' })),
    Sex: t.Optional(t.UnionEnum(['male', 'female'], { example: 'male', default: undefined })),
  }),
  getSpacesBySpaceIdPersonsByMemberIdDetailsParams: t.Object({
    spaceId: t.String({ example: 'P15646476' }),
    memberId: t.String({ example: 'T18784' }),
  }),
  getSpacesBySpaceIdPersonsByMemberIdDetailsResponse200: t.Array(
    t.Object({
      Address: t.Optional(
        t.Object({
          City: t.Optional(t.String({ example: 'Paris' })),
          Complement: t.Optional(t.String({ example: 'batiment A' })),
          Country: t.Optional(t.String({ example: 'France' })),
          Street: t.Optional(t.String({ example: '2, rue du chateau' })),
          ZipCode: t.Optional(t.String({ example: '75001' })),
        }),
      ),
      Designation: t.Optional(t.String({ example: 'Office' })),
      Email: t.Optional(t.Array(t.String({ example: ['bertrand@monmail.com'] }))),
      Phone: t.Optional(t.Array(t.String({ example: ['+33606060606'] }))),
    }),
  ),
  postSpacesBySpaceIdPersonsByMemberIdDetailsParams: t.Object({
    spaceId: t.String({ example: 'P18784' }),
    memberId: t.String({ example: 'P18784' }),
  }),
  postSpacesBySpaceIdPersonsByMemberIdDetailsBody: t.Object({
    Address: t.Optional(
      t.Object({
        City: t.Optional(t.String({ example: 'Paris' })),
        Complement: t.Optional(t.String({ example: 'batiment A' })),
        Country: t.Optional(t.String({ example: 'France' })),
        Street: t.Optional(t.String({ example: '2, rue du chateau' })),
        ZipCode: t.Optional(t.String({ example: '75001' })),
      }),
    ),
    Designation: t.Optional(t.String({ example: 'Office' })),
    Email: t.Optional(t.Array(t.String({ example: ['bertrand@monmail.com'] }))),
    Phone: t.Optional(t.Array(t.String({ example: ['+33606060606'] }))),
  }),
  deleteSpacesBySpaceIdPersonsByMemberIdDetailsByDesignationParams: t.Object({
    spaceId: t.String({ example: 'P18784' }),
    memberId: t.String({ example: 'P18784' }),
    designation: t.String({ example: 'P18784' }),
  }),
  getSpacesBySpaceIdPersonsByMemberIdFoldersParams: t.Object({
    spaceId: t.String({ example: 'P15646476' }),
    memberId: t.String({ example: 'T18784' }),
  }),
  getSpacesBySpaceIdPersonsByMemberIdFoldersQuery: t.Object({
    Range: t.Optional(t.String({ example: '10-19' })),
  }),
  getSpacesBySpaceIdPersonsByMemberIdFoldersResponse200: t.Array(FolderSchema),
  getSpacesBySpaceIdPersonsByMemberIdGroupsParams: t.Object({
    spaceId: t.String({ example: 'P15646476' }),
    memberId: t.String({ example: 'T18784' }),
  }),
  getSpacesBySpaceIdPersonsByMemberIdGroupsResponse200: t.Array(GroupSchema),
  getSpacesBySpaceIdPersonsByMemberIdPortfoliosParams: t.Object({
    spaceId: t.String({ example: 'P15646476' }),
    memberId: t.String({ example: 'T18784' }),
  }),
  getSpacesBySpaceIdPersonsByMemberIdPortfoliosResponse200: t.Array(
    t.Intersect([PortfolioSchema, t.Object({ Id: t.Optional(t.String({ example: 'P45IHFA' })) })]),
  ),
  postSpacesBySpaceIdPersonsByMemberIdPortfoliosParams: t.Object({
    spaceId: t.String({ example: 'P198746' }),
    memberId: t.String({ example: 'T18784' }),
  }),
  postSpacesBySpaceIdPersonsByMemberIdPortfoliosBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    ArchivalDate: t.Optional(t.String({ example: '20160203' })),
    Designation: t.Optional(t.String({ example: 'My Portfolio' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    Name: t.Optional(t.String({ example: 'Dupond' })),
  }),
  postSpacesBySpaceIdPersonsByMemberIdPortfoliosResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'P1234' })),
  }),
  patchSpacesBySpaceIdPortfoliosByPortfolioIdPersonsByMemberIdParams: t.Object({
    spaceId: t.String({ example: 'P18784' }),
    memberId: t.String({ example: 'P18784' }),
    portfolioId: t.String({ example: 'T18784' }),
  }),
  patchSpacesBySpaceIdPortfoliosByPortfolioIdPersonsByMemberIdBody: t.Object({
    Apply: t.Optional(t.Boolean({ example: true })),
    Groups: t.Optional(
      t.UnionEnum(
        [
          'tax',
          'wealth management',
          'social',
          'social manager',
          'purchases',
          'sales',
          'legal',
          'accounting',
        ],
        { example: ['social', 'legal'], default: undefined },
      ),
    ),
    IsAdmin: t.Optional(t.Boolean({ example: false })),
    Role: t.Optional(
      t.UnionEnum(['collaborator', 'assistant', 'empty'], {
        example: 'collaborator',
        default: undefined,
      }),
    ),
  }),
  getSpacesBySpaceIdProfessionalVehiclesParams: t.Object({
    spaceId: t.String({ example: 'P15646476' }),
  }),
  getSpacesBySpaceIdProfessionalVehiclesQuery: t.Object({
    Designation: t.Optional(t.String({ example: 'peugeot' })),
  }),
  getSpacesBySpaceIdProfessionalVehiclesResponse200: t.Array(
    t.Intersect([
      ProfessionalVehicleSchema,
      t.Object({ Id: t.Optional(t.String({ example: 'P45IHFA' })) }),
    ]),
  ),
  postSpacesBySpaceIdProfessionalVehiclesParams: t.Object({
    spaceId: t.String({ example: 'P198746' }),
  }),
  postSpacesBySpaceIdProfessionalVehiclesBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Brand: t.Optional(t.String({ example: 'Renault' })),
    Comment: t.Optional(t.String({ example: 'Peugeot Lyon' })),
    CompanyTax: t.Optional(t.Boolean({ example: true })),
    DateIn: t.Optional(t.String({ example: '20201802' })),
    DateOut: t.Optional(t.String({ example: '20201802' })),
    Designation: t.Optional(t.String({ example: 'peugeot siège' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'clio'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    Model: t.Optional(t.String({ example: 'Clio' })),
    RegistrationDate: t.Optional(t.String({ example: '20181231' })),
    RegistrationNumber: t.Optional(t.String({ example: 'AA001AA' })),
    Type: t.Optional(t.String({ example: 'car' })),
    Value: t.Optional(t.Number({ example: 1500.23 })),
  }),
  postSpacesBySpaceIdProfessionalVehiclesResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdSettingsNf203LogsParams: t.Object({
    spaceId: t.String({ example: 'P15646476' }),
  }),
  getSpacesBySpaceIdSettingsNf203LogsResponse200: t.Object({
    Enabled: t.Optional(t.Boolean({ example: true })),
  }),
  postSpacesBySpaceIdSettingsNf203LogsParams: t.Object({
    spaceId: t.String({ example: 'P198746' }),
  }),
  postSpacesBySpaceIdSettingsNf203LogsBody: t.Object({
    Enabled: t.Optional(t.Boolean({ example: true })),
  }),
  getSpacesBySpaceIdStatusParams: t.Object({ spaceId: t.String({ example: 'P15646476' }) }),
  getSpacesBySpaceIdStatusResponse200: t.Array(
    t.Object({
      Code: t.Optional(t.String({ example: 'COD' })),
      Comment: t.Optional(t.String({ example: 'my first code' })),
      Label: t.Optional(t.String({ example: 'code 1' })),
    }),
  ),
  postSpacesBySpaceIdStatusParams: t.Object({ spaceId: t.String({ example: 'P18784' }) }),
  postSpacesBySpaceIdStatusBody: t.Object({
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my first code' })),
    Label: t.Optional(t.String({ example: 'code 1' })),
  }),
  deleteSpacesBySpaceIdStatusByCodeParams: t.Object({
    spaceId: t.String({ example: 'P18784' }),
    code: t.String({ example: 'P18784' }),
  }),
  getSpacesBySpaceIdTaxContractsParams: t.Object({ spaceId: t.String({ example: 'P15646476' }) }),
  getSpacesBySpaceIdTaxContractsResponse200: t.Array(
    t.Intersect([
      TaxContractSchema,
      t.Object({ Id: t.Optional(t.String({ example: 'P45IHFA' })) }),
    ]),
  ),
  postSpacesBySpaceIdTaxContractsParams: t.Object({ spaceId: t.String({ example: 'P198746' }) }),
  postSpacesBySpaceIdTaxContractsBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Comment: t.Optional(t.String({ example: 'ogm of the company' })),
    Designation: t.Optional(t.String({ example: 'année 2019' })),
    End: t.Optional(t.String({ example: '20181231' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    Start: t.Optional(t.String({ example: '20180101' })),
  }),
  postSpacesBySpaceIdTaxContractsResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdTriggersParams: t.Object({ spaceId: t.String({ example: 'P15646476' }) }),
  getSpacesBySpaceIdTriggersResponse200: t.Array(TriggerSchema),
  postSpacesBySpaceIdTriggersByNameParams: t.Object({
    spaceId: t.String({ example: 'P198746' }),
    name: t.String({ example: 'collect' }),
  }),
  deleteSpacesBySpaceIdTriggersByNameParams: t.Object({
    spaceId: t.String({ example: 'P198746' }),
    name: t.String({ example: 'collect' }),
  }),
  deleteSpacesBySpaceIdCommonFoldersByIdParams: t.Object({
    id: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdCommonFoldersByIdParams: t.Object({
    id: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdCommonFoldersByIdBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    ArchivalDate: t.Optional(t.String({ example: '20160203' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    Name: t.Optional(t.String({ example: 'Dupond' })),
  }),
  getSpacesBySpaceIdCompanyEntitiesByCompanyIdFollowUpsParams: t.Object({
    companyId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdCompanyEntitiesByCompanyIdFollowUpsResponse200: t.Array(FolderSchema),
  getSpacesBySpaceIdCustomersParams: t.Object({ spaceId: t.String({ example: 'P156HUFHA476' }) }),
  getSpacesBySpaceIdCustomersQuery: t.Object({
    CustomerNumber: t.Optional(t.String()),
    WithContractingPartner: t.Optional(t.String()),
  }),
  getSpacesBySpaceIdCustomersResponse200: t.Array(CustomerSchema),
  getSpacesBySpaceIdCustomersAllParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdCustomersAllQuery: t.Object({
    CustomerNumber: t.Optional(t.String()),
    WithContractingPartner: t.Optional(t.String()),
  }),
  getSpacesBySpaceIdCustomersAllResponse200: t.Array(CustomerSchema),
  getSpacesBySpaceIdDocumentsParams: t.Object({ spaceId: t.String({ example: 'P156HUFHA476' }) }),
  getSpacesBySpaceIdDocumentsQuery: t.Object({
    FullText: t.Optional(t.String({ example: 'durand' })),
    Range: t.Optional(t.String({ example: '10-19' })),
    Class: t.Optional(t.String({ example: 'payslip' })),
  }),
  getSpacesBySpaceIdDocumentsResponse200: t.Array(
    t.Object({
      Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
      Code: t.Optional(t.String({ example: 'COD' })),
      Comment: t.Optional(t.String({ example: 'my document' })),
      Date: t.Optional(t.String({ example: '20161203' })),
      Extension: t.Optional(t.String({ example: 'pdf' })),
      Folders: t.Optional(
        t.Array(
          t.Object({
            Id: t.Optional(t.String({ example: 'PHFIHA393' })),
            Name: t.Optional(t.String({ example: 'My Folder' })),
          }),
        ),
      ),
      Id: t.Optional(t.String({ example: 'P45IHFA' })),
      Title: t.Optional(t.String({ example: 'Facture décembre' })),
    }),
  ),
  patchSpacesBySpaceIdDocumentsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdDocumentsByDocumentIdBody: t.Object({
    Accounting: t.Optional(
      t.Object({
        AccountedOn: t.Optional(t.String({ example: '20181202' })),
        Workbook: t.Optional(
          t.UnionEnum(
            [
              'customer',
              'provider',
              'bank',
              'cashWoucher',
              'fiscal',
              'insurance',
              'social',
              'other',
              'permanent',
            ],
            { example: 'fiscal', default: undefined },
          ),
        ),
        YearMonth: t.Optional(t.String({ example: 201802 })),
      }),
    ),
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
  }),
  getSpacesBySpaceIdDocumentsByDocumentIdExtendParams: t.Object({
    documentId: t.String({ example: 'P15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdDocumentsByDocumentIdExtendResponse200: t.Array(
    t.Intersect([DocumentSchema, t.Object({ Extend: t.Optional(t.Object({})) })]),
  ),
  postSpacesBySpaceIdDocumentsByDocumentIdExtendParams: t.Object({
    documentId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdDocumentsByDocumentIdExtendBody: t.Object({}),
  postSpacesBySpaceIdDocumentsByDocumentIdExtendResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'P1234' })),
  }),
  getSpacesBySpaceIdDocumentsByDocumentIdFoldersParams: t.Object({
    documentId: t.String({ example: 'P15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdDocumentsByDocumentIdFoldersResponse200: t.Object({
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Class: t.Optional(t.Array(t.String({ example: ['Contract', 'Invoice'] }))),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    Extension: t.Optional(t.String({ example: 'png' })),
    FolderDate: t.Optional(t.String({ example: '20161203' })),
    Folders: t.Optional(
      t.Array(
        t.Object({
          Id: t.Optional(t.String({ example: 'PHFIHA393' })),
          Name: t.Optional(t.String({ example: 'My Folder' })),
        }),
      ),
    ),
    Id: t.Optional(t.String({ example: 'P45IHFA' })),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
  }),
  postSpacesBySpaceIdDocumentsByDocumentIdMailingParams: t.Object({
    documentId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdDocumentsByDocumentIdMailingBody: t.Object({
    Address: t.Optional(
      t.Object({
        City: t.Optional(t.String({ example: 'Paris' })),
        Complement: t.Optional(t.String({ example: 'batiment A' })),
        Country: t.Optional(t.String({ example: 'France' })),
        Street: t.Optional(t.String({ example: '2, rue du chateau' })),
        ZipCode: t.Optional(t.String({ example: '75001' })),
      }),
    ),
    Name: t.Optional(t.String({ example: 'Société Dupond' })),
  }),
  postSpacesBySpaceIdDocumentsByDocumentIdMailingResponse200: t.Object({
    PageNb: t.Optional(t.Number({ example: 2 })),
    Price: t.Optional(t.String({ example: '1.37' })),
  }),
  getSpacesBySpaceIdDocumentsByDocumentIdMailingpriceParams: t.Object({
    documentId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdDocumentsByDocumentIdMailingpriceResponse200: t.Object({
    PageNb: t.Optional(t.Number({ example: 2 })),
    Price: t.Optional(t.String({ example: '1.37' })),
  }),
  getSpacesBySpaceIdDocumentsByDocumentIdVersionsParams: t.Object({
    documentId: t.String({ example: 'P15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdDocumentsByDocumentIdVersionsResponse200: t.Array(DocumentSchema),
  postSpacesBySpaceIdDocumentsByDocumentIdVersionsParams: t.Object({
    documentId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdDocumentsByDocumentIdVersionsBody: t.Object({
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    File: t.Optional(
      t.Object({
        Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
        Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
      }),
    ),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
  }),
  postSpacesBySpaceIdDocumentsByDocumentIdVersionsResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'P1234' })),
  }),
  getSpacesBySpaceIdDocumentsByDocumentIdVersionsCurrentParams: t.Object({
    documentId: t.String({ example: 'P15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdDocumentsByDocumentIdVersionsCurrentResponse200: t.Object({
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Class: t.Optional(t.Array(t.String({ example: ['Contract', 'Invoice'] }))),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    Extension: t.Optional(t.String({ example: 'png' })),
    Id: t.Optional(t.String({ example: 'P45IHFA' })),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
  }),
  getSpacesBySpaceIdDocumentsByDocumentIdAccessParams: t.Object({
    documentId: t.String({ example: 'P15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdDocumentsByDocumentIdAccessResponse200: t.Object({
    Access: t.Optional(
      t.Array(
        t.Object({
          DownloadedOn: t.Optional(t.String({ example: '20210205' })),
          FirstName: t.Optional(t.String({ example: 'Martin' })),
          Name: t.Optional(t.String({ example: 'Dupond' })),
          SeenOn: t.Optional(t.String({ example: '20180201' })),
        }),
      ),
    ),
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Class: t.Optional(t.Array(t.String({ example: ['Contract', 'Invoice'] }))),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    Extension: t.Optional(t.String({ example: 'png' })),
    Id: t.Optional(t.String({ example: 'P45IHFA' })),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
  }),
  getSpacesBySpaceIdDocumentsByDocumentIdAccountingParams: t.Object({
    documentId: t.String({ example: 'P15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdDocumentsByDocumentIdAccountingResponse200: t.Object({
    Accounting: t.Optional(
      t.Object({
        AccountedOn: t.Optional(t.String({ example: '20181202' })),
        Workbook: t.Optional(
          t.UnionEnum(
            [
              'customer',
              'provider',
              'bank',
              'cashWoucher',
              'fiscal',
              'insurance',
              'social',
              'other',
              'permanent',
            ],
            { example: 'fiscal', default: undefined },
          ),
        ),
        YearMonth: t.Optional(t.String({ example: 201802 })),
      }),
    ),
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Class: t.Optional(t.Array(t.String({ example: ['Contract', 'Invoice'] }))),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    Extension: t.Optional(t.String({ example: 'png' })),
    Id: t.Optional(t.String({ example: 'P45IHFA' })),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
  }),
  getSpacesBySpaceIdDocumentsByDocumentIdDownloadParams: t.Object({
    documentId: t.String({ example: 'P15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdDocumentsByDocumentIdDownloadResponse200: t.Object({
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Class: t.Optional(t.Array(t.String(), { example: ['Contract', 'Invoice'] })),
    Code: t.Optional(t.String({ example: 'COD' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    Extension: t.Optional(t.String({ example: 'png' })),
    File: t.Optional(
      t.Object({ Content64Encoded: t.Optional(t.String({ example: 'JFOJAOJF=' })) }),
    ),
    Id: t.Optional(t.String({ example: 'P45IHFA' })),
    Title: t.Optional(t.String({ example: 'Facture décembre' })),
  }),
  getSpacesBySpaceIdEmployeesParams: t.Object({ spaceId: t.String({ example: 'P156HUFHA476' }) }),
  getSpacesBySpaceIdEmployeesQuery: t.Object({
    SSNumber: t.Optional(t.String()),
    EmployeeNumber: t.Optional(t.String()),
    WithContractingPartner: t.Optional(t.String()),
  }),
  getSpacesBySpaceIdEmployeesResponse200: t.Array(EmployeeSchema),
  getSpacesBySpaceIdEmployeesAllParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdEmployeesAllQuery: t.Object({
    SSNumber: t.Optional(t.String()),
    EmployeeNumber: t.Optional(t.String()),
    WithContractingPartner: t.Optional(t.String()),
  }),
  getSpacesBySpaceIdEmployeesAllResponse200: t.Array(EmployeeSchema),
  getSpacesBySpaceIdEmployersParams: t.Object({ spaceId: t.String({ example: 'P156HUFHA476' }) }),
  getSpacesBySpaceIdEmployersQuery: t.Object({
    EmployeeNumber: t.Optional(t.String()),
    WithContractingPartner: t.Optional(t.String()),
  }),
  getSpacesBySpaceIdEmployersResponse200: t.Array(EmployeeSchema),
  getSpacesBySpaceIdEmployersAllParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdEmployersAllQuery: t.Object({
    EmployeeNumber: t.Optional(t.String()),
    WithContractingPartner: t.Optional(t.String()),
  }),
  getSpacesBySpaceIdEmployersAllResponse200: t.Array(EmployeeSchema),
  getSpacesBySpaceIdExtendParams: t.Object({ spaceId: t.String({ example: 'P156HUFHA476' }) }),
  getSpacesBySpaceIdExtendResponse200: t.Object({
    Extend: t.Optional(t.Object({}, { example: { test: 'test' } })),
    Id: t.Optional(t.String({ example: 'P12345' })),
    ModificationDate: t.Optional(t.String({ example: '20190325125042' })),
    Name: t.Optional(t.String({ example: 'Mon Entreprise' })),
    Type: t.Optional(
      t.UnionEnum(['private', 'enterprise', 'company', 'association'], {
        example: 'company',
        default: undefined,
      }),
    ),
  }),
  postSpacesBySpaceIdExtendParams: t.Object({ spaceId: t.String({ example: 'P156HUFHA476' }) }),
  postSpacesBySpaceIdExtendBody: t.Object({}),
  postSpacesBySpaceIdExtendResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'P1234' })),
  }),
  getSpacesBySpaceIdFoldersParams: t.Object({ spaceId: t.String({ example: 'P156HUFHA476' }) }),
  getSpacesBySpaceIdFoldersQuery: t.Object({
    Name: t.Optional(t.String({ example: 'Secrétariat juridique' })),
    Keywords: t.Optional(t.String({ example: 'juridique' })),
    RootFolders: t.Optional(t.Literal('all', { example: 'all' })),
    Range: t.Optional(t.String({ example: '10-19' })),
    Class: t.Optional(t.String({ example: 'social' })),
  }),
  getSpacesBySpaceIdFoldersResponse200: t.Array(FolderSchema),
  getSpacesBySpaceIdFoldersAllParams: t.Object({ spaceId: t.String({ example: 'P156HUFHA476' }) }),
  getSpacesBySpaceIdFoldersAllQuery: t.Object({
    Name: t.Optional(t.String({ example: 'Secrétariat juridique' })),
    Range: t.Optional(t.String({ example: '10-19' })),
    Keywords: t.Optional(t.String({ example: 'juridique' })),
    Class: t.Optional(t.String({ example: 'social' })),
  }),
  getSpacesBySpaceIdFoldersAllResponse200: t.Array(FolderSchema),
  deleteSpacesBySpaceIdFoldersByFolderIdBankStatementsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdBankStatementsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdBankStatementsByDocumentIdBody: t.Object({
    Balance: t.Optional(t.Number({ format: 'number', example: 1352.63 })),
    Number: t.Optional(t.Number({ format: 'string', example: '10015848' })),
    StatementDate: t.Optional(t.String({ example: '20160801' })),
  }),
  deleteSpacesBySpaceIdFoldersByFolderIdContractualDocumentsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdContractualDocumentsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdContractualDocumentsByDocumentIdBody: t.Object({
    Amount: t.Optional(t.String({ example: '1001.36' })),
    Designation: t.Optional(t.String({ example: 'contrat client' })),
    Reference: t.Optional(t.String({ example: '151465AFHIA' })),
    StartDate: t.Optional(t.String({ example: '20181128' })),
    Type: t.Optional(
      t.UnionEnum(
        [
          'contract',
          'engagement-letter',
          'amendment',
          'purchase-order',
          'delivery-order',
          'quotation',
          'other',
        ],
        { example: 'quotation', default: undefined },
      ),
    ),
  }),
  deleteSpacesBySpaceIdFoldersByFolderIdCorporateTaxDeclarationsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdCorporateTaxDeclarationsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdCorporateTaxDeclarationsByDocumentIdBody: t.Object({
    Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    DeclarationDate: t.Optional(t.String({ example: '20160801' })),
    Order: t.Optional(
      t.UnionEnum(['1st advance', '2nd advance', '3rd advance', '4th advance', 'regularization'], {
        example: '1st advance',
        default: undefined,
      }),
    ),
    Rate: t.Optional(t.Number({ format: 'float', example: 10.63 })),
    TaxBase: t.Optional(t.Number({ format: 'float', example: 123.36 })),
  }),
  deleteSpacesBySpaceIdFoldersByFolderIdExpenseProofsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdExpenseProofsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdExpenseProofsByDocumentIdBody: t.Object({
    Account: t.Optional(
      t.UnionEnum(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES'], {
        example: 'CAB',
        default: undefined,
      }),
    ),
    ArchivalDate: t.Optional(t.String({ example: 20211231 })),
    BeforeVAT: t.Optional(t.Number({ example: 1000 })),
    ExpenseDate: t.Optional(t.String({ example: '20200202' })),
    ExpenseReportId: t.Optional(t.String({ example: 'PFOIAHF874984' })),
    Provider: t.Optional(t.String({ example: 'G7' })),
    Reason: t.Optional(t.String({ example: 'taxi' })),
    Status: t.Optional(t.UnionEnum(['R', 'V', 'W'], { example: 'R', default: undefined })),
    VAT: t.Optional(t.Number({ example: 19.5 })),
  }),
  deleteSpacesBySpaceIdFoldersByFolderIdExpenseReportsByExpenseReportIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    expenseReportId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdExpenseReportsByExpenseReportIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    expenseReportId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdExpenseReportsByExpenseReportIdBody: t.Object({
    BeforeVAT: t.Optional(t.Number({ example: 1000 })),
    ExpenseDate: t.Optional(t.String({ example: '20200202' })),
    InclVAT: t.Optional(t.Number({ example: 1200 })),
    ProcessingDate: t.Optional(t.String({ example: '20200203' })),
    VAT: t.Optional(t.Number({ example: 19.5 })),
  }),
  deleteSpacesBySpaceIdFoldersByFolderIdInvoicesByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdInvoicesByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdInvoicesByDocumentIdBody: t.Object({
    BeforeVAT: t.Optional(t.Number({ example: 1000 })),
    DueDate: t.Optional(t.String({ example: 20190130 })),
    InclVAT: t.Optional(t.Number({ example: 1200 })),
    InvoiceDate: t.Optional(t.String({ example: '20200202' })),
    Number: t.Optional(t.String({ example: '036459879874' })),
    PaymentDate: t.Optional(t.String({ example: 20190131 })),
    Type: t.Optional(
      t.UnionEnum(
        [
          'commercial-invoice',
          'credit-note',
          'amending-invoice',
          'self-billing',
          'credit-self-billing',
          'down-payment-invoice',
          'informations-invoice',
        ],
        { example: 'commercial-invoice', default: undefined },
      ),
    ),
    VAT: t.Optional(t.Number({ example: 19.5 })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdNominativeSocialDeclarationsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdNominativeSocialDeclarationsByDocumentIdResponse200:
    t.Intersect([
      PayrollSchema,
      t.Object({ PayrollId: t.Optional(t.String({ example: 'PJOFAP2089' })) }),
    ]),
  deleteSpacesBySpaceIdFoldersByFolderIdOtherTaxesByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdOtherTaxesByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdOtherTaxesByDocumentIdBody: t.Object({
    Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    DeclarationDate: t.Optional(t.String({ example: '20160801' })),
    Reference: t.Optional(t.String({ example: 'décla CFE' })),
  }),
  deleteSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdBody: t.Object({
    Begin: t.Optional(t.String({ example: '20160801' })),
    EmployeeContributions: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
    EmployerContributions: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    End: t.Optional(t.String({ example: '20160831' })),
    NetAmount: t.Optional(t.Number({ format: 'float', example: 1005.63 })),
    TotalGrossAmount: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
  }),
  postSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdRefreshParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdRefreshResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  deleteSpacesBySpaceIdFoldersByFolderIdPayslipsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdPayslipsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdPayslipsByDocumentIdBody: t.Object({
    Begin: t.Optional(t.String({ example: '20160801' })),
    EmployeeContributions: t.Optional(t.Number({ format: 'float', example: 2000.5 })),
    EmployerContributions: t.Optional(t.Number({ format: 'float', example: 400.5 })),
    End: t.Optional(t.String({ example: '20160831' })),
    FixedGrossAmount: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
    NetAmount: t.Optional(t.Number({ format: 'float', example: 1005.63 })),
    TotalGrossAmount: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
    Vacation: t.Optional(t.Number({ format: 'float', example: 20.5 })),
    VariableGrossAmount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
  }),
  deleteSpacesBySpaceIdFoldersByFolderIdSocialContractsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdSocialContractsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdSocialContractsByDocumentIdBody: t.Object({
    ContractDate: t.Optional(t.String({ example: '20190202' })),
    ContractDuration: t.Optional(t.String({ example: '6 mois' })),
    ContractualChange: t.Optional(t.String({ example: 'augmentation' })),
    Position: t.Optional(t.String({ example: 'cadre' })),
    WageDevelopments: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
  }),
  deleteSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsByDocumentIdBody: t.Object({
    Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    DeclarationDate: t.Optional(t.String({ example: '20160801' })),
  }),
  deleteSpacesBySpaceIdFoldersByFolderIdVatDeclarationsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdVatDeclarationsByDocumentIdParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdVatDeclarationsByDocumentIdBody: t.Object({
    Begin: t.Optional(t.String({ example: '20160801' })),
    CollectedVAT: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
    CreditVAT: t.Optional(t.Number({ format: 'float', example: 400.5 })),
    DeductibleVAT: t.Optional(t.Number({ format: 'float', example: 20.5 })),
    End: t.Optional(t.String({ example: '20160831' })),
    ExemptTurnover: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    Number: t.Optional(t.String({ example: '153126' })),
    PayableVAT: t.Optional(t.Number({ format: 'float', example: 2000.5 })),
    TaxableTurnover: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdParams: t.Object({
    folderId: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdResponse200: t.Intersect([
    FolderSchema,
    t.Object({ Id: t.Optional(t.String({ example: 'T45IHFA' })) }),
    t.Object({ ModificationDate: t.Optional(t.String({ example: '20190325125042' })) }),
  ]),
  patchSpacesBySpaceIdFoldersByFolderIdParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
  }),
  deleteSpacesBySpaceIdFoldersByFolderIdAccountingYearParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdAccountingYearParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdAccountingYearBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Comment: t.Optional(t.String({ example: 'ogm of the company' })),
    End: t.Optional(t.String({ example: '20181231' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    NetIncome: t.Optional(t.Number({ example: 52634.36 })),
    NetPosition: t.Optional(t.Number({ example: 14580.36 })),
    Start: t.Optional(t.String({ example: '20180101' })),
    Tax: t.Optional(t.Number({ example: 45698.36 })),
    TaxableIncome: t.Optional(t.Number({ example: 869523.36 })),
    Turnover: t.Optional(t.Number({ example: 1025.36 })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdAccountingsParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdAccountingsQuery: t.Object({
    Date: t.Optional(t.String({ example: '20160321,null' })),
    FolderDate: t.Optional(t.String({ example: '20180306,null' })),
    Title: t.Optional(t.String({ example: 'Accounting' })),
    Workbook: t.Optional(t.String({ example: 'Accounting' })),
    Class: t.Optional(t.String({ example: 'Invoice' })),
    AccountedOn: t.Optional(t.String({ example: '20180201,null' })),
    WithFolders: t.Optional(t.String({ example: 'yes' })),
    Range: t.Optional(t.String({ example: '10-19' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdAccountingsResponse200: t.Array(AccountingSchema),
  getSpacesBySpaceIdFoldersByFolderIdAccountingsJournalParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdAccountingsJournalQuery: t.Object({
    DeliveryDate: t.Optional(t.String({ example: '20191123082536,null' })),
    AccountingDate: t.Optional(t.String({ example: '20170215,null' })),
    Number: t.Optional(t.Integer({ maximum: 9007199254740991, example: '12,17' })),
    Workbook: t.Optional(t.String({ example: 'cashwoucher' })),
    YearMonth: t.Optional(t.String({ example: '201802' })),
    Class: t.Optional(t.String({ example: 'invoice' })),
    Code: t.Optional(t.String({ example: 'delivered' })),
    TargetFolderName: t.Optional(t.String({ example: 'Exercice*' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdAccountingsJournalResponse200: t.Array(
    t.Object({
      AccountingDate: t.Optional(t.String({ example: '20181123' })),
      AccountingDocumentId: t.Optional(t.String({ example: 'P0I4UIBH91' })),
      Class: t.Optional(t.String({ example: 'invoice' })),
      Code: t.Optional(t.String({ example: 'delivered' })),
      DeliveryDate: t.Optional(t.String({ example: '20181123082356' })),
      Id: t.Optional(t.String({ example: 'PJDAKAZ9299' })),
      Number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12 })),
      TargetFolder: t.Optional(
        t.Object({
          Id: t.Optional(t.String({ example: 'P90742HB' })),
          Name: t.Optional(t.String({ example: 'Exercice clos le' })),
        }),
      ),
      Workbook: t.Optional(
        t.UnionEnum(
          [
            'customer',
            'provider',
            'bank',
            'cashWoucher',
            'fiscal',
            'insurance',
            'social',
            'other',
            'permanent',
          ],
          { example: 'fiscal', default: undefined },
        ),
      ),
      YearMonth: t.Optional(t.String({ example: '201811' })),
    }),
  ),
  getSpacesBySpaceIdFoldersByFolderIdBankParams: t.Object({
    folderId: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdBankResponse200: BankSchema,
  deleteSpacesBySpaceIdFoldersByFolderIdBankParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdBankParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdBankBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Comment: t.Optional(t.String({ example: 'pieces company' })),
    ContractReference: t.Optional(t.String({ example: '13587449420F' })),
    Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
    End: t.Optional(t.String({ example: '20190101' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    Start: t.Optional(t.String({ example: '20180630' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdBankStatementsParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdBankStatementsQuery: t.Object({
    Date: t.Optional(t.String({ example: '20160321, null' })),
    Number: t.Optional(t.String({ example: '201603' })),
    Range: t.Optional(t.String({ example: '10-19' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdBankStatementsResponse200: t.Array(BankStatementSchema),
  postSpacesBySpaceIdFoldersByFolderIdBankStatementsParams: t.Object({
    folderId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdBankStatementsBody: t.Union([
    t.Object({
      Balance: t.Optional(t.Number({ format: 'number', example: 1352.63 })),
      DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
      Number: t.Optional(t.Number({ format: 'string', example: '10015848' })),
      StatementDate: t.Optional(t.String({ example: '20160801' })),
    }),
    t.Object({
      Accounting: t.Optional(
        t.Object({
          AccountedOn: t.Optional(t.String({ example: '20181202' })),
          Workbook: t.Optional(
            t.UnionEnum(
              [
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ],
              { example: 'fiscal', default: undefined },
            ),
          ),
          YearMonth: t.Optional(t.String({ example: 201902 })),
        }),
      ),
      Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
      Balance: t.Optional(t.Number({ format: 'number', example: 1352.63 })),
      Code: t.Optional(t.String({ example: 'COD' })),
      Comment: t.Optional(t.String({ example: 'my document' })),
      Date: t.Optional(t.String({ example: '20161203' })),
      File: t.Optional(
        t.Object({
          Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
          Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
        }),
      ),
      Number: t.Optional(t.Number({ format: 'string', example: '10015848' })),
      StatementDate: t.Optional(t.String({ example: '20160801' })),
      Title: t.Optional(t.String({ example: 'Facture décembre' })),
    }),
  ]),
  postSpacesBySpaceIdFoldersByFolderIdBankStatementsResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdCollectiveDecisionParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdCollectiveDecisionBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Comment: t.Optional(t.String({ example: 'ogm of the company' })),
    Date: t.Optional(t.String({ example: '20180202' })),
    DividendDistributions: t.Optional(t.Number({ example: 1025.36 })),
    DividendDistributionsDate: t.Optional(t.String({ example: '20180203' })),
    Event: t.Optional(
      t.UnionEnum(
        [
          'EGM',
          'CGM',
          'OGM',
          'ConstituentAssembly',
          'SolePartner',
          'OtherEvent',
          'Other',
          'Office',
          'ExecutiveCommittee',
          'Consulting',
          'Board',
          'PartnersMeeting',
        ],
        {
          example: 'EGM',
          description:
            "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
          default: undefined,
        },
      ),
    ),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
  }),
  getSpacesBySpaceIdFoldersByFolderIdCommonFoldersParams: t.Object({
    folderId: t.String({ example: 'P15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdCommonFoldersQuery: t.Object({
    Name: t.Optional(t.String({ example: 'Folder one' })),
    Keywords: t.Optional(t.String({ example: 'juridique' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdCommonFoldersResponse200: t.Array(FolderSchema),
  postSpacesBySpaceIdFoldersByFolderIdCommonFoldersParams: t.Object({
    folderId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdCommonFoldersBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    ArchivalDate: t.Optional(t.String({ example: '20160203' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    Name: t.Optional(t.String({ example: 'Dupond' })),
    Rights: t.Optional(t.Boolean({ example: true })),
  }),
  postSpacesBySpaceIdFoldersByFolderIdCommonFoldersResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdCommonFoldersAllParams: t.Object({
    folderId: t.String({ example: 'P15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdCommonFoldersAllQuery: t.Object({
    Name: t.Optional(t.String({ example: 'Folder one' })),
    Keywords: t.Optional(t.String({ example: 'juridique' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdCommonFoldersAllResponse200: t.Array(FolderSchema),
  getSpacesBySpaceIdFoldersByFolderIdContractingPartnerParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdContractingPartnerResponse200: t.Array(
    t.Object({
      Class: t.Optional(
        t.UnionEnum(['CompanyEntity', 'Person'], { example: 'Person', default: undefined }),
      ),
      Id: t.Optional(t.String({ example: 'P12345' })),
      Role: t.Optional(t.String({ example: 'employee' })),
    }),
  ),
  getSpacesBySpaceIdFoldersByFolderIdContractingPartnerSpaceParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdContractingPartnerSpaceResponse200: t.Array(
    t.Object({
      Class: t.Optional(
        t.UnionEnum(['CompanyEntity', 'Person'], { example: 'Person', default: undefined }),
      ),
      Id: t.Optional(t.String({ example: 'P12345' })),
      Role: t.Optional(t.String({ example: 'employee' })),
    }),
  ),
  getSpacesBySpaceIdFoldersByFolderIdContractualDocumentsParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdContractualDocumentsQuery: t.Object({
    Date: t.Optional(t.String({ example: '20160321,null' })),
    FolderDate: t.Optional(t.String({ example: '20180306,null' })),
    Type: t.Optional(
      t.UnionEnum(
        [
          'contract',
          'engagement-letter',
          'amendment',
          'purchase-order',
          'delivery-order',
          'quotation',
          'other',
        ],
        { example: 'amendment', default: undefined },
      ),
    ),
    Range: t.Optional(t.String({ example: '10-19' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdContractualDocumentsResponse200:
    t.Array(ContractualDocumentSchema),
  postSpacesBySpaceIdFoldersByFolderIdContractualDocumentsParams: t.Object({
    folderId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdContractualDocumentsBody: t.Union([
    t.Object({
      Amount: t.Optional(t.String({ example: '1001.36' })),
      Designation: t.Optional(t.String({ example: 'contrat client' })),
      DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
      Reference: t.Optional(t.String({ example: '151465AFHIA' })),
      StartDate: t.Optional(t.String({ example: '20181128' })),
      Type: t.Optional(
        t.UnionEnum(
          [
            'contract',
            'engagement-letter',
            'amendment',
            'purchase-order',
            'delivery-order',
            'quotation',
            'other',
          ],
          { example: 'quotation', default: undefined },
        ),
      ),
    }),
    t.Object({
      Accounting: t.Optional(
        t.Object({
          AccountedOn: t.Optional(t.String({ example: '20181202' })),
          Workbook: t.Optional(
            t.UnionEnum(
              [
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ],
              { example: 'fiscal', default: undefined },
            ),
          ),
          YearMonth: t.Optional(t.String({ example: 201902 })),
        }),
      ),
      Amount: t.Optional(t.String({ example: '1001.36' })),
      Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
      Code: t.Optional(t.String({ example: 'COD' })),
      Comment: t.Optional(t.String({ example: 'my document' })),
      Date: t.Optional(t.String({ example: '20161203' })),
      Designation: t.Optional(t.String({ example: 'contrat client' })),
      File: t.Optional(
        t.Object({
          Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
          Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
        }),
      ),
      Reference: t.Optional(t.String({ example: '151465AFHIA' })),
      StartDate: t.Optional(t.String({ example: '20181128' })),
      Title: t.Optional(t.String({ example: 'Facture décembre' })),
      Type: t.Optional(
        t.UnionEnum(
          [
            'contract',
            'engagement-letter',
            'amendment',
            'purchase-order',
            'delivery-order',
            'quotation',
            'other',
          ],
          { example: 'quotation', default: undefined },
        ),
      ),
    }),
  ]),
  postSpacesBySpaceIdFoldersByFolderIdContractualDocumentsResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdContractualRelationshipParams: t.Object({
    folderId: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdContractualRelationshipResponse200:
    ContractualRelationshipSchema,
  getSpacesBySpaceIdFoldersByFolderIdCoporateTaxDeclarationsParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdCoporateTaxDeclarationsQuery: t.Object({
    Date: t.Optional(t.String({ example: '20160321, null' })),
    Range: t.Optional(t.String({ example: '10-19' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdCoporateTaxDeclarationsResponse200: t.Array(
    CorporateTaxDeclarationSchema,
  ),
  postSpacesBySpaceIdFoldersByFolderIdCoporateTaxDeclarationsParams: t.Object({
    folderId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdCoporateTaxDeclarationsBody: t.Union([
    t.Object({
      Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
      DeclarationDate: t.Optional(t.String({ example: '20160801' })),
      DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
      Order: t.Optional(
        t.UnionEnum(
          ['1st advance', '2nd advance', '3rd advance', '4th advance', 'regularization'],
          { example: '1st advance', default: undefined },
        ),
      ),
      Rate: t.Optional(t.Number({ format: 'float', example: 10.63 })),
      TaxBase: t.Optional(t.Number({ format: 'float', example: 123.36 })),
    }),
    t.Object({
      Accounting: t.Optional(
        t.Object({
          AccountedOn: t.Optional(t.String({ example: '20181202' })),
          Workbook: t.Optional(
            t.UnionEnum(
              [
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ],
              { example: 'fiscal', default: undefined },
            ),
          ),
          YearMonth: t.Optional(t.String({ example: 201902 })),
        }),
      ),
      Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
      Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
      Code: t.Optional(t.String({ example: 'COD' })),
      Comment: t.Optional(t.String({ example: 'my document' })),
      Date: t.Optional(t.String({ example: '20161203' })),
      DeclarationDate: t.Optional(t.String({ example: '20160801' })),
      File: t.Optional(
        t.Object({
          Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
          Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
        }),
      ),
      Order: t.Optional(
        t.UnionEnum(
          ['1st advance', '2nd advance', '3rd advance', '4th advance', 'regularization'],
          { example: '1st advance', default: undefined },
        ),
      ),
      Rate: t.Optional(t.Number({ format: 'float', example: 10.63 })),
      TaxBase: t.Optional(t.Number({ format: 'float', example: 123.36 })),
      Title: t.Optional(t.String({ example: 'Facture décembre' })),
    }),
  ]),
  postSpacesBySpaceIdFoldersByFolderIdCoporateTaxDeclarationsResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdCustomerParams: t.Object({
    folderId: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdCustomerResponse200: t.Intersect([
    CustomerSchema,
    t.Object({
      Actors: t.Optional(
        t.Array(
          t.Object({
            Active: t.Optional(t.String({ example: 'no' })),
            IsAdmin: t.Optional(t.String({ example: 'yes' })),
            MemberId: t.Optional(t.String({ example: 'P12345' })),
            Name: t.Optional(t.String({ example: 'Antoine Dupond' })),
            Role: t.Optional(t.String({ example: 'collaborator' })),
          }),
        ),
      ),
      ClientSpaceId: t.Optional(t.String({ example: 'PDHIADHIA' })),
      PortfolioId: t.Optional(t.String({ example: 'PJFAIOJFR' })),
      SecondaryPortfolioIds: t.Optional(t.Array(t.String({ example: 'PJFAIOJFR' }))),
    }),
  ]),
  deleteSpacesBySpaceIdFoldersByFolderIdCustomerParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdCustomerParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdCustomerBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Comment: t.Optional(t.String({ example: 'pieces company' })),
    CustomerNumber: t.Optional(t.String({ example: '13587449420F' })),
    Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
    End: t.Optional(t.String({ example: '20190101' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    KeepOld: t.Optional(t.Boolean({ example: true })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    PortfolioId: t.Optional(t.String({ example: 'T1OJFOAZ7449420F' })),
    SecondaryPortfolioId: t.Optional(t.String({ example: 'T1OJFOAZ7449420F' })),
    Start: t.Optional(t.String({ example: '20180630' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdDeliveriesJournalParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdDeliveriesJournalQuery: t.Object({
    DeliveryDate: t.Optional(t.String({ example: '20191123082536,null' })),
    AccountingDate: t.Optional(t.String({ example: '20170215,null' })),
    Number: t.Optional(t.Integer({ maximum: 9007199254740991, example: '12,17' })),
    Class: t.Optional(t.String({ example: 'invoice' })),
    TargetFolderName: t.Optional(t.String({ example: 'Exercice*' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdDeliveriesJournalResponse200: t.Array(
    t.Object({
      Author: t.Optional(t.String({ example: 'Dupond' })),
      Class: t.Optional(t.String({ example: 'invoice' })),
      DeleteDate: t.Optional(t.String({ example: '20220223' })),
      DeliveryDate: t.Optional(t.String({ example: '20181123082356' })),
      Id: t.Optional(t.String({ example: 'PJDAKAZ9299' })),
      Number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12 })),
      TargetFolder: t.Optional(
        t.Object({
          Id: t.Optional(t.String({ example: 'P90742HB' })),
          Name: t.Optional(t.String({ example: 'Exercice clos le' })),
        }),
      ),
    }),
  ),
  getSpacesBySpaceIdFoldersByFolderIdDocumentsParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdDocumentsQuery: t.Object({
    Date: t.Optional(t.String({ example: '20160321,null' })),
    Title: t.Optional(t.String({ example: 'Facture EDF' })),
    FolderDate: t.Optional(t.String({ example: '20180306,null' })),
    Class: t.Optional(t.String({ example: 'Contract' })),
    Range: t.Optional(t.String({ example: '10-19' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdDocumentsResponse200: t.Array(DocumentSchema),
  postSpacesBySpaceIdFoldersByFolderIdDocumentsParams: t.Object({
    folderId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdDocumentsBody: t.Union([
    t.Object({ DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })) }),
    t.Object({
      Accounting: t.Optional(
        t.Object({
          AccountedOn: t.Optional(t.String({ example: '20181202' })),
          Workbook: t.Optional(
            t.UnionEnum(
              [
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ],
              { example: 'fiscal', default: undefined },
            ),
          ),
          YearMonth: t.Optional(t.String({ example: 201902 })),
        }),
      ),
      Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
      Code: t.Optional(t.String({ example: 'COD' })),
      Comment: t.Optional(t.String({ example: 'my document' })),
      Date: t.Optional(t.String({ example: '20161203' })),
      File: t.Optional(
        t.Object({
          Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
          Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
        }),
      ),
      Title: t.Optional(t.String({ example: 'Facture décembre' })),
    }),
  ]),
  postSpacesBySpaceIdFoldersByFolderIdDocumentsResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'P1234' })),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdDocumentsByDocumentIdDetachParams: t.Object({
    folderId: t.String({ example: 'P18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
    documentId: t.String({ example: 'PJOFJAFA8Y' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdEmployeeParams: t.Object({
    folderId: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdEmployeeResponse200: EmployeeSchema,
  deleteSpacesBySpaceIdFoldersByFolderIdEmployeeParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdEmployeeParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdEmployeeBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Comment: t.Optional(t.String({ example: 'pieces company' })),
    ContractType: t.Optional(t.String({ example: '01' })),
    EmployeeNumber: t.Optional(t.String({ example: '13587FAZCD420F' })),
    End: t.Optional(t.String({ example: '20190101' })),
    Function: t.Optional(t.String({ example: 'commercial' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    PostalMail: t.Optional(t.Boolean({ example: true })),
    SSNumber: t.Optional(t.String({ example: '1542012365985215' })),
    Start: t.Optional(t.String({ example: '20180630' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdExpenseProofsParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdExpenseProofsQuery: t.Object({
    Date: t.Optional(t.String({ example: '20160321,null' })),
    FolderDate: t.Optional(t.String({ example: '20180306,null' })),
    Status: t.Optional(t.UnionEnum(['R', 'W', 'V'], { example: 'R', default: undefined })),
    NoExpenseReport: t.Optional(t.Boolean({ example: '1' })),
    Range: t.Optional(t.String({ example: '10-19' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdExpenseProofsResponse200: t.Array(ExpenseProofSchema),
  postSpacesBySpaceIdFoldersByFolderIdExpenseProofsParams: t.Object({
    folderId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdExpenseProofsBody: t.Union([
    t.Object({
      Account: t.Optional(
        t.UnionEnum(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES'], {
          example: 'CAB',
          default: undefined,
        }),
      ),
      ArchivalDate: t.Optional(t.String({ example: 20211231 })),
      BeforeVAT: t.Optional(t.Number({ example: 1000 })),
      DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
      ExpenseDate: t.Optional(t.String({ example: '20200202' })),
      ExpenseReportId: t.Optional(t.String({ example: 'PFOIAHF874984' })),
      Provider: t.Optional(t.String({ example: 'G7' })),
      Reason: t.Optional(t.String({ example: 'taxi' })),
      Status: t.Optional(t.UnionEnum(['R', 'V', 'W'], { example: 'R', default: undefined })),
      VAT: t.Optional(t.Number({ example: 19.5 })),
    }),
    t.Object({
      Account: t.Optional(
        t.UnionEnum(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES'], {
          example: 'CAB',
          default: undefined,
        }),
      ),
      Accounting: t.Optional(
        t.Object({
          AccountedOn: t.Optional(t.String({ example: '20181202' })),
          Workbook: t.Optional(
            t.UnionEnum(
              [
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ],
              { example: 'fiscal', default: undefined },
            ),
          ),
          YearMonth: t.Optional(t.String({ example: 201902 })),
        }),
      ),
      ArchivalDate: t.Optional(t.String({ example: 20211231 })),
      Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
      BeforeVAT: t.Optional(t.Number({ example: 1000 })),
      Code: t.Optional(t.String({ example: 'COD' })),
      Comment: t.Optional(t.String({ example: 'my document' })),
      Date: t.Optional(t.String({ example: '20161203' })),
      ExpenseDate: t.Optional(t.String({ example: '20200202' })),
      ExpenseReportId: t.Optional(t.String({ example: 'PFOIAHF874984' })),
      File: t.Optional(
        t.Object({
          Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
          Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
        }),
      ),
      Provider: t.Optional(t.String({ example: 'G7' })),
      Reason: t.Optional(t.String({ example: 'taxi' })),
      Status: t.Optional(t.UnionEnum(['R', 'V', 'W'], { example: 'R', default: undefined })),
      Title: t.Optional(t.String({ example: 'Facture décembre' })),
      VAT: t.Optional(t.Number({ example: 19.5 })),
    }),
  ]),
  postSpacesBySpaceIdFoldersByFolderIdExpenseProofsResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdExpenseReportsParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdExpenseReportsQuery: t.Object({
    Date: t.Optional(t.String({ example: '20160321,null' })),
    FolderDate: t.Optional(t.String({ example: '20180306,null' })),
    WithExtend: t.Optional(t.UnionEnum(['true', 'false'], { example: 'true', default: undefined })),
    Range: t.Optional(t.String({ example: '10-19' })),
    ProcessingDate: t.Optional(t.String({ example: '20180526,null' })),
    ExpenseDate: t.Optional(t.Unknown()),
    SortOrder: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    SortName: t.Optional(
      t.UnionEnum(['ExpenseDate', 'InclVAT', 'Title'], {
        example: 'ExpenseDate',
        default: undefined,
      }),
    ),
  }),
  getSpacesBySpaceIdFoldersByFolderIdExpenseReportsResponse200: t.Array(ExpenseReportSchema),
  postSpacesBySpaceIdFoldersByFolderIdExpenseReportsParams: t.Object({
    folderId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdExpenseReportsBody: t.Union([
    t.Object({
      BeforeVAT: t.Optional(t.Number({ example: 1000 })),
      Date: t.Optional(t.String({ example: '20161203' })),
      DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
      ExpenseDate: t.Optional(t.String({ example: '20200202' })),
      InclVAT: t.Optional(t.Number({ example: 1200 })),
      ProcessingDate: t.Optional(t.String({ example: '20200203' })),
      VAT: t.Optional(t.Number({ example: 19.5 })),
    }),
    t.Object({
      Accounting: t.Optional(
        t.Object({
          AccountedOn: t.Optional(t.String({ example: '20181202' })),
          Workbook: t.Optional(
            t.UnionEnum(
              [
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ],
              { example: 'fiscal', default: undefined },
            ),
          ),
          YearMonth: t.Optional(t.String({ example: 201902 })),
        }),
      ),
      Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
      BeforeVAT: t.Optional(t.Number({ example: 1000 })),
      Code: t.Optional(t.String({ example: 'COD' })),
      Comment: t.Optional(t.String({ example: 'my document' })),
      Date: t.Optional(t.String({ example: '20161203' })),
      ExpenseDate: t.Optional(t.String({ example: '20200202' })),
      File: t.Optional(
        t.Object({
          Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
          Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
        }),
      ),
      InclVAT: t.Optional(t.Number({ example: 1200 })),
      ProcessingDate: t.Optional(t.String({ example: '20200203' })),
      Title: t.Optional(t.String({ example: 'Facture décembre' })),
      VAT: t.Optional(t.Number({ example: 19.5 })),
    }),
  ]),
  postSpacesBySpaceIdFoldersByFolderIdExpenseReportsResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdExpenseReportsByExpenseReportIdExpenseProofsParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
    expenseReportId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdExpenseReportsByExpenseReportIdExpenseProofsQuery: t.Object({
    Date: t.Optional(t.String({ example: '20160321' })),
    Status: t.Optional(t.UnionEnum(['R', 'W', 'V'], { example: 'R', default: undefined })),
    FolderDate: t.Optional(t.String({ example: 20180202000000 })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdExpenseReportsByExpenseReportIdExpenseProofsResponse200:
    t.Array(ExpenseProofSchema),
  getSpacesBySpaceIdFoldersByFolderIdInsuranceParams: t.Object({
    folderId: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdInsuranceResponse200: InsuranceSchema,
  deleteSpacesBySpaceIdFoldersByFolderIdInsuranceParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdInsuranceParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdInsuranceBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Comment: t.Optional(t.String({ example: 'pieces company' })),
    CustomerNumber: t.Optional(t.String({ example: '13587449420F' })),
    Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
    End: t.Optional(t.String({ example: '20190101' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    PolicyNumber: t.Optional(t.String({ example: '1358' })),
    Start: t.Optional(t.String({ example: '20180630' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdInvoicesParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdInvoicesQuery: t.Object({
    Title: t.Optional(t.String({ example: 'factrure' })),
    Date: t.Optional(t.String({ example: '20160321,null' })),
    Number: t.Optional(t.String({ example: 23585 })),
    InclVAT: t.Optional(t.Number({ example: '100.50,123.69' })),
    BeforeVAT: t.Optional(t.Number({ example: '102.50,123.69' })),
    DueDate: t.Optional(t.String({ example: '20201231,20211231' })),
    PaymentDate: t.Optional(t.String({ example: '20201201,20211201' })),
    InvoiceDate: t.Optional(t.String({ example: '20201201' })),
    FolderDate: t.Optional(t.String({ example: '20180306,null' })),
    AccountedOn: t.Optional(t.String({ example: '20220101' })),
    WithExtend: t.Optional(t.String({ example: '202102,null' })),
    Extend: t.Optional(
      t.String({
        example:
          '[{"Name":"field1","Equals":"test"},{"Name":"field2","Start":"20180101"},{"Name":"field3","End":"20190101"}]',
      }),
    ),
    Range: t.Optional(t.String({ example: '10-19' })),
    SortOrder: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'asc', default: undefined })),
    SortName: t.Optional(
      t.UnionEnum(['DueDate', 'PaymentDate', 'InvoiceDate', 'InclVAT', 'Contracting', 'Title'], {
        example: 'PaymentDate',
        default: undefined,
      }),
    ),
  }),
  getSpacesBySpaceIdFoldersByFolderIdInvoicesResponse200: t.Array(InvoiceSchema),
  postSpacesBySpaceIdFoldersByFolderIdInvoicesParams: t.Object({
    folderId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdInvoicesBody: t.Union([
    t.Object({
      BeforeVAT: t.Optional(t.Number({ example: 1000 })),
      Date: t.Optional(t.String({ example: '20161203' })),
      DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
      DueDate: t.Optional(t.String({ example: 20190130 })),
      InclVAT: t.Optional(t.Number({ example: 1200 })),
      InvoiceDate: t.Optional(t.String({ example: '20200202' })),
      Number: t.Optional(t.String({ example: '036459879874' })),
      PaymentDate: t.Optional(t.String({ example: 20190131 })),
      Type: t.Optional(
        t.UnionEnum(
          [
            'commercial-invoice',
            'credit-note',
            'amending-invoice',
            'self-billing',
            'credit-self-billing',
            'down-payment-invoice',
            'informations-invoice',
          ],
          { example: 'commercial-invoice', default: undefined },
        ),
      ),
      VAT: t.Optional(t.Number({ example: 19.5 })),
    }),
    t.Object({
      Accounting: t.Optional(
        t.Object({
          AccountedOn: t.Optional(t.String({ example: '20181202' })),
          Workbook: t.Optional(
            t.UnionEnum(
              [
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ],
              { example: 'fiscal', default: undefined },
            ),
          ),
          YearMonth: t.Optional(t.String({ example: 201902 })),
        }),
      ),
      Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
      BeforeVAT: t.Optional(t.Number({ example: 1000 })),
      Code: t.Optional(t.String({ example: 'COD' })),
      Comment: t.Optional(t.String({ example: 'my document' })),
      Date: t.Optional(t.String({ example: '20161203' })),
      DueDate: t.Optional(t.String({ example: 20190130 })),
      File: t.Optional(
        t.Object({
          Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
          Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
        }),
      ),
      InclVAT: t.Optional(t.Number({ example: 1200 })),
      InvoiceDate: t.Optional(t.String({ example: '20200202' })),
      Number: t.Optional(t.String({ example: '036459879874' })),
      PaymentDate: t.Optional(t.String({ example: 20190131 })),
      Title: t.Optional(t.String({ example: 'Facture décembre' })),
      Type: t.Optional(
        t.UnionEnum(
          [
            'commercial-invoice',
            'credit-note',
            'amending-invoice',
            'self-billing',
            'credit-self-billing',
            'down-payment-invoice',
            'informations-invoice',
          ],
          { example: 'commercial-invoice', default: undefined },
        ),
      ),
      VAT: t.Optional(t.Number({ example: 19.5 })),
    }),
  ]),
  postSpacesBySpaceIdFoldersByFolderIdInvoicesResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdLegalEntityParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdLegalEntityResponse200: t.Object({
    Class: t.Optional(
      t.UnionEnum(['CompanyEntity', 'Person'], { example: 'Person', default: undefined }),
    ),
    Id: t.Optional(t.String({ example: 'P12345' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdLoanParams: t.Object({
    folderId: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdLoanResponse200: LoanSchema,
  deleteSpacesBySpaceIdFoldersByFolderIdLoanParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdLoanParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdLoanBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Amount: t.Optional(t.Number({ format: 'float', example: 1000 })),
    Category: t.Optional(
      t.UnionEnum(
        [
          'debt spreading',
          'bank loan',
          'current account',
          'overdraft agreement',
          'leasing',
          'obligation',
        ],
        { example: 'debt spreading', default: undefined },
      ),
    ),
    Comment: t.Optional(t.String({ example: 'pieces company' })),
    Designation: t.Optional(t.String({ example: 'emprunt entreprise' })),
    DueAmount: t.Optional(t.Number({ format: 'float', example: 1000.6 })),
    End: t.Optional(t.String({ example: '20190101' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    MonthsNumber: t.Optional(t.Number({ example: 12 })),
    Rate: t.Optional(t.Number({ format: 'float', example: 2.5 })),
    Start: t.Optional(t.String({ example: '20180630' })),
    TotalCost: t.Optional(t.Number({ format: 'float', example: 10200 })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdMessagesParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'P18784' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdMessagesQuery: t.Object({
    Text: t.Optional(t.String({ example: '*welcom*' })),
    Range: t.Optional(t.String({ example: '10-19' })),
    MessageDate: t.Optional(t.String({ example: '20190202' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdMessagesResponse200: t.Array(MessageSchema),
  postSpacesBySpaceIdFoldersByFolderIdMessagesParams: t.Object({
    folderId: t.String({ example: 'P18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdMessagesBody: t.Object({
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular'], { example: 'confidential', default: undefined }),
    ),
    MessageDate: t.Optional(t.String({ example: '20160203' })),
    Notify: t.Optional(
      t.Object({
        How: t.Optional(
          t.UnionEnum(['std', 'mail', 'sms'], { example: 'sms', default: undefined }),
        ),
        MemberIds: t.Optional(t.Array(t.String({ example: ['PJOFJAFJAOJ', 'PJFJAPJF'] }))),
      }),
    ),
    Text: t.Optional(t.String({ example: '<p> hello world </p>' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdMessagesByMessageIdParams: t.Object({
    folderId: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
    messageId: t.String({ example: 'TJOFJAFA8Y' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdMessagesByMessageIdResponse200: t.Intersect([
    MessageSchema,
    t.Object({ Id: t.Optional(t.String({ example: 'T45IHFA' })) }),
    t.Object({ ModificationDate: t.Optional(t.String({ example: '20190325125042' })) }),
  ]),
  patchSpacesBySpaceIdFoldersByFolderIdMessagesByMessageIdParams: t.Object({
    folderId: t.String({ example: 'P18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
    messageId: t.String({ example: 'TJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdMessagesByMessageIdBody: t.Object({
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular'], { example: 'confidential', default: undefined }),
    ),
    MessageDate: t.Optional(t.String({ example: '20160203' })),
    Notify: t.Optional(
      t.Object({
        How: t.Optional(
          t.UnionEnum(['std', 'mail', 'sms'], { example: 'sms', default: undefined }),
        ),
        MemberIds: t.Optional(t.Array(t.String({ example: ['PJOFJAFJAOJ', 'PJFJAPJF'] }))),
      }),
    ),
    Text: t.Optional(t.String({ example: '<p> hello world </p>' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdNominativeSocialDeclarationsParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdNominativeSocialDeclarationsQuery: t.Object({
    Date: t.Optional(t.String({ example: '20160321, null' })),
    Range: t.Optional(t.String({ example: '10-19' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdNominativeSocialDeclarationsResponse200: t.Array(
    t.Intersect([
      PayrollSchema,
      t.Object({ PayrollId: t.Optional(t.String({ example: 'PJOFAP2089' })) }),
    ]),
  ),
  getSpacesBySpaceIdFoldersByFolderIdOtherTaxesParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdOtherTaxesQuery: t.Object({
    Date: t.Optional(t.String({ example: '20160321, null' })),
    Range: t.Optional(t.String({ example: '10-19' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdOtherTaxesResponse200: t.Array(OtherTaxSchema),
  postSpacesBySpaceIdFoldersByFolderIdOtherTaxesParams: t.Object({
    folderId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdOtherTaxesBody: t.Union([
    t.Object({
      Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
      DeclarationDate: t.Optional(t.String({ example: '20160801' })),
      DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
      Reference: t.Optional(t.String({ example: 'décla CFE' })),
    }),
    t.Object({
      Accounting: t.Optional(
        t.Object({
          AccountedOn: t.Optional(t.String({ example: '20181202' })),
          Workbook: t.Optional(
            t.UnionEnum(
              [
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ],
              { example: 'fiscal', default: undefined },
            ),
          ),
          YearMonth: t.Optional(t.String({ example: 201902 })),
        }),
      ),
      Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
      Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
      Code: t.Optional(t.String({ example: 'COD' })),
      Comment: t.Optional(t.String({ example: 'my document' })),
      Date: t.Optional(t.String({ example: '20161203' })),
      DeclarationDate: t.Optional(t.String({ example: '20160801' })),
      File: t.Optional(
        t.Object({
          Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
          Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
        }),
      ),
      Reference: t.Optional(t.String({ example: 'décla CFE' })),
      Title: t.Optional(t.String({ example: 'Facture décembre' })),
    }),
  ]),
  postSpacesBySpaceIdFoldersByFolderIdOtherTaxesResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdPasswordsParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'P18784' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdPasswordsResponse200: t.Array(
    t.Intersect([
      PasswordSchema,
      t.Object({ Id: t.Optional(t.String({ example: 'TJVPJAJJAFA' })) }),
    ]),
  ),
  postSpacesBySpaceIdFoldersByFolderIdPasswordsParams: t.Object({
    folderId: t.String({ example: 'P18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdPasswordsBody: t.Object({
    Comment: t.Optional(t.String({ example: 'mon compte google' })),
    Designation: t.Optional(t.String({ example: 'compte google' })),
    Ident: t.Optional(t.String({ example: 'test' })),
    Link: t.Optional(t.String({ example: 'www.google.fr' })),
    Password: t.Optional(t.String({ example: 'azerty' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdPasswordsByPasswordIdParams: t.Object({
    folderId: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
    passwordId: t.String({ example: 'TJOFJAFA8Y' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdPasswordsByPasswordIdResponse200: t.Intersect([
    PasswordSchema,
    t.Object({ Id: t.Optional(t.String({ example: 'T45IHFA' })) }),
  ]),
  deleteSpacesBySpaceIdFoldersByFolderIdPasswordsByPasswordIdParams: t.Object({
    folderId: t.String({ example: 'P18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
    passwordId: t.String({ example: 'TJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdPasswordsByPasswordIdParams: t.Object({
    folderId: t.String({ example: 'P18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
    passwordId: t.String({ example: 'TJOFJAFA8Y' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdPasswordsByPasswordIdBody: t.Object({
    Comment: t.Optional(t.String({ example: 'mon compte google' })),
    Designation: t.Optional(t.String({ example: 'compte google' })),
    Ident: t.Optional(t.String({ example: 'test' })),
    Link: t.Optional(t.String({ example: 'www.google.fr' })),
    Password: t.Optional(t.String({ example: 'azerty' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdPayrollsParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdPayrollsQuery: t.Object({
    Date: t.Optional(t.String({ example: '20160321, null' })),
    Begin: t.Optional(t.String({ example: '20160321,null' })),
    End: t.Optional(t.String({ example: '20160321,null' })),
    Range: t.Optional(t.String({ example: '10-19' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdPayrollsResponse200: t.Array(PayrollSchema),
  postSpacesBySpaceIdFoldersByFolderIdPayrollsParams: t.Object({
    folderId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdPayrollsBody: t.Union([
    t.Object({
      Begin: t.Optional(t.String({ example: '20160801' })),
      DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
      EmployeeContributions: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
      EmployerContributions: t.Optional(t.Number({ format: 'float', example: 132.63 })),
      End: t.Optional(t.String({ example: '20160831' })),
      NetAmount: t.Optional(t.Number({ format: 'float', example: 1005.63 })),
      TotalGrossAmount: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
    }),
    t.Object({
      Accounting: t.Optional(
        t.Object({
          AccountedOn: t.Optional(t.String({ example: '20181202' })),
          Workbook: t.Optional(
            t.UnionEnum(
              [
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ],
              { example: 'fiscal', default: undefined },
            ),
          ),
          YearMonth: t.Optional(t.String({ example: 201902 })),
        }),
      ),
      Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
      Begin: t.Optional(t.String({ example: '20160801' })),
      Code: t.Optional(t.String({ example: 'COD' })),
      Comment: t.Optional(t.String({ example: 'my document' })),
      Date: t.Optional(t.String({ example: '20161203' })),
      EmployeeContributions: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
      EmployerContributions: t.Optional(t.Number({ format: 'float', example: 132.63 })),
      End: t.Optional(t.String({ example: '20160831' })),
      File: t.Optional(
        t.Object({
          Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
          Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
        }),
      ),
      NetAmount: t.Optional(t.Number({ format: 'float', example: 1005.63 })),
      Title: t.Optional(t.String({ example: 'Facture décembre' })),
      TotalGrossAmount: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
    }),
  ]),
  postSpacesBySpaceIdFoldersByFolderIdPayrollsResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  postSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdNominativeSocialDeclarationParams:
    t.Object({
      folderId: t.String({ example: 'P1987HGFKJFAA46' }),
      spaceId: t.String({ example: 'P156HUFHA476' }),
      documentId: t.String({ example: 'P156HUFHA476' }),
    }),
  postSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdNominativeSocialDeclarationBody: t.Union([
    t.Object({ DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })) }),
    t.Object({
      Accounting: t.Optional(
        t.Object({
          AccountedOn: t.Optional(t.String({ example: '20181202' })),
          Workbook: t.Optional(
            t.UnionEnum(
              [
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ],
              { example: 'fiscal', default: undefined },
            ),
          ),
          YearMonth: t.Optional(t.String({ example: 201902 })),
        }),
      ),
      Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
      Code: t.Optional(t.String({ example: 'COD' })),
      Comment: t.Optional(t.String({ example: 'my document' })),
      Date: t.Optional(t.String({ example: '20161203' })),
      File: t.Optional(
        t.Object({
          Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
          Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
        }),
      ),
      Title: t.Optional(t.String({ example: 'Facture décembre' })),
    }),
  ]),
  postSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdNominativeSocialDeclarationResponse201:
    t.Object({ Id: t.Optional(t.String({ example: 'T1234' })) }),
  deleteSpacesBySpaceIdFoldersByFolderIdPayrollsByDocumentIdNominativeSocialDeclarationParams:
    t.Object({
      folderId: t.String({ example: 'P1987HGFKJFAA46' }),
      spaceId: t.String({ example: 'P156HUFHA476' }),
      documentId: t.String({ example: 'P156HUFHA476' }),
    }),
  getSpacesBySpaceIdFoldersByFolderIdPayslipsParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdPayslipsQuery: t.Object({
    Date: t.Optional(t.String({ example: '20160321, null' })),
    Range: t.Optional(t.String({ example: '10-19' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdPayslipsResponse200: t.Array(PaySlipSchema),
  postSpacesBySpaceIdFoldersByFolderIdPayslipsParams: t.Object({
    folderId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdPayslipsBody: t.Union([
    t.Object({
      Begin: t.Optional(t.String({ example: '20160801' })),
      DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
      EmployeeContributions: t.Optional(t.Number({ format: 'float', example: 2000.5 })),
      EmployerContributions: t.Optional(t.Number({ format: 'float', example: 400.5 })),
      End: t.Optional(t.String({ example: '20160831' })),
      FixedGrossAmount: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
      NetAmount: t.Optional(t.Number({ format: 'float', example: 1005.63 })),
      TotalGrossAmount: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
      Vacation: t.Optional(t.Number({ format: 'float', example: 20.5 })),
      VariableGrossAmount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    }),
    t.Object({
      Accounting: t.Optional(
        t.Object({
          AccountedOn: t.Optional(t.String({ example: '20181202' })),
          Workbook: t.Optional(
            t.UnionEnum(
              [
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ],
              { example: 'fiscal', default: undefined },
            ),
          ),
          YearMonth: t.Optional(t.String({ example: 201902 })),
        }),
      ),
      Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
      Begin: t.Optional(t.String({ example: '20160801' })),
      Code: t.Optional(t.String({ example: 'COD' })),
      Comment: t.Optional(t.String({ example: 'my document' })),
      Date: t.Optional(t.String({ example: '20161203' })),
      EmployeeContributions: t.Optional(t.Number({ format: 'float', example: 2000.5 })),
      EmployerContributions: t.Optional(t.Number({ format: 'float', example: 400.5 })),
      End: t.Optional(t.String({ example: '20160831' })),
      File: t.Optional(
        t.Object({
          Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
          Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
        }),
      ),
      FixedGrossAmount: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
      NetAmount: t.Optional(t.Number({ format: 'float', example: 1005.63 })),
      Title: t.Optional(t.String({ example: 'Facture décembre' })),
      TotalGrossAmount: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
      Vacation: t.Optional(t.Number({ format: 'float', example: 20.5 })),
      VariableGrossAmount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
    }),
  ]),
  postSpacesBySpaceIdFoldersByFolderIdPayslipsResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  deleteSpacesBySpaceIdFoldersByFolderIdPortfolioByPortfolioIdParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
    portfolioId: t.String({ example: 'P156HUFHA476' }),
  }),
  deleteSpacesBySpaceIdFoldersByFolderIdProfessionalVehicleParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdProfessionalVehicleParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdProfessionalVehicleBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Brand: t.Optional(t.String({ example: 'Renault' })),
    Comment: t.Optional(t.String({ example: 'Peugeot Lyon' })),
    CompanyTax: t.Optional(t.Boolean({ example: true })),
    DateIn: t.Optional(t.String({ example: '20201802' })),
    DateOut: t.Optional(t.String({ example: '20201802' })),
    Designation: t.Optional(t.String({ example: 'peugeot siège' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'clio'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    Model: t.Optional(t.String({ example: 'Clio' })),
    RegistrationDate: t.Optional(t.String({ example: '20181231' })),
    RegistrationNumber: t.Optional(t.String({ example: 'AA001AA' })),
    Type: t.Optional(t.String({ example: 'car' })),
    Value: t.Optional(t.Number({ example: 1500.23 })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdProviderParams: t.Object({
    folderId: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdProviderResponse200: ProviderSchema,
  deleteSpacesBySpaceIdFoldersByFolderIdProviderParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdProviderParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdProviderBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Comment: t.Optional(t.String({ example: 'pieces company' })),
    Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
    End: t.Optional(t.String({ example: '20190101' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    ProviderNumber: t.Optional(t.String({ example: '13587449420F' })),
    Start: t.Optional(t.String({ example: '20180630' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdRequiredDocumentsParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdRequiredDocumentsResponse200: t.Array(
    t.Object({
      Comment: t.Optional(t.String({ example: 'recto verso' })),
      Date: t.Optional(t.String({ example: '20161203' })),
      DocIds: t.Optional(t.Array(t.String({ example: ['PIHFAHAF', 'PPJFAJHFHR94982'] }))),
      Id: t.Optional(t.String({ example: 'TPKAZ9299' })),
      Name: t.Optional(t.String({ example: 'passeport' })),
      Status: t.Optional(t.UnionEnum(['waiting', 'validated', 'ended'], { default: undefined })),
    }),
  ),
  postSpacesBySpaceIdFoldersByFolderIdRequiredDocumentsByRequireddocumentidParams: t.Object({
    folderId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
    requireddocumentid: t.String({ example: 'T156HUFHA476' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdRequiredDocumentsByRequireddocumentidBody: t.Object({
    File: t.Optional(
      t.Object({
        Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
        Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
      }),
    ),
  }),
  postSpacesBySpaceIdFoldersByFolderIdRequiredDocumentsByRequireddocumentidResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'P1234' })),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdRequiredDocumentsByRequireddocumentidParams: t.Object({
    folderId: t.String({ example: 'P18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
    requireddocumentid: t.String({ example: 'T156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdRequiredDocumentsByRequireddocumentidBody: t.Object({
    Status: t.Optional(
      t.UnionEnum(['waiting', 'ended', 'validated'], { example: 'waiting', default: undefined }),
    ),
  }),
  deleteSpacesBySpaceIdFoldersByFolderIdRequiredDocumentsByRequireddocumentidDocumentsByDocumentIdParams:
    t.Object({
      folderId: t.String({ example: 'P1987HGFKJFAA46' }),
      spaceId: t.String({ example: 'P156HUFHA476' }),
      requireddocumentid: t.String({ example: 'T156HUFHA476' }),
      documentId: t.String({ example: 'P156HUFHA476' }),
    }),
  getSpacesBySpaceIdFoldersByFolderIdSectionsParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdSectionsResponse200: t.Array(
    t.Intersect([SectionSchema, t.Object({ Type: t.Optional(t.String({ example: 'About' })) })]),
  ),
  getSpacesBySpaceIdFoldersByFolderIdSocialContractsParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdSocialContractsQuery: t.Object({
    Date: t.Optional(t.String({ example: '20160321, null' })),
    Range: t.Optional(t.String({ example: '10-19' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdSocialContractsResponse200: t.Array(SocialContractSchema),
  postSpacesBySpaceIdFoldersByFolderIdSocialContractsParams: t.Object({
    folderId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdSocialContractsBody: t.Union([
    t.Object({
      ContractDate: t.Optional(t.String({ example: '20190202' })),
      ContractDuration: t.Optional(t.String({ example: '6 mois' })),
      ContractualChange: t.Optional(t.String({ example: 'augmentation' })),
      DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
      Position: t.Optional(t.String({ example: 'cadre' })),
      WageDevelopments: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
    }),
    t.Object({
      Accounting: t.Optional(
        t.Object({
          AccountedOn: t.Optional(t.String({ example: '20181202' })),
          Workbook: t.Optional(
            t.UnionEnum(
              [
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ],
              { example: 'fiscal', default: undefined },
            ),
          ),
          YearMonth: t.Optional(t.String({ example: 201902 })),
        }),
      ),
      Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
      Code: t.Optional(t.String({ example: 'COD' })),
      Comment: t.Optional(t.String({ example: 'my document' })),
      ContractDate: t.Optional(t.String({ example: '20190202' })),
      ContractDuration: t.Optional(t.String({ example: '6 mois' })),
      ContractualChange: t.Optional(t.String({ example: 'augmentation' })),
      Date: t.Optional(t.String({ example: '20161203' })),
      File: t.Optional(
        t.Object({
          Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
          Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
        }),
      ),
      Position: t.Optional(t.String({ example: 'cadre' })),
      Title: t.Optional(t.String({ example: 'Facture décembre' })),
      WageDevelopments: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
    }),
  ]),
  postSpacesBySpaceIdFoldersByFolderIdSocialContractsResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsQuery: t.Object({
    Date: t.Optional(t.String({ example: '20160321, null' })),
    Range: t.Optional(t.String({ example: '10-19' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsResponse200:
    t.Array(SocialDeclarationSchema),
  postSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsParams: t.Object({
    folderId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsBody: t.Union([
    t.Object({
      Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
      DeclarationDate: t.Optional(t.String({ example: '20160801' })),
      DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
    }),
    t.Object({
      Accounting: t.Optional(
        t.Object({
          AccountedOn: t.Optional(t.String({ example: '20181202' })),
          Workbook: t.Optional(
            t.UnionEnum(
              [
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ],
              { example: 'fiscal', default: undefined },
            ),
          ),
          YearMonth: t.Optional(t.String({ example: 201902 })),
        }),
      ),
      Amount: t.Optional(t.Number({ format: 'float', example: 132.63 })),
      Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
      Code: t.Optional(t.String({ example: 'COD' })),
      Comment: t.Optional(t.String({ example: 'my document' })),
      Date: t.Optional(t.String({ example: '20161203' })),
      DeclarationDate: t.Optional(t.String({ example: '20160801' })),
      File: t.Optional(
        t.Object({
          Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
          Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
        }),
      ),
      Title: t.Optional(t.String({ example: 'Facture décembre' })),
    }),
  ]),
  postSpacesBySpaceIdFoldersByFolderIdSocialDeclarationsResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdSocialRegimesParams: t.Object({
    folderId: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdSocialRegimesResponse200: SocialRegimeSchema,
  deleteSpacesBySpaceIdFoldersByFolderIdSocialRegimesParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdSocialRegimesParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdSocialRegimesBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Comment: t.Optional(t.String({ example: 'pieces company' })),
    Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
    End: t.Optional(t.String({ example: '20190101' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    Periodicity: t.Optional(
      t.UnionEnum(['monthly', 'quarterly', 'half-yearly', 'annual', 'null'], {
        example: 'monthly',
        default: undefined,
      }),
    ),
    Start: t.Optional(t.String({ example: '20180630' })),
    Type: t.Optional(
      t.UnionEnum(['mandatory', 'optional', 'null'], { example: 'mandatory', default: undefined }),
    ),
  }),
  getSpacesBySpaceIdFoldersByFolderIdSumInvoicesParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdSumInvoicesQuery: t.Object({
    Number: t.Optional(t.String({ example: 23585 })),
    InclVat: t.Optional(t.Number({ example: '100.50,101.50' })),
    BeforeVAT: t.Optional(t.Number({ example: '102.50,101.50' })),
    DueDate: t.Optional(t.String({ example: '20201231' })),
    PaymentDate: t.Optional(t.String({ example: '20201201,null' })),
    InvoiceDate: t.Optional(t.String({ example: '20201201,null' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdSumInvoicesResponse200: t.Object({
    BeforeVAT: t.Optional(t.Number({ example: 1229.5 })),
    InclVAT: t.Optional(t.Number({ example: 1329.5 })),
    VAT: t.Optional(t.Number({ example: 29.5 })),
  }),
  deleteSpacesBySpaceIdFoldersByFolderIdTaxContractParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdTaxContractParams: t.Object({
    folderId: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdFoldersByFolderIdTaxContractBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    ArchivalDate: t.Optional(t.String({ example: '20160203' })),
    Comment: t.Optional(t.String({ example: 'pieces company' })),
    Designation: t.Optional(t.String({ example: 'taxes foncières' })),
    End: t.Optional(t.String({ example: '20190101' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    Start: t.Optional(t.String({ example: '20180630' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdVatDeclarationsParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdVatDeclarationsQuery: t.Object({
    Date: t.Optional(t.String({ example: '20160321, null' })),
    Range: t.Optional(t.String({ example: '10-19' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdVatDeclarationsResponse200: t.Array(VATDeclarationSchema),
  postSpacesBySpaceIdFoldersByFolderIdVatDeclarationsParams: t.Object({
    folderId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdVatDeclarationsBody: t.Union([
    t.Object({
      Begin: t.Optional(t.String({ example: '20160801' })),
      CollectedVAT: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
      CreditVAT: t.Optional(t.Number({ format: 'float', example: 400.5 })),
      DeductibleVAT: t.Optional(t.Number({ format: 'float', example: 20.5 })),
      DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })),
      End: t.Optional(t.String({ example: '20160831' })),
      ExemptTurnover: t.Optional(t.Number({ format: 'float', example: 132.63 })),
      Number: t.Optional(t.String({ example: '153126' })),
      PayableVAT: t.Optional(t.Number({ format: 'float', example: 2000.5 })),
      TaxableTurnover: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
    }),
    t.Object({
      Accounting: t.Optional(
        t.Object({
          AccountedOn: t.Optional(t.String({ example: '20181202' })),
          Workbook: t.Optional(
            t.UnionEnum(
              [
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ],
              { example: 'fiscal', default: undefined },
            ),
          ),
          YearMonth: t.Optional(t.String({ example: 201902 })),
        }),
      ),
      Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
      Begin: t.Optional(t.String({ example: '20160801' })),
      Code: t.Optional(t.String({ example: 'COD' })),
      CollectedVAT: t.Optional(t.Number({ format: 'float', example: 1548.63 })),
      Comment: t.Optional(t.String({ example: 'my document' })),
      CreditVAT: t.Optional(t.Number({ format: 'float', example: 400.5 })),
      Date: t.Optional(t.String({ example: '20161203' })),
      DeductibleVAT: t.Optional(t.Number({ format: 'float', example: 20.5 })),
      End: t.Optional(t.String({ example: '20160831' })),
      ExemptTurnover: t.Optional(t.Number({ format: 'float', example: 132.63 })),
      File: t.Optional(
        t.Object({
          Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
          Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
        }),
      ),
      Number: t.Optional(t.String({ example: '153126' })),
      PayableVAT: t.Optional(t.Number({ format: 'float', example: 2000.5 })),
      TaxableTurnover: t.Optional(t.Number({ format: 'float', example: 1352.63 })),
      Title: t.Optional(t.String({ example: 'Facture décembre' })),
    }),
  ]),
  postSpacesBySpaceIdFoldersByFolderIdVatDeclarationsResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdFoldersByFolderIdByDocumentClassParams: t.Object({
    folderId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
    documentClass: t.String({ example: 'birthCertificate' }),
  }),
  getSpacesBySpaceIdFoldersByFolderIdByDocumentClassResponse200: t.Array(DocumentSchema),
  postSpacesBySpaceIdFoldersByFolderIdByDocumentClassParams: t.Object({
    folderId: t.String({ example: 'P1987HGFKJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
    documentClass: t.String({ example: 'birthCertificate' }),
  }),
  postSpacesBySpaceIdFoldersByFolderIdByDocumentClassBody: t.Union([
    t.Object({ DocumentId: t.Optional(t.String({ example: 'PBUFBAUBF1531' })) }),
    t.Object({
      Accounting: t.Optional(
        t.Object({
          AccountedOn: t.Optional(t.String({ example: '20181202' })),
          Workbook: t.Optional(
            t.UnionEnum(
              [
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ],
              { example: 'fiscal', default: undefined },
            ),
          ),
          YearMonth: t.Optional(t.String({ example: 201902 })),
        }),
      ),
      Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
      Code: t.Optional(t.String({ example: 'COD' })),
      Comment: t.Optional(t.String({ example: 'my document' })),
      Date: t.Optional(t.String({ example: '20161203' })),
      File: t.Optional(
        t.Object({
          Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
          Name: t.Optional(t.String({ example: 'MonDocument.pdf' })),
        }),
      ),
      Title: t.Optional(t.String({ example: 'Facture décembre' })),
    }),
  ]),
  postSpacesBySpaceIdFoldersByFolderIdByDocumentClassResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'P123' })),
  }),
  deleteSpacesBySpaceIdFoldersByFolderIdByDocumentClassParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
    folderId: t.String({ example: 'PJOFJAFA8Y' }),
    documentClass: t.String({ example: 'birthCertificate' }),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdBanksParams: t.Object({
    id: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdBanksResponse200: t.Array(BankSchema),
  postSpacesBySpaceIdLegalEntitiesByIdBanksParams: t.Object({
    id: t.String({ example: 'T1987HGFA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdLegalEntitiesByIdBanksBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Comment: t.Optional(t.String({ example: 'pieces company' })),
    ContractReference: t.Optional(t.String({ example: '13587449420F' })),
    Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
    End: t.Optional(t.String({ example: '20190101' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    Start: t.Optional(t.String({ example: '20180630' })),
  }),
  postSpacesBySpaceIdLegalEntitiesByIdBanksResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdBanksAllParams: t.Object({
    id: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdBanksAllResponse200: t.Array(BankSchema),
  getSpacesBySpaceIdLegalEntitiesByIdContractsParams: t.Object({
    id: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdContractsResponse200: t.Array(ContractSchema),
  getSpacesBySpaceIdLegalEntitiesByIdContractualRelationshipsParams: t.Object({
    id: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdContractualRelationshipsResponse200: t.Array(
    ContractualRelationshipSchema,
  ),
  getSpacesBySpaceIdLegalEntitiesByIdContractualRelationshipsAllParams: t.Object({
    id: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdContractualRelationshipsAllResponse200: t.Array(
    ContractualRelationshipSchema,
  ),
  getSpacesBySpaceIdLegalEntitiesByIdCustomersParams: t.Object({
    id: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdCustomersResponse200: t.Array(CustomerSchema),
  postSpacesBySpaceIdLegalEntitiesByIdCustomersParams: t.Object({
    id: t.String({ example: 'T1987HGFA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdLegalEntitiesByIdCustomersBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Comment: t.Optional(t.String({ example: 'pieces company' })),
    CustomerNumber: t.Optional(t.String({ example: '13587449420F' })),
    Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
    End: t.Optional(t.String({ example: '20190101' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    PortfolioId: t.Optional(t.String({ example: 'T1OJFOAZ7449420F' })),
    Start: t.Optional(t.String({ example: '20180630' })),
  }),
  postSpacesBySpaceIdLegalEntitiesByIdCustomersResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdCustomersAllParams: t.Object({
    id: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdCustomersAllResponse200: t.Array(CustomerSchema),
  getSpacesBySpaceIdLegalEntitiesByIdInsurancesParams: t.Object({
    id: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdInsurancesResponse200: t.Array(InsuranceSchema),
  postSpacesBySpaceIdLegalEntitiesByIdInsurancesParams: t.Object({
    id: t.String({ example: 'T1987HGFA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdLegalEntitiesByIdInsurancesBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Comment: t.Optional(t.String({ example: 'pieces company' })),
    CustomerNumber: t.Optional(t.String({ example: '13587449420F' })),
    Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
    End: t.Optional(t.String({ example: '20190101' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    PolicyNumber: t.Optional(t.String({ example: '1358' })),
    Start: t.Optional(t.String({ example: '20180630' })),
  }),
  postSpacesBySpaceIdLegalEntitiesByIdInsurancesResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdInsurancesAllParams: t.Object({
    id: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdInsurancesAllResponse200: t.Array(InsuranceSchema),
  getSpacesBySpaceIdLegalEntitiesByIdLoansParams: t.Object({
    id: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdLoansResponse200: t.Array(LoanSchema),
  postSpacesBySpaceIdLegalEntitiesByIdLoansParams: t.Object({
    id: t.String({ example: 'T1987HGFA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdLegalEntitiesByIdLoansBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Amount: t.Optional(t.Number({ format: 'float', example: 1000 })),
    Category: t.Optional(
      t.UnionEnum(
        [
          'debt spreading',
          'bank loan',
          'current account',
          'overdraft agreement',
          'leasing',
          'obligation',
        ],
        { example: 'debt spreading', default: undefined },
      ),
    ),
    Comment: t.Optional(t.String({ example: 'pieces company' })),
    Designation: t.Optional(t.String({ example: 'emprunt entreprise' })),
    DueAmount: t.Optional(t.Number({ format: 'float', example: 1000.6 })),
    End: t.Optional(t.String({ example: '20190101' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    MonthsNumber: t.Optional(t.Number({ example: 12 })),
    Rate: t.Optional(t.Number({ format: 'float', example: 2.5 })),
    Start: t.Optional(t.String({ example: '20180630' })),
    TotalCost: t.Optional(t.Number({ format: 'float', example: 10200 })),
  }),
  postSpacesBySpaceIdLegalEntitiesByIdLoansResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdLoansAllParams: t.Object({
    id: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdLoansAllResponse200: t.Array(LoanSchema),
  getSpacesBySpaceIdLegalEntitiesByIdProvidersParams: t.Object({
    id: t.String({ example: 'P15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdProvidersResponse200: t.Array(ProviderSchema),
  postSpacesBySpaceIdLegalEntitiesByIdProvidersParams: t.Object({
    id: t.String({ example: 'P1987HGFA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdLegalEntitiesByIdProvidersBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Comment: t.Optional(t.String({ example: 'pieces company' })),
    Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
    End: t.Optional(t.String({ example: '20190101' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    ProviderNumber: t.Optional(t.String({ example: '13587449420F' })),
    Start: t.Optional(t.String({ example: '20180630' })),
  }),
  postSpacesBySpaceIdLegalEntitiesByIdProvidersResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdProvidersAllParams: t.Object({
    id: t.String({ example: 'P15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdProvidersAllResponse200: t.Array(ProviderSchema),
  getSpacesBySpaceIdLegalEntitiesByIdSocialRegimesParams: t.Object({
    id: t.String({ example: 'P15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdSocialRegimesResponse200: t.Array(SocialRegimeSchema),
  postSpacesBySpaceIdLegalEntitiesByIdSocialRegimesParams: t.Object({
    id: t.String({ example: 'P1987HGFA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdLegalEntitiesByIdSocialRegimesBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Comment: t.Optional(t.String({ example: 'pieces company' })),
    Designation: t.Optional(t.String({ example: 'client pièces détachées' })),
    End: t.Optional(t.String({ example: '20190101' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    Periodicity: t.Optional(
      t.UnionEnum(['monthly', 'quarterly', 'half-yearly', 'annual', 'null'], {
        example: 'monthly',
        default: undefined,
      }),
    ),
    Start: t.Optional(t.String({ example: '20180630' })),
    Type: t.Optional(
      t.UnionEnum(['mandatory', 'optional', 'null'], { example: 'mandatory', default: undefined }),
    ),
  }),
  postSpacesBySpaceIdLegalEntitiesByIdSocialRegimesResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdSocialRegimesAllParams: t.Object({
    id: t.String({ example: 'P15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdLegalEntitiesByIdSocialRegimesAllResponse200: t.Array(SocialRegimeSchema),
  getSpacesBySpaceIdLoansParams: t.Object({ spaceId: t.String({ example: 'P156HUFHA476' }) }),
  getSpacesBySpaceIdLoansResponse200: t.Array(LoanSchema),
  getSpacesBySpaceIdLoansAllParams: t.Object({ spaceId: t.String({ example: 'P156HUFHA476' }) }),
  getSpacesBySpaceIdLoansAllResponse200: t.Array(LoanSchema),
  postSpacesBySpaceIdPersonsByMemberIdCallForDocumentParams: t.Object({
    memberId: t.String({ example: 'P198NFNIAJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdPersonsByMemberIdCallForDocumentResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T12FJOAHJ34' })),
  }),
  patchSpacesBySpaceIdPersonsByMemberIdCallForDocumentParams: t.Object({
    memberId: t.String({ example: 'P198NFNIAJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdPersonsByMemberIdEmployeesParams: t.Object({
    memberId: t.String({ example: 'P15HBGUFA76' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdPersonsByMemberIdEmployeesResponse200: t.Array(EmployeeSchema),
  postSpacesBySpaceIdPersonsByMemberIdEmployeesParams: t.Object({
    memberId: t.String({ example: 'P198JFUAFA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdPersonsByMemberIdEmployeesBody: t.Object({
    About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
    Comment: t.Optional(t.String({ example: 'pieces company' })),
    ContractType: t.Optional(t.String({ example: '01' })),
    EmployeeNumber: t.Optional(t.String({ example: '13587FAZCD420F' })),
    End: t.Optional(t.String({ example: '20190101' })),
    Function: t.Optional(t.String({ example: 'commercial' })),
    Home: t.Optional(t.Boolean({ example: 'yes' })),
    Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
    Level: t.Optional(
      t.UnionEnum(['confidential', 'regular', 'public'], {
        example: 'confidential',
        default: undefined,
      }),
    ),
    PostalMail: t.Optional(t.Boolean({ example: true })),
    SSNumber: t.Optional(t.String({ example: '1542012365985215' })),
    Start: t.Optional(t.String({ example: '20180630' })),
  }),
  postSpacesBySpaceIdPersonsByMemberIdEmployeesResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdPersonsByMemberIdEmployeesAllParams: t.Object({
    memberId: t.String({ example: 'P15HBGUFA76' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdPersonsByMemberIdEmployeesAllResponse200: t.Array(EmployeeSchema),
  getSpacesBySpaceIdPersonsByMemberIdExchangeParams: t.Object({
    memberId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdPersonsByMemberIdExchangeResponse200: t.Intersect([
    FolderSchema,
    t.Object({ Id: t.Optional(t.String({ example: 'T45IHFA' })) }),
    t.Object({ ModificationDate: t.Optional(t.String({ example: '20190325125042' })) }),
  ]),
  getSpacesBySpaceIdPersonsByMemberIdFollowUpsParams: t.Object({
    memberId: t.String({ example: 'T15646IFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdPersonsByMemberIdFollowUpsResponse200: FollowUpSchema,
  postSpacesBySpaceIdPersonsByMemberIdGuestInSpaceParams: t.Object({
    memberId: t.String({ example: 'P198NFNIAJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  deleteSpacesBySpaceIdPersonsByMemberIdGuestInSpaceParams: t.Object({
    memberId: t.String({ example: 'P198NFNIAJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdPersonsByMemberIdGuestInSpaceParams: t.Object({
    memberId: t.String({ example: 'P198NFNIAJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdPersonsByMemberIdInvitationParams: t.Object({
    memberId: t.String({ example: 'P198NFNIAJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdPersonsByMemberIdInvitationParams: t.Object({
    memberId: t.String({ example: 'P198NFNIAJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdPersonsByMemberIdInvitationBody: t.Object({
    ClientManagement: t.Optional(t.UnionEnum(['no', 'manager', 'adn'], { default: undefined })),
    EmployeeAccess: t.Optional(t.Boolean({ example: true })),
    Folders: t.Optional(
      t.Array(
        t.Object({
          Id: t.Optional(t.String({ example: 'PK8481482' })),
          Right: t.Optional(
            t.UnionEnum(['read', 'write'], { example: 'read', default: undefined }),
          ),
        }),
      ),
    ),
    GroupIds: t.Optional(t.Array(t.String({ example: ['PJFIA84', 'PHAJHFJHA'] }))),
    IsAdmin: t.Optional(t.Boolean({ example: true })),
    Player: t.Optional(
      t.UnionEnum(['guest', 'owner', 'manager', 'assistant', 'collaborator'], {
        example: 'guest',
        default: undefined,
      }),
    ),
    PlayerEnd: t.Optional(t.String({ example: '20190601' })),
  }),
  postSpacesBySpaceIdPersonsByMemberIdInvitationResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  deleteSpacesBySpaceIdPersonsByMemberIdInvitationParams: t.Object({
    memberId: t.String({ example: 'P198NFNIAJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdPersonsByMemberIdInvitationParams: t.Object({
    memberId: t.String({ example: 'P198NFNIAJFAA46' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdPersonsByMemberIdInvitationBody: t.Object({
    ClientManagement: t.Optional(t.UnionEnum(['no', 'manager', 'adn'], { default: undefined })),
    EmployeeAccess: t.Optional(t.Boolean({ example: true })),
    Folders: t.Optional(
      t.Array(
        t.Object({
          Id: t.Optional(t.String({ example: 'PK8481482' })),
          Right: t.Optional(
            t.UnionEnum(['read', 'write'], { example: 'read', default: undefined }),
          ),
        }),
      ),
    ),
    GroupIds: t.Optional(t.Array(t.String({ example: ['PJFIA84', 'PHAJHFJHA'] }))),
    IsAdmin: t.Optional(t.Boolean({ example: true })),
    Player: t.Optional(
      t.UnionEnum(['guest', 'owner', 'manager', 'assistant', 'collaborator'], {
        example: 'guest',
        default: undefined,
      }),
    ),
    PlayerEnd: t.Optional(t.String({ example: '20190601' })),
  }),
  postSpacesBySpaceIdPersonsByMemberIdInvitationByInvitationIdSendParams: t.Object({
    memberId: t.String({ example: 'P198NFNIAJFAA46' }),
    invitationId: t.String({ example: 'P156HUFHA476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postSpacesBySpaceIdPersonsByMemberIdInvitationByInvitationIdSendBody: t.Object({
    Contact: t.Optional(t.String({ example: 'Dupond' })),
    Message: t.Optional(
      t.String({ example: "<p> Bienvenue dans l'espace de l'envtreprise SOCIETE </p>" }),
    ),
    Signature: t.Optional(t.String({ example: 'cordialement' })),
    Subject: t.Optional(t.String({ example: 'invitation sur le coffre' })),
  }),
  postSpacesBySpaceIdPersonsByMemberIdInvitationByInvitationIdSendResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getSpacesBySpaceIdPersonsByMemberIdFoldersByIdParams: t.Object({
    id: t.String({ example: 'T15646476' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
    memberId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdPersonsByMemberIdFoldersByIdResponse200: t.Intersect([
    AccessSchema,
    FolderSchema,
  ]),
  patchSpacesBySpaceIdPersonsByMemberIdFoldersByIdParams: t.Object({
    id: t.String({ example: 'T18784' }),
    spaceId: t.String({ example: 'P156HUFHA476' }),
    memberId: t.String({ example: 'P156HUFHA476' }),
  }),
  patchSpacesBySpaceIdPersonsByMemberIdFoldersByIdBody: t.Intersect([
    t.Object({
      Right: t.Optional(
        t.UnionEnum(['write', 'read', 'none'], { example: 'write', default: undefined }),
      ),
    }),
    t.Object({
      About: t.Optional(t.String({ example: '<b> Mon premier dossier </b>' })),
      Home: t.Optional(t.Boolean({ example: 'yes' })),
      Keywords: t.Optional(t.Array(t.String(), { example: ['paris', 'comptabilité'] })),
      Level: t.Optional(
        t.UnionEnum(['confidential', 'regular', 'public'], {
          example: 'confidential',
          default: undefined,
        }),
      ),
    }),
  ]),
  getSpacesBySpaceIdProvidersParams: t.Object({ spaceId: t.String({ example: 'P156HUFHA476' }) }),
  getSpacesBySpaceIdProvidersQuery: t.Object({ WithContractingPartner: t.Optional(t.String()) }),
  getSpacesBySpaceIdProvidersResponse200: t.Array(ProviderSchema),
  getSpacesBySpaceIdProvidersAllParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdProvidersAllQuery: t.Object({ WithContractingPartner: t.Optional(t.String()) }),
  getSpacesBySpaceIdProvidersAllResponse200: t.Array(ProviderSchema),
  getSpacesBySpaceIdSearchParams: t.Object({ spaceId: t.String({ example: 'P156HUFHA476' }) }),
  getSpacesBySpaceIdSearchQuery: t.Object({
    Query: t.Optional(t.String({ example: 'durand' })),
    Range: t.Optional(t.String({ example: '10-19' })),
    QueryContext: t.Optional(
      t.ObjectString({
        Class: t.Optional(
          t.UnionEnum(['Folder', 'Document', 'Message'], { example: 'Folder', default: undefined }),
        ),
        Filters: t.Optional(
          t.Object({
            DocumentClass: t.Optional(t.String({ example: 'payslip' })),
            ExcludedFolders: t.Optional(t.Array(t.String())),
            IncludedFolders: t.Optional(t.Array(t.String({ example: ['POJFA9492'] }))),
          }),
        ),
      }),
    ),
  }),
  getSpacesBySpaceIdSearchResponse200: t.Object({
    Count: t.Optional(
      t.Array(
        t.Object({
          Class: t.Optional(
            t.UnionEnum(['Document', 'Message', 'Folder'], {
              example: 'Folder',
              default: undefined,
            }),
          ),
          Count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3 })),
        }),
      ),
    ),
    Results: t.Optional(
      t.Array(
        t.Object({
          Class: t.Optional(
            t.UnionEnum(['Document', 'Message', 'Folder'], {
              example: 'Folder',
              default: undefined,
            }),
          ),
          Extract: t.Optional(
            t.Object({
              Text: t.Optional(t.String({ example: 'le dossier social' })),
              Where: t.Optional(t.String({ example: 'Content' })),
            }),
          ),
          Id: t.Optional(t.String({ example: 'P94901' })),
          Label: t.Optional(t.String({ example: 'Document 1' })),
          Location: t.Optional(t.Array(t.String({ example: 'Document 1' }))),
          Score: t.Optional(t.Number({ example: 15.5656 })),
          Specific: t.Optional(t.Object({ Extension: t.Optional(t.String({ example: 'pdf' })) })),
        }),
      ),
    ),
    TotalCount: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3 })),
  }),
  getSpacesBySpaceIdSocialRegimesParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdSocialRegimesQuery: t.Object({
    WithContractingPartner: t.Optional(t.String()),
  }),
  getSpacesBySpaceIdSocialRegimesResponse200: t.Array(SocialRegimeSchema),
  getSpacesBySpaceIdSocialRegimesAllParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdSocialRegimesAllQuery: t.Object({
    WithContractingPartner: t.Optional(t.String()),
  }),
  getSpacesBySpaceIdSocialRegimesAllResponse200: t.Array(SocialRegimeSchema),
  getSpacesBySpaceIdSpacesInvoicingsParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  getSpacesBySpaceIdSpacesInvoicingsQuery: t.Object({
    Date: t.Optional(t.String({ example: '20160321,null' })),
  }),
  getSpacesBySpaceIdSpacesInvoicingsResponse200: t.Array(SpacesInvoicingSchema),
} as const

export type SpacesModel = { [k in keyof typeof SpacesModel]: UnwrapSchema<(typeof SpacesModel)[k]> }
