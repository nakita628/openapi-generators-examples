import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CallForDocumentSchema,
  GuestInSpaceSchema,
  InvitationSchema,
  InvitationPersonSchema,
  LegalSchema,
  ModifyCollectSchema,
  ModifyInvitationSchema,
  AccountingResponse,
  AccountingYearResponse,
  AccountingsJournalResponse,
  BankResponse,
  BankStatementResponse,
  CollectiveDecisionResponse,
  CompanyEntityResponse,
  ContractResponse,
  ContractingPartnerResponse,
  ContractualRelationshipResponse,
  ContractualDocumentResponse,
  CorporateTaxDeclarationResponse,
  CurrentDocumentResponse,
  CustomerResponse,
  DeliveriesJournalResponse,
  DetailsResponse,
  DocumentResponse,
  DocumentDataResponse,
  DocumentSearchResponse,
  EmployeeResponse,
  ExpenseProofResponse,
  ExpenseReportResponse,
  FolderResponse,
  FollowUpResponse,
  GroupResponse,
  InsuranceResponse,
  InvoiceResponse,
  LegalEntityFollowResponse,
  LoanResponse,
  LogsResponse,
  MailingResponse,
  MessageResponse,
  NSDResponse,
  OneAccessResponse,
  OneAccessDocumentResponse,
  OneAccountingResponse,
  OneBankResponse,
  OneCompanyEntityResponse,
  OneContractualRelationshipResponse,
  OneCustomerResponse,
  OneDocumentResponse,
  OneDocumentFoldersResponse,
  OneEmployeeResponse,
  OneFolderResponse,
  OneGroupResponse,
  OneInsuranceResponse,
  OneLegalResponse,
  OneLoanResponse,
  OneMessageResponse,
  OneNSDResponse,
  OnePasswordResponse,
  OnePersonResponse,
  OneProviderResponse,
  OneSocialRegimeResponse,
  OneSpaceResponse,
  OneSpaceWithExtendResponse,
  OneSpaceWithLogoResponse,
  OtherTaxResponse,
  PasswordResponse,
  PaySlipResponse,
  PayrollResponse,
  PersonResponse,
  PersonAccessResponse,
  PortfoliosResponse,
  ProfessionalVehicleResponse,
  ProviderResponse,
  RequiredDocumentResponse,
  SearchResponse,
  SectionResponse,
  SocialContractResponse,
  SocialDeclarationResponse,
  SocialRegimeResponse,
  SpaceResponse,
  SpacesInvoicingResponse,
  StatusResponse,
  SumInvoiceResponse,
  TaxContractResponse,
  TriggersResponse,
  VATDeclarationResponse,
} from '../components'

export const spacesHandler = new Hono()
  .get(
    '/spaces',
    describeRoute({
      description: 'Returns spaces of my group',
      responses: { '200': SpaceResponse },
    }),
    validator(
      'query',
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Mon Entreprise'] })
          .exactOptional(),
        Type: z
          .enum(['private', 'enterprise', 'company', 'association'])
          .meta({ examples: ['private'] })
          .exactOptional(),
        RegistrationNumber: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces',
    describeRoute({
      description: 'Add a Space in my group',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['P1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of space created',
          headers: {
            Location: {
              schema: {
                description: 'path of the space created',
                example: '/spaces/P64684',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'json',
      z.object({
        LegalStatut: z
          .string()
          .meta({ examples: ['SA'] })
          .exactOptional(),
        Logo: z
          .object({
            Content64Encoded: z
              .string()
              .meta({ examples: ['NIFHAZFA07GA='] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['toto.png'] })
              .exactOptional(),
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Mon Entreprise'] })
          .exactOptional(),
        RegistrationNumber: z
          .string()
          .meta({ examples: [5146486846] })
          .exactOptional(),
        TemplateSpaceId: z
          .string()
          .meta({ examples: ['PKOJOFOFKAOKF'] })
          .exactOptional(),
        Type: z
          .enum(['enterprise', 'company', 'association'])
          .meta({ examples: ['company'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/all',
    describeRoute({ description: 'Returns all spaces', responses: { '200': SpaceResponse } }),
    validator(
      'query',
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Mon Entreprise'] })
          .exactOptional(),
        Type: z
          .enum(['private', 'enterprise', 'company', 'association'])
          .meta({ examples: ['private'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id',
    describeRoute({ description: 'Returns a space', responses: { '200': OneSpaceResponse } }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id',
    describeRoute({
      description: 'Delete a Space (only space not delivered to customer)',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id',
    describeRoute({
      description: 'Modify a Space (except private)',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
    validator(
      'json',
      z.object({
        Logo: z
          .object({
            Content64Encoded: z
              .string()
              .meta({ examples: ['NIFHAZFA07GA='] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['toto.png'] })
              .exactOptional(),
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Mon Entreprise'] })
          .exactOptional(),
        TemplateSpaceId: z
          .string()
          .meta({ examples: ['PHAOH8486'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/accounting-year',
    describeRoute({
      description: 'Returns list of accounting years for the space {id}',
      responses: { '200': AccountingYearResponse },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    validator(
      'query',
      z.object({
        End: z
          .string()
          .meta({ examples: ['201603'] })
          .exactOptional(),
        EffectiveDate: z
          .string()
          .meta({ examples: ['20160301'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/accounting-year',
    describeRoute({
      description: 'Create a accounting year for the space id',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of the accounting year created',
          headers: {
            Location: {
              schema: {
                description: 'path of the accounting year created',
                example: '/spaces/P468486/accounting-year/T6JFH4FGFGGz84/',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P198746'] }) })),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['ogm of the company'] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20181231'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        NetIncome: z
          .number()
          .meta({ examples: [52634.36] })
          .exactOptional(),
        NetPosition: z
          .number()
          .meta({ examples: [14580.36] })
          .exactOptional(),
        Start: z
          .string()
          .meta({ examples: ['20180101'] })
          .exactOptional(),
        Tax: z
          .number()
          .meta({ examples: [45698.36] })
          .exactOptional(),
        TaxableIncome: z
          .number()
          .meta({ examples: [869523.36] })
          .exactOptional(),
        Turnover: z
          .number()
          .meta({ examples: [1025.36] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/collective-decision',
    describeRoute({
      description: 'Returns list of collective decisions for the space {id}',
      responses: { '200': CollectiveDecisionResponse },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    validator(
      'query',
      z.object({
        Date: z
          .string()
          .meta({ examples: ['20160302,null'] })
          .exactOptional(),
        Event: z
          .string()
          .meta({ examples: ['OGM'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
        HasCompanyRegistrationCertificate: z
          .enum(['true', 'false'])
          .meta({ examples: ['true'] })
          .exactOptional(),
        HasStatus: z
          .enum(['true', 'false'])
          .meta({ examples: ['true'] })
          .exactOptional(),
        HasSireneRegister: z
          .enum(['true', 'false'])
          .meta({ examples: ['true'] })
          .exactOptional(),
        HasMinutes: z
          .enum(['true', 'false'])
          .meta({ examples: ['true'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/collective-decision',
    describeRoute({
      description: 'Create a colletive decision for the space id',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of the collective decision created',
          headers: {
            Location: {
              schema: {
                description: 'path of the collective decision created',
                example: '/spaces/P468486/collective-decision/T6JFH4FGFGGz84/',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P198746'] }) })),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['ogm of the company'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20180202'] })
          .exactOptional(),
        DividendDistributions: z
          .number()
          .meta({ examples: [1025.36] })
          .exactOptional(),
        DividendDistributionsDate: z
          .string()
          .meta({ examples: ['20180203'] })
          .exactOptional(),
        Event: z
          .enum([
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
          ])
          .meta({
            description:
              "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
            examples: ['EGM'],
          })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities',
    describeRoute({
      description: 'Returns list of company entities',
      responses: { '200': CompanyEntityResponse },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    validator(
      'query',
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Source de France'] })
          .exactOptional(),
        LegalName: z
          .string()
          .meta({ examples: ['Source de France SAS'] })
          .exactOptional(),
        RegistrationNumber: z
          .string()
          .meta({ examples: ['12356213854'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/company-entities',
    describeRoute({
      description: 'Add a Company Entity in a Space',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of company entity created',
          headers: {
            Location: {
              schema: {
                description: 'path of the company entity created',
                example: '/spaces/P468486/company-entities/P6JFH4FGFGGz84',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['T198746'] }) })),
    validator(
      'json',
      z.object({
        ApeCode: z
          .string()
          .meta({ examples: ['420F'] })
          .exactOptional(),
        ArchivalDate: z
          .string()
          .meta({ examples: ['20160203'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my brother'] })
          .exactOptional(),
        LegalName: z
          .string()
          .meta({ examples: ['Mon entreprise Dupond'] })
          .exactOptional(),
        LegalStatut: z
          .string()
          .meta({ examples: ['SAS'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
        RegistrationNumber: z
          .string()
          .meta({ examples: ['236542158'] })
          .exactOptional(),
        Type: z
          .string()
          .meta({ examples: ['EPT'] })
          .exactOptional(),
        VatNumber: z
          .string()
          .meta({ examples: ['46546847864'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/all',
    describeRoute({
      description: 'Returns list of company entities even company entities archived',
      responses: { '200': CompanyEntityResponse },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    validator(
      'query',
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Source de France'] })
          .exactOptional(),
        RegistrationNumber: z
          .string()
          .meta({ examples: ['12356213854'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/:companyId',
    describeRoute({
      description: 'Returns a compay entity',
      responses: { '200': OneCompanyEntityResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646476'] }),
        companyId: z.string().meta({ examples: ['P15646476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/company-entities/:companyId',
    describeRoute({
      description: 'Modify a company entity',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P187867864'] }),
        companyId: z.string().meta({ examples: ['P1863763784'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        ApeCode: z
          .string()
          .meta({ examples: ['420F'] })
          .exactOptional(),
        ArchivalDate: z
          .string()
          .meta({ examples: ['20160203'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my brother'] })
          .exactOptional(),
        LegalName: z
          .string()
          .meta({ examples: ['Mon entreprise Dupond'] })
          .exactOptional(),
        LegalStatut: z
          .string()
          .meta({ examples: ['SAS'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
        RegistrationNumber: z
          .string()
          .meta({ examples: ['236542158'] })
          .exactOptional(),
        Type: z
          .string()
          .meta({ examples: ['EPT'] })
          .exactOptional(),
        VatNumber: z
          .string()
          .meta({ examples: ['46546847864'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/:personId/details',
    describeRoute({
      description: 'Returns all details of a company entity',
      responses: { '200': DetailsResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646476'] }),
        personId: z.string().meta({ examples: ['T18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/company-entities/:personId/details',
    describeRoute({
      description: 'Replace or Add a contact detail for a person',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Address: z
          .object({
            City: z
              .string()
              .meta({ examples: ['Paris'] })
              .exactOptional(),
            Complement: z
              .string()
              .meta({ examples: ['batiment A'] })
              .exactOptional(),
            Country: z
              .string()
              .meta({ examples: ['France'] })
              .exactOptional(),
            Street: z
              .string()
              .meta({ examples: ['2, rue du chateau'] })
              .exactOptional(),
            ZipCode: z
              .string()
              .meta({ examples: ['75001'] })
              .exactOptional(),
          })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['Office'] })
          .exactOptional(),
        Email: z.array(z.string().meta({ examples: [['bertrand@monmail.com']] })).exactOptional(),
        Phone: z.array(z.string().meta({ examples: [['+33606060606']] })).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/company-entities/:personId/details/:designation',
    describeRoute({
      description: 'delete a contact detail for a company entity',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
        designation: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/documents/download',
    describeRoute({
      description: 'create an archive with documents',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ZipFile: z
                    .string()
                    .meta({ examples: ['KPFKPKAAFKFJ'] })
                    .exactOptional(),
                }),
              ),
            },
            'multipart/form-data': {
              schema: resolver(z.object({ ZipFile: z.file().exactOptional() })),
            },
          },
          description: 'Zip file base64 encoded',
          headers: {
            Location: {
              schema: {
                description: 'path of the person created',
                example: '/spaces/P468486/zip/P6JFH4684',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P198746'] }) })),
    validator(
      'json',
      z.object({
        DocumentId: z.array(z.string().meta({ examples: ['POFA872498'] })).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/folders/:folderId/persons/:memberId',
    describeRoute({
      description: 'return the access of a person in a customer contract',
      responses: { '200': PersonAccessResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        memberId: z.string().meta({ examples: ['P18784'] }),
        folderId: z.string().meta({ examples: ['T18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId',
    describeRoute({
      description: 'Add/Modify/Delete a person in a customer contract (except manager)',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        memberId: z.string().meta({ examples: ['P18784'] }),
        folderId: z.string().meta({ examples: ['T18784'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Groups: z
          .union([
            z.literal('tax'),
            z.literal('wealth management'),
            z.literal('social'),
            z.literal('social manager'),
            z.literal('purchases'),
            z.literal('sales'),
            z.literal('legal'),
            z.literal('accounting'),
          ])
          .meta({ examples: [['social', 'legal']] })
          .exactOptional(),
        IsAdmin: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        Role: z
          .enum(['collaborator', 'assistant', 'empty'])
          .meta({ examples: ['collaborator'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId/activeaccess',
    describeRoute({ description: 'open an access', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        memberId: z.string().meta({ examples: ['P18784'] }),
        folderId: z.string().meta({ examples: ['T18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId/unactiveaccess',
    describeRoute({ description: 'close an access', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        memberId: z.string().meta({ examples: ['P18784'] }),
        folderId: z.string().meta({ examples: ['T18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/folders/:folderId/persons/:personId/guest-in-space',
    describeRoute({
      description: 'invite a owner in a space',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        folderId: z.string().meta({ examples: ['T198NFNIAJFAA46'] }),
        personId: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        id: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator('json', InvitationPersonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups',
    describeRoute({ description: 'Returns list of groups', responses: { '200': GroupResponse } }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    validator(
      'query',
      z.object({
        Name: z
          .string()
          .meta({ examples: ['RH'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/groups',
    describeRoute({
      description: 'Add a group in a Space',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of company entity created',
          headers: {
            Location: {
              schema: {
                description: 'path of the group created',
                example: '/spaces/P468486/groups/P6JFH4FGFGGz84',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['T198746'] }) })),
    validator(
      'json',
      z.object({
        EndDate: z
          .string()
          .meta({ examples: ['20160203'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['RH'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups/all',
    describeRoute({
      description: 'Returns list of groups even archived of the space',
      responses: { '200': GroupResponse },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    validator(
      'query',
      z.object({
        Name: z
          .string()
          .meta({ examples: ['RH'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups/:groupId',
    describeRoute({ description: 'Returns a group', responses: { '200': OneGroupResponse } }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646476'] }),
        groupId: z.string().meta({ examples: ['P15646476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId',
    describeRoute({ description: 'Modify a group', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P187867864'] }),
        groupId: z.string().meta({ examples: ['P1863763784'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        EndDate: z
          .string()
          .meta({ examples: ['20160203'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['RH'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/groups/:groupId/folders/:folderId',
    describeRoute({
      description: 'delete access to a folder for a group',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P187867864'] }),
        groupId: z.string().meta({ examples: ['P1863763784'] }),
        folderId: z.string().meta({ examples: ['P1863763784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId/folders/:folderId',
    describeRoute({
      description: 'Add access to a folder for a group',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P187867864'] }),
        groupId: z.string().meta({ examples: ['P1863763784'] }),
        folderId: z.string().meta({ examples: ['P1863763784'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Right: z
          .enum(['read', 'write'])
          .meta({ examples: ['read'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/groups/:groupId/persons/:memberId',
    describeRoute({
      description: 'Delete a person of a group',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P187867864'] }),
        groupId: z.string().meta({ examples: ['P1863763784'] }),
        memberId: z.string().meta({ examples: ['P1863763784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId/persons/:memberId',
    describeRoute({
      description: 'Add a person to a group',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P187867864'] }),
        groupId: z.string().meta({ examples: ['P1863763784'] }),
        memberId: z.string().meta({ examples: ['P1863763784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/legal',
    describeRoute({
      description: 'Returns legal information of a space (except private)',
      responses: { '200': OneLegalResponse },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/legal',
    describeRoute({
      description: 'Modify legal information of a Space (except private)',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
    validator('json', LegalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/logo',
    describeRoute({
      description: 'Returns a space with the logo',
      responses: { '200': OneSpaceWithLogoResponse },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons',
    describeRoute({ description: 'Returns list of persons', responses: { '200': PersonResponse } }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    validator(
      'query',
      z.object({
        Function: z
          .string()
          .meta({ examples: ['employee'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Germain'] })
          .exactOptional(),
        Validated: z
          .enum(['true', 'false'])
          .meta({ examples: ['true'] })
          .exactOptional(),
        Email: z
          .string()
          .meta({ examples: ['maxgermain@maxgermain.com'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons',
    describeRoute({
      description: 'Add a Person in a Space',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of person created',
          headers: {
            Location: {
              schema: {
                description: 'path of the person created',
                example: '/spaces/P468486/persons/P6JFH4684',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P198746'] }) })),
    validator(
      'json',
      z.object({
        Address: z
          .object({
            City: z
              .string()
              .meta({ examples: ['Paris'] })
              .exactOptional(),
            Complement: z
              .string()
              .meta({ examples: ['batiment A'] })
              .exactOptional(),
            Country: z
              .string()
              .meta({ examples: ['France'] })
              .exactOptional(),
            Street: z
              .string()
              .meta({ examples: ['2, rue du chateau'] })
              .exactOptional(),
            ZipCode: z
              .string()
              .meta({ examples: ['75001'] })
              .exactOptional(),
          })
          .exactOptional(),
        ArchivalDate: z
          .string()
          .meta({ examples: ['20160203'] })
          .exactOptional(),
        Birth: z
          .object({
            Date: z
              .int()
              .meta({ examples: [19671231] })
              .exactOptional(),
            Place: z
              .string()
              .meta({ examples: ['Lille'] })
              .exactOptional(),
          })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my brother'] })
          .exactOptional(),
        Email: z
          .string()
          .meta({ examples: ['bertrand@monmail.com'] })
          .exactOptional(),
        FirstName: z
          .string()
          .meta({ examples: ['Bertrand'] })
          .exactOptional(),
        Mobile: z
          .string()
          .meta({ examples: ['+33606060606'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
        Sex: z
          .enum(['male', 'female'])
          .meta({ examples: ['male'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/all',
    describeRoute({
      description: 'Returns list of persons even persons archived',
      responses: { '200': PersonResponse },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    validator(
      'query',
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Germain'] })
          .exactOptional(),
        Function: z
          .string()
          .meta({ examples: ['employee'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
        Validated: z
          .enum(['true', 'false'])
          .meta({ examples: ['true'] })
          .exactOptional(),
        Email: z
          .string()
          .meta({ examples: ['maxgermain@maxgermain.com'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/persons/:memberId/player',
    describeRoute({
      description: 'Modify the role of a person',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        memberId: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        ClientManagement: z.enum(['no', 'manager', 'adn']).exactOptional(),
        IsAdmin: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        Player: z
          .enum(['guest', 'owner', 'manager', 'assistant', 'collaborator'])
          .meta({ examples: ['guest'] }),
        PlayerEnd: z
          .string()
          .meta({ examples: ['20210203'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId',
    describeRoute({ description: 'Returns a person', responses: { '200': OnePersonResponse } }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646476'] }),
        personId: z.string().meta({ examples: ['T18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/persons/:personId',
    describeRoute({ description: 'delete a person', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/persons/:personId',
    describeRoute({ description: 'Modify a person', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Address: z
          .object({
            City: z
              .string()
              .meta({ examples: ['Paris'] })
              .exactOptional(),
            Complement: z
              .string()
              .meta({ examples: ['batiment A'] })
              .exactOptional(),
            Country: z
              .string()
              .meta({ examples: ['France'] })
              .exactOptional(),
            Street: z
              .string()
              .meta({ examples: ['2, rue du chateau'] })
              .exactOptional(),
            ZipCode: z
              .string()
              .meta({ examples: ['75001'] })
              .exactOptional(),
          })
          .exactOptional(),
        ArchivalDate: z
          .string()
          .meta({ examples: ['20160203'] })
          .exactOptional(),
        Birth: z
          .object({
            Date: z
              .int()
              .meta({ examples: [19671231] })
              .exactOptional(),
            Place: z
              .string()
              .meta({ examples: ['Lille'] })
              .exactOptional(),
          })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my brother'] })
          .exactOptional(),
        Email: z
          .string()
          .meta({ examples: ['bertrand@monmail.com'] })
          .exactOptional(),
        FirstName: z
          .string()
          .meta({ examples: ['Bertrand'] })
          .exactOptional(),
        Mobile: z
          .string()
          .meta({ examples: ['+33606060606'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
        Sex: z
          .enum(['male', 'female'])
          .meta({ examples: ['male'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/details',
    describeRoute({
      description: 'Returns all details of a person',
      responses: { '200': DetailsResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646476'] }),
        personId: z.string().meta({ examples: ['T18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons/:personId/details',
    describeRoute({
      description: 'Replace or Add a contact detail for a person',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Address: z
          .object({
            City: z
              .string()
              .meta({ examples: ['Paris'] })
              .exactOptional(),
            Complement: z
              .string()
              .meta({ examples: ['batiment A'] })
              .exactOptional(),
            Country: z
              .string()
              .meta({ examples: ['France'] })
              .exactOptional(),
            Street: z
              .string()
              .meta({ examples: ['2, rue du chateau'] })
              .exactOptional(),
            ZipCode: z
              .string()
              .meta({ examples: ['75001'] })
              .exactOptional(),
          })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['Office'] })
          .exactOptional(),
        Email: z.array(z.string().meta({ examples: [['bertrand@monmail.com']] })).exactOptional(),
        Phone: z.array(z.string().meta({ examples: [['+33606060606']] })).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/persons/:personId/details/:designation',
    describeRoute({
      description: 'delete a contact detail for a person',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
        designation: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/folders',
    describeRoute({
      description: 'Returns list of folders with exceptionnal access of the person personId',
      responses: { '200': FolderResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646476'] }),
        personId: z.string().meta({ examples: ['T18784'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/groups',
    describeRoute({
      description: 'Returns list of groups of the person personId',
      responses: { '200': GroupResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646476'] }),
        personId: z.string().meta({ examples: ['T18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/portfolios',
    describeRoute({
      description: 'Returns list of portfolios of the person personId',
      responses: { '200': PortfoliosResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646476'] }),
        personId: z.string().meta({ examples: ['T18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons/:personId/portfolios',
    describeRoute({
      description: 'Create a portfolio for the person personId',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['P1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of the portfolio created',
          headers: {
            Location: {
              schema: {
                description: 'path of the portfolio created',
                example: '/spaces/P468486/persons/P6JFH4FGFGGz84/portfolios/PM6965TUGA',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198746'] }),
        personId: z.string().meta({ examples: ['T18784'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        ArchivalDate: z
          .string()
          .meta({ examples: ['20160203'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['My Portfolio'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/portfolios/:portfolioId/persons/:memberId',
    describeRoute({
      description: 'Add/Modify/Delete a person in a portfolio (except manager)',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        memberId: z.string().meta({ examples: ['P18784'] }),
        portfolioId: z.string().meta({ examples: ['T18784'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Apply: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        Groups: z
          .union([
            z.literal('tax'),
            z.literal('wealth management'),
            z.literal('social'),
            z.literal('social manager'),
            z.literal('purchases'),
            z.literal('sales'),
            z.literal('legal'),
            z.literal('accounting'),
          ])
          .meta({ examples: [['social', 'legal']] })
          .exactOptional(),
        IsAdmin: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        Role: z
          .enum(['collaborator', 'assistant', 'empty'])
          .meta({ examples: ['collaborator'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/professional-vehicles',
    describeRoute({
      description: 'Returns list of professionalvehicles for the space {id}',
      responses: { '200': ProfessionalVehicleResponse },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    validator(
      'query',
      z.object({
        Designation: z
          .string()
          .meta({ examples: ['peugeot'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/professional-vehicles',
    describeRoute({
      description: 'Create a professional vehicle for the space',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of the professional vehicle created',
          headers: {
            Location: {
              schema: {
                description: 'path of the professional vehicle created',
                example: '/spaces/P468486/professionalvehicles/T6JFH4FGFGGz84/',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P198746'] }) })),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Brand: z
          .string()
          .meta({ examples: ['Renault'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['Peugeot Lyon'] })
          .exactOptional(),
        CompanyTax: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        DateIn: z
          .string()
          .meta({ examples: ['20201802'] })
          .exactOptional(),
        DateOut: z
          .string()
          .meta({ examples: ['20201802'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['peugeot siège'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'clio']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        Model: z
          .string()
          .meta({ examples: ['Clio'] })
          .exactOptional(),
        RegistrationDate: z
          .string()
          .meta({ examples: ['20181231'] })
          .exactOptional(),
        RegistrationNumber: z
          .string()
          .meta({ examples: ['AA001AA'] })
          .exactOptional(),
        Type: z
          .string()
          .meta({ examples: ['car'] })
          .exactOptional(),
        Value: z
          .number()
          .meta({ examples: [1500.23] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/settings/nf203/logs',
    describeRoute({
      description: 'Returns state of activation of logs',
      responses: { '200': LogsResponse },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/settings/nf203/logs',
    describeRoute({
      description: 'Enable/Disable logs',
      responses: { '204': { description: 'Nothing' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P198746'] }) })),
    validator(
      'json',
      z.object({
        Enabled: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/status',
    describeRoute({
      description: 'Returns all status of the space',
      responses: { '200': StatusResponse },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/status',
    describeRoute({
      description: 'Replace or Add a status',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
    validator(
      'json',
      z.object({
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my first code'] })
          .exactOptional(),
        Label: z
          .string()
          .meta({ examples: ['code 1'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/status/:code',
    describeRoute({
      description: 'delete a status of the space',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        code: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/tax-contracts',
    describeRoute({
      description: 'Returns list of tax contracts for the space {id}',
      responses: { '200': TaxContractResponse },
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/tax-contracts',
    describeRoute({
      description: 'Create a tax contract for the space',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of the tax contract created',
          headers: {
            Location: {
              schema: {
                description: 'path of the tax contract created',
                example: '/spaces/P468486/taxcontract/T6JFH4FGFGGz84/',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P198746'] }) })),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['ogm of the company'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['année 2019'] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20181231'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        Start: z
          .string()
          .meta({ examples: ['20180101'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/triggers',
    describeRoute({
      description: 'Returns list of triggers for the space {id}',
      responses: { '200': TriggersResponse },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/triggers/:name',
    describeRoute({
      description: 'Creates a trigger for the space id',
      responses: { '201': { description: 'nothing' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198746'] }),
        name: z.string().meta({ examples: ['collect'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/triggers/:name',
    describeRoute({
      description: 'Deletes a trigger for the space id',
      responses: { '204': { description: 'nothing' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198746'] }),
        name: z.string().meta({ examples: ['collect'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/common-folders/:id',
    describeRoute({
      description: 'Delete a common folder',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/common-folders/:id',
    describeRoute({
      description: 'Modify a common folder',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        ArchivalDate: z
          .string()
          .meta({ examples: ['20160203'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/company-entities/:id/follow-ups',
    describeRoute({
      description: 'Returns folder of the company entity',
      responses: { '200': FolderResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/customers',
    describeRoute({
      description: 'Returns folder with Id and customer data',
      responses: { '200': CustomerResponse },
    }),
    validator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    validator(
      'query',
      z.object({
        CustomerNumber: z.string().exactOptional(),
        WithContractingPartner: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/customers/all',
    describeRoute({
      description: 'Returns folder with Id and customer data (even archived)',
      responses: { '200': CustomerResponse },
    }),
    validator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    validator(
      'query',
      z.object({
        CustomerNumber: z.string().exactOptional(),
        WithContractingPartner: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents',
    describeRoute({
      description: 'Returns documents of the folder',
      responses: { '200': DocumentSearchResponse },
    }),
    validator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    validator(
      'query',
      z.object({
        FullText: z
          .string()
          .meta({ examples: ['durand'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
        Class: z
          .string()
          .meta({ examples: ['payslip'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/documents/:documentId',
    describeRoute({ description: 'modify a doc', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201802] })
              .exactOptional(),
          })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/extend',
    describeRoute({
      description: 'read the data of a document',
      responses: { '200': DocumentDataResponse },
    }),
    validator(
      'param',
      z.object({
        documentId: z.string().meta({ examples: ['P15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/extend',
    describeRoute({
      description: 'Add a data to a document',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['P1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        documentId: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/folders',
    describeRoute({
      description: 'Returns versions of the document',
      responses: { '200': OneDocumentFoldersResponse },
    }),
    validator(
      'param',
      z.object({
        documentId: z.string().meta({ examples: ['P15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/mailing',
    describeRoute({
      description: 'send by mail a document',
      responses: { '200': MailingResponse },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        documentId: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Address: z
          .object({
            City: z
              .string()
              .meta({ examples: ['Paris'] })
              .exactOptional(),
            Complement: z
              .string()
              .meta({ examples: ['batiment A'] })
              .exactOptional(),
            Country: z
              .string()
              .meta({ examples: ['France'] })
              .exactOptional(),
            Street: z
              .string()
              .meta({ examples: ['2, rue du chateau'] })
              .exactOptional(),
            ZipCode: z
              .string()
              .meta({ examples: ['75001'] })
              .exactOptional(),
          })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Société Dupond'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/mailingprice',
    describeRoute({
      description: 'returns the number of pages and the price of the pdf to send by mail',
      responses: { '200': MailingResponse },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        documentId: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/versions',
    describeRoute({
      description: 'Returns versions of the document',
      responses: { '200': DocumentResponse },
    }),
    validator(
      'param',
      z.object({
        documentId: z.string().meta({ examples: ['P15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/versions',
    describeRoute({
      description: 'Add a version to a document and set it as current',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['P1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        documentId: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        File: z
          .object({
            Content64Encoded: z
              .string()
              .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['MonDocument.pdf'] })
              .exactOptional(),
          })
          .exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        File: z.file().exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/versions/current',
    describeRoute({
      description: 'Returns current version of the document',
      responses: { '200': CurrentDocumentResponse },
    }),
    validator(
      'param',
      z.object({
        documentId: z.string().meta({ examples: ['P15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/access',
    describeRoute({
      description: 'Returns accesses of one document',
      responses: { '200': OneAccessDocumentResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/accounting',
    describeRoute({
      description: 'Returns the document with the accounting property',
      responses: { '200': OneAccountingResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/download',
    describeRoute({
      description: 'Returns content of one document',
      responses: { '200': OneDocumentResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employees',
    describeRoute({
      description: 'Returns folders with Id and employee data',
      responses: { '200': EmployeeResponse },
    }),
    validator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    validator(
      'query',
      z.object({
        SSNumber: z.string().exactOptional(),
        EmployeeNumber: z.string().exactOptional(),
        WithContractingPartner: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employees/all',
    describeRoute({
      description: 'Returns folders with Id and employee data (even archived)',
      responses: { '200': EmployeeResponse },
    }),
    validator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    validator(
      'query',
      z.object({
        SSNumber: z.string().exactOptional(),
        EmployeeNumber: z.string().exactOptional(),
        WithContractingPartner: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employers',
    describeRoute({
      description: 'Returns folders with Id and employer data',
      responses: { '200': EmployeeResponse },
    }),
    validator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    validator(
      'query',
      z.object({
        EmployeeNumber: z.string().exactOptional(),
        WithContractingPartner: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employers/all',
    describeRoute({
      description: 'Returns folders with Id and employer data (even archived)',
      responses: { '200': EmployeeResponse },
    }),
    validator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    validator(
      'query',
      z.object({
        EmployeeNumber: z.string().exactOptional(),
        WithContractingPartner: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/extend',
    describeRoute({
      description: 'read the data of a space',
      responses: { '200': OneSpaceWithExtendResponse },
    }),
    validator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/extend',
    describeRoute({
      description: 'Add a data to a space',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['P1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    validator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders',
    describeRoute({
      description: 'Returns folders of the space',
      responses: { '200': FolderResponse },
    }),
    validator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    validator(
      'query',
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Secrétariat juridique'] })
          .exactOptional(),
        Keywords: z
          .string()
          .meta({ examples: ['juridique'] })
          .exactOptional(),
        RootFolders: z
          .literal('all')
          .meta({ examples: ['all'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
        Class: z
          .string()
          .meta({ examples: ['social'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/all',
    describeRoute({
      description: 'Returns folders of the space (even archived)',
      responses: { '200': FolderResponse },
    }),
    validator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    validator(
      'query',
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Secrétariat juridique'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
        Keywords: z
          .string()
          .meta({ examples: ['juridique'] })
          .exactOptional(),
        Class: z
          .string()
          .meta({ examples: ['social'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/bank-statements/:documentId',
    describeRoute({
      description: 'delete a bank statement',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/bank-statements/:documentId',
    describeRoute({
      description: 'modify a bank statement',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Balance: z
          .number()
          .meta({ examples: [1352.63] })
          .exactOptional(),
        Number: z
          .number()
          .meta({ examples: ['10015848'] })
          .exactOptional(),
        StatementDate: z
          .string()
          .meta({ examples: ['20160801'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/contractual-documents/:documentId',
    describeRoute({
      description: 'delete a contractual document',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/contractual-documents/:documentId',
    describeRoute({
      description: 'modify a contractual document',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Amount: z
          .string()
          .meta({ examples: ['1001.36'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['contrat client'] })
          .exactOptional(),
        Reference: z
          .string()
          .meta({ examples: ['151465AFHIA'] })
          .exactOptional(),
        StartDate: z
          .string()
          .meta({ examples: ['20181128'] })
          .exactOptional(),
        Type: z
          .enum([
            'contract',
            'engagement-letter',
            'amendment',
            'purchase-order',
            'delivery-order',
            'quotation',
            'other',
          ])
          .meta({ examples: ['quotation'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/corporate-tax-declarations/:documentId',
    describeRoute({
      description: 'delete a corporate tax declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/corporate-tax-declarations/:documentId',
    describeRoute({
      description: 'modify a coporate tax declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Amount: z
          .float32()
          .meta({ examples: [132.63] })
          .exactOptional(),
        DeclarationDate: z
          .string()
          .meta({ examples: ['20160801'] })
          .exactOptional(),
        Order: z
          .enum(['1st advance', '2nd advance', '3rd advance', '4th advance', 'regularization'])
          .meta({ examples: ['1st advance'] })
          .exactOptional(),
        Rate: z
          .float32()
          .meta({ examples: [10.63] })
          .exactOptional(),
        TaxBase: z
          .float32()
          .meta({ examples: [123.36] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/expense-proofs/:documentId',
    describeRoute({
      description: 'delete an expense proof',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/expense-proofs/:documentId',
    describeRoute({
      description: 'modify an expense report',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Account: z
          .enum(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES'])
          .meta({ examples: ['CAB'] })
          .exactOptional(),
        ArchivalDate: z
          .string()
          .meta({ examples: [20211231] })
          .exactOptional(),
        BeforeVAT: z
          .number()
          .meta({ examples: [1000] })
          .exactOptional(),
        ExpenseDate: z
          .string()
          .meta({ examples: ['20200202'] })
          .exactOptional(),
        ExpenseReportId: z
          .string()
          .meta({ examples: ['PFOIAHF874984'] })
          .exactOptional(),
        Provider: z
          .string()
          .meta({ examples: ['G7'] })
          .exactOptional(),
        Reason: z
          .string()
          .meta({ examples: ['taxi'] })
          .exactOptional(),
        Status: z
          .enum(['R', 'V', 'W'])
          .meta({ examples: ['R'] })
          .exactOptional(),
        VAT: z
          .number()
          .meta({ examples: [19.5] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/expense-reports/:documentId',
    describeRoute({
      description: 'delete an expense report',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/expense-reports/:documentId',
    describeRoute({
      description: 'modify an expense report',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        BeforeVAT: z
          .number()
          .meta({ examples: [1000] })
          .exactOptional(),
        ExpenseDate: z
          .string()
          .meta({ examples: ['20200202'] })
          .exactOptional(),
        InclVAT: z
          .number()
          .meta({ examples: [1200] })
          .exactOptional(),
        ProcessingDate: z
          .string()
          .meta({ examples: ['20200203'] })
          .exactOptional(),
        VAT: z
          .number()
          .meta({ examples: [19.5] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/invoices/:documentId',
    describeRoute({
      description: 'delete an invoice document',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/invoices/:documentId',
    describeRoute({ description: 'modify a invoice', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        BeforeVAT: z
          .number()
          .meta({ examples: [1000] })
          .exactOptional(),
        DueDate: z
          .string()
          .meta({ examples: [20190130] })
          .exactOptional(),
        InclVAT: z
          .number()
          .meta({ examples: [1200] })
          .exactOptional(),
        InvoiceDate: z
          .string()
          .meta({ examples: ['20200202'] })
          .exactOptional(),
        Number: z
          .string()
          .meta({ examples: ['036459879874'] })
          .exactOptional(),
        PaymentDate: z
          .string()
          .meta({ examples: [20190131] })
          .exactOptional(),
        Type: z
          .enum([
            'commercial-invoice',
            'credit-note',
            'amending-invoice',
            'self-billing',
            'credit-self-billing',
            'down-payment-invoice',
            'informations-invoice',
          ])
          .meta({ examples: ['commercial-invoice'] })
          .exactOptional(),
        VAT: z
          .number()
          .meta({ examples: [19.5] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:folderId/nominative-social-declarations/:documentId',
    describeRoute({
      description: 'get a nominative social declaration',
      responses: { '200': OneNSDResponse },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/other-taxes/:documentId',
    describeRoute({
      description: 'delete a tax declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/other-taxes/:documentId',
    describeRoute({
      description: 'modify an other tax declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Amount: z
          .float32()
          .meta({ examples: [132.63] })
          .exactOptional(),
        DeclarationDate: z
          .string()
          .meta({ examples: ['20160801'] })
          .exactOptional(),
        Reference: z
          .string()
          .meta({ examples: ['décla CFE'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId',
    describeRoute({ description: 'delete a payroll', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId',
    describeRoute({ description: 'modify a payroll', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Begin: z
          .string()
          .meta({ examples: ['20160801'] })
          .exactOptional(),
        EmployeeContributions: z
          .float32()
          .meta({ examples: [1352.63] })
          .exactOptional(),
        EmployerContributions: z
          .float32()
          .meta({ examples: [132.63] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20160831'] })
          .exactOptional(),
        NetAmount: z
          .float32()
          .meta({ examples: [1005.63] })
          .exactOptional(),
        TotalGrossAmount: z
          .float32()
          .meta({ examples: [1548.63] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId/refresh',
    describeRoute({
      description: 'recalculate a payroll',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of the payroll generated',
        },
        '204': { description: 'OK' },
      },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    describeRoute({ description: 'delete a payslip', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    describeRoute({ description: 'modify a payslip', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Begin: z
          .string()
          .meta({ examples: ['20160801'] })
          .exactOptional(),
        EmployeeContributions: z
          .float32()
          .meta({ examples: [2000.5] })
          .exactOptional(),
        EmployerContributions: z
          .float32()
          .meta({ examples: [400.5] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20160831'] })
          .exactOptional(),
        FixedGrossAmount: z
          .float32()
          .meta({ examples: [1352.63] })
          .exactOptional(),
        NetAmount: z
          .float32()
          .meta({ examples: [1005.63] })
          .exactOptional(),
        TotalGrossAmount: z
          .float32()
          .meta({ examples: [1548.63] })
          .exactOptional(),
        Vacation: z
          .float32()
          .meta({ examples: [20.5] })
          .exactOptional(),
        VariableGrossAmount: z
          .float32()
          .meta({ examples: [132.63] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/social-contracts/:documentId',
    describeRoute({
      description: 'delete a social contract',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/social-contracts/:documentId',
    describeRoute({
      description: 'modify a social contract',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        ContractDate: z
          .string()
          .meta({ examples: ['20190202'] })
          .exactOptional(),
        ContractDuration: z
          .string()
          .meta({ examples: ['6 mois'] })
          .exactOptional(),
        ContractualChange: z
          .string()
          .meta({ examples: ['augmentation'] })
          .exactOptional(),
        Position: z
          .string()
          .meta({ examples: ['cadre'] })
          .exactOptional(),
        WageDevelopments: z
          .float32()
          .meta({ examples: [1548.63] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/social-declarations/:documentId',
    describeRoute({
      description: 'delete a social declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/social-declarations/:documentId',
    describeRoute({
      description: 'modify a social declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Amount: z
          .float32()
          .meta({ examples: [132.63] })
          .exactOptional(),
        DeclarationDate: z
          .string()
          .meta({ examples: ['20160801'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/vat-declarations/:documentId',
    describeRoute({
      description: 'delete a VAT declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/vat-declarations/:documentId',
    describeRoute({
      description: 'modify a vat declaration',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Begin: z
          .string()
          .meta({ examples: ['20160801'] })
          .exactOptional(),
        CollectedVAT: z
          .float32()
          .meta({ examples: [1548.63] })
          .exactOptional(),
        CreditVAT: z
          .float32()
          .meta({ examples: [400.5] })
          .exactOptional(),
        DeductibleVAT: z
          .float32()
          .meta({ examples: [20.5] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20160831'] })
          .exactOptional(),
        ExemptTurnover: z
          .float32()
          .meta({ examples: [132.63] })
          .exactOptional(),
        Number: z
          .string()
          .meta({ examples: ['153126'] })
          .exactOptional(),
        PayableVAT: z
          .float32()
          .meta({ examples: [2000.5] })
          .exactOptional(),
        TaxableTurnover: z
          .float32()
          .meta({ examples: [1352.63] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id',
    describeRoute({
      description: 'Returns folder with Id',
      responses: { '200': OneFolderResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id',
    describeRoute({
      description: 'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate)',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/accounting-year',
    describeRoute({
      description: 'delete an AccountingYear',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/accounting-year',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and AccountingYear data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['ogm of the company'] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20181231'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        NetIncome: z
          .number()
          .meta({ examples: [52634.36] })
          .exactOptional(),
        NetPosition: z
          .number()
          .meta({ examples: [14580.36] })
          .exactOptional(),
        Start: z
          .string()
          .meta({ examples: ['20180101'] })
          .exactOptional(),
        Tax: z
          .number()
          .meta({ examples: [45698.36] })
          .exactOptional(),
        TaxableIncome: z
          .number()
          .meta({ examples: [869523.36] })
          .exactOptional(),
        Turnover: z
          .number()
          .meta({ examples: [1025.36] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/accountings',
    describeRoute({
      description:
        'Returns accountings documents of the folder (results and taxation or accountingyear)',
      responses: { '200': AccountingResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Date: z
          .string()
          .meta({ examples: ['20160321,null'] })
          .exactOptional(),
        FolderDate: z
          .string()
          .meta({ examples: ['20180306,null'] })
          .exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Accounting'] })
          .exactOptional(),
        Workbook: z
          .string()
          .meta({ examples: ['Accounting'] })
          .exactOptional(),
        Class: z
          .string()
          .meta({ examples: ['Invoice'] })
          .exactOptional(),
        AccountedOn: z
          .string()
          .meta({ examples: ['20180201,null'] })
          .exactOptional(),
        WithFolders: z
          .string()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/accountings-journal',
    describeRoute({
      description: 'journal of accountings document delivered to a customer',
      responses: { '200': AccountingsJournalResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        DeliveryDate: z
          .string()
          .meta({ examples: ['20191123082536,null'] })
          .exactOptional(),
        AccountingDate: z
          .string()
          .meta({ examples: ['20170215,null'] })
          .exactOptional(),
        Number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: ['12,17'] })
          .exactOptional(),
        Workbook: z
          .string()
          .meta({ examples: ['cashwoucher'] })
          .exactOptional(),
        YearMonth: z
          .string()
          .meta({ examples: ['201802'] })
          .exactOptional(),
        Class: z
          .string()
          .meta({ examples: ['invoice'] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['delivered'] })
          .exactOptional(),
        TargetFolderName: z
          .string()
          .meta({ examples: ['Exercice*'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/bank',
    describeRoute({
      description: 'Returns folder with Id and bank data',
      responses: { '200': OneBankResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/bank',
    describeRoute({
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Bank data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/bank',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Bank data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['pieces company'] })
          .exactOptional(),
        ContractReference: z
          .string()
          .meta({ examples: ['13587449420F'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['client pièces détachées'] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20190101'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        Start: z
          .string()
          .meta({ examples: ['20180630'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/bank-statements',
    describeRoute({
      description: 'Returns bank statements of the folder bank',
      responses: { '200': BankStatementResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Date: z
          .string()
          .meta({ examples: ['20160321, null'] })
          .exactOptional(),
        Number: z
          .string()
          .meta({ examples: ['201603'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/bank-statements',
    describeRoute({
      description: 'Add a bank statement in a folder bank',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/bankstatements/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          Balance: z
            .number()
            .meta({ examples: [1352.63] })
            .exactOptional(),
          DocumentId: z
            .string()
            .meta({ examples: ['PBUFBAUBF1531'] })
            .exactOptional(),
          Number: z
            .number()
            .meta({ examples: ['10015848'] })
            .exactOptional(),
          StatementDate: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
        }),
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Balance: z
            .number()
            .meta({ examples: [1352.63] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['MonDocument.pdf'] })
                .exactOptional(),
            })
            .exactOptional(),
          Number: z
            .number()
            .meta({ examples: ['10015848'] })
            .exactOptional(),
          StatementDate: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
        }),
      ]),
    ),
    validator(
      'form',
      z.object({
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Balance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1352.63] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        File: z.file().exactOptional(),
        Number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['10015848'] })
          .exactOptional(),
        StatementDate: z
          .string()
          .meta({ examples: ['20160801'] })
          .exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/collective-decision',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Collective Decision data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['ogm of the company'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20180202'] })
          .exactOptional(),
        DividendDistributions: z
          .number()
          .meta({ examples: [1025.36] })
          .exactOptional(),
        DividendDistributionsDate: z
          .string()
          .meta({ examples: ['20180203'] })
          .exactOptional(),
        Event: z
          .enum([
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
          ])
          .meta({
            description:
              "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
            examples: ['EGM'],
          })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/common-folders',
    describeRoute({
      description: 'Returns common folders of a folder',
      responses: { '200': FolderResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Folder one'] })
          .exactOptional(),
        Keywords: z
          .string()
          .meta({ examples: ['juridique'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/common-folders',
    describeRoute({
      description: 'Add a common folder in another folder',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: 'spaces/P464864/folders/PFJOJAF14546/common-folders/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        ArchivalDate: z
          .string()
          .meta({ examples: ['20160203'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
        Rights: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/common-folders/all',
    describeRoute({
      description: 'Returns common folders (even archived) of a folder',
      responses: { '200': FolderResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Name: z
          .string()
          .meta({ examples: ['Folder one'] })
          .exactOptional(),
        Keywords: z
          .string()
          .meta({ examples: ['juridique'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contracting-partner',
    describeRoute({
      description: 'Returns all contracting partners of a contract',
      responses: { '200': ContractingPartnerResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contracting-partner/space',
    describeRoute({
      description: 'Returns collector space of a contract',
      responses: { '200': ContractingPartnerResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contractual-documents',
    describeRoute({
      description: 'Returns documents of the folder',
      responses: { '200': ContractualDocumentResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Date: z
          .string()
          .meta({ examples: ['20160321,null'] })
          .exactOptional(),
        FolderDate: z
          .string()
          .meta({ examples: ['20180306,null'] })
          .exactOptional(),
        Type: z
          .enum([
            'contract',
            'engagement-letter',
            'amendment',
            'purchase-order',
            'delivery-order',
            'quotation',
            'other',
          ])
          .meta({ examples: ['amendment'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/contractual-documents',
    describeRoute({
      description: 'Add a document in a folder',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/contractual-documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          Amount: z
            .string()
            .meta({ examples: ['1001.36'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['contrat client'] })
            .exactOptional(),
          DocumentId: z
            .string()
            .meta({ examples: ['PBUFBAUBF1531'] })
            .exactOptional(),
          Reference: z
            .string()
            .meta({ examples: ['151465AFHIA'] })
            .exactOptional(),
          StartDate: z
            .string()
            .meta({ examples: ['20181128'] })
            .exactOptional(),
          Type: z
            .enum([
              'contract',
              'engagement-letter',
              'amendment',
              'purchase-order',
              'delivery-order',
              'quotation',
              'other',
            ])
            .meta({ examples: ['quotation'] })
            .exactOptional(),
        }),
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Amount: z
            .string()
            .meta({ examples: ['1001.36'] })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          Designation: z
            .string()
            .meta({ examples: ['contrat client'] })
            .exactOptional(),
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['MonDocument.pdf'] })
                .exactOptional(),
            })
            .exactOptional(),
          Reference: z
            .string()
            .meta({ examples: ['151465AFHIA'] })
            .exactOptional(),
          StartDate: z
            .string()
            .meta({ examples: ['20181128'] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
          Type: z
            .enum([
              'contract',
              'engagement-letter',
              'amendment',
              'purchase-order',
              'delivery-order',
              'quotation',
              'other',
            ])
            .meta({ examples: ['quotation'] })
            .exactOptional(),
        }),
      ]),
    ),
    validator(
      'form',
      z.object({
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        Amount: z
          .string()
          .meta({ examples: ['1001.36'] })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['contrat client'] })
          .exactOptional(),
        File: z.file().exactOptional(),
        Reference: z
          .string()
          .meta({ examples: ['151465AFHIA'] })
          .exactOptional(),
        StartDate: z
          .string()
          .meta({ examples: ['20181128'] })
          .exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
        Type: z
          .enum([
            'contract',
            'engagement-letter',
            'amendment',
            'purchase-order',
            'delivery-order',
            'quotation',
            'other',
          ])
          .meta({ examples: ['quotation'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contractual-relationship',
    describeRoute({
      description: 'Returns folder with Id and contractual-relationship data',
      responses: { '200': OneContractualRelationshipResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/coporate-tax-declarations',
    describeRoute({
      description: 'Returns corporate tax declarations',
      responses: { '200': CorporateTaxDeclarationResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Date: z
          .string()
          .meta({ examples: ['20160321, null'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/coporate-tax-declarations',
    describeRoute({
      description: 'Add a corporate tax declaration',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/coporatetaxdeclarations/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          Amount: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          DeclarationDate: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          DocumentId: z
            .string()
            .meta({ examples: ['PBUFBAUBF1531'] })
            .exactOptional(),
          Order: z
            .enum(['1st advance', '2nd advance', '3rd advance', '4th advance', 'regularization'])
            .meta({ examples: ['1st advance'] })
            .exactOptional(),
          Rate: z
            .float32()
            .meta({ examples: [10.63] })
            .exactOptional(),
          TaxBase: z
            .float32()
            .meta({ examples: [123.36] })
            .exactOptional(),
        }),
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Amount: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          DeclarationDate: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['MonDocument.pdf'] })
                .exactOptional(),
            })
            .exactOptional(),
          Order: z
            .enum(['1st advance', '2nd advance', '3rd advance', '4th advance', 'regularization'])
            .meta({ examples: ['1st advance'] })
            .exactOptional(),
          Rate: z
            .float32()
            .meta({ examples: [10.63] })
            .exactOptional(),
          TaxBase: z
            .float32()
            .meta({ examples: [123.36] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
        }),
      ]),
    ),
    validator(
      'form',
      z.object({
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        Amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [132.63] })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        DeclarationDate: z
          .string()
          .meta({ examples: ['20160801'] })
          .exactOptional(),
        File: z.file().exactOptional(),
        Order: z
          .enum(['1st advance', '2nd advance', '3rd advance', '4th advance', 'regularization'])
          .meta({ examples: ['1st advance'] })
          .exactOptional(),
        Rate: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [10.63] })
          .exactOptional(),
        TaxBase: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [123.36] })
          .exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/customer',
    describeRoute({
      description: 'Returns folder with Id and customer data',
      responses: { '200': OneCustomerResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/customer',
    describeRoute({
      description: 'delete a customer',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/customer',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Customer data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['pieces company'] })
          .exactOptional(),
        CustomerNumber: z
          .string()
          .meta({ examples: ['13587449420F'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['client pièces détachées'] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20190101'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        KeepOld: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        PortfolioId: z
          .string()
          .meta({ examples: ['T1OJFOAZ7449420F'] })
          .exactOptional(),
        SecondaryPortfolioId: z
          .string()
          .meta({ examples: ['T1OJFOAZ7449420F'] })
          .exactOptional(),
        Start: z
          .string()
          .meta({ examples: ['20180630'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/deliveries-journal',
    describeRoute({
      description: 'journal of documents delivered to a customer',
      responses: { '200': DeliveriesJournalResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        DeliveryDate: z
          .string()
          .meta({ examples: ['20191123082536,null'] })
          .exactOptional(),
        AccountingDate: z
          .string()
          .meta({ examples: ['20170215,null'] })
          .exactOptional(),
        Number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: ['12,17'] })
          .exactOptional(),
        Class: z
          .string()
          .meta({ examples: ['invoice'] })
          .exactOptional(),
        TargetFolderName: z
          .string()
          .meta({ examples: ['Exercice*'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/documents',
    describeRoute({
      description: 'Returns documents of the folder',
      responses: { '200': DocumentResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Date: z
          .string()
          .meta({ examples: ['20160321,null'] })
          .exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture EDF'] })
          .exactOptional(),
        FolderDate: z
          .string()
          .meta({ examples: ['20180306,null'] })
          .exactOptional(),
        Class: z
          .string()
          .meta({ examples: ['Contract'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/documents',
    describeRoute({
      description: 'Add a document in a folder',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['P1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          DocumentId: z
            .string()
            .meta({ examples: ['PBUFBAUBF1531'] })
            .exactOptional(),
        }),
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['MonDocument.pdf'] })
                .exactOptional(),
            })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
        }),
      ]),
    ),
    validator(
      'form',
      z.object({
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        File: z.file().exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/documents/:documentId/detach',
    describeRoute({
      description: 'Detach a doc of a folder',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/employee',
    describeRoute({
      description: 'Returns folder with Id and employee data',
      responses: { '200': OneEmployeeResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/employee',
    describeRoute({
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Employee data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/employee',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Employee data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['pieces company'] })
          .exactOptional(),
        ContractType: z
          .string()
          .meta({ examples: ['01'] })
          .exactOptional(),
        EmployeeNumber: z
          .string()
          .meta({ examples: ['13587FAZCD420F'] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20190101'] })
          .exactOptional(),
        Function: z
          .string()
          .meta({ examples: ['commercial'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        PostalMail: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        SSNumber: z
          .string()
          .meta({ examples: ['1542012365985215'] })
          .exactOptional(),
        Start: z
          .string()
          .meta({ examples: ['20180630'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-proofs',
    describeRoute({
      description: 'Returns expense proofs of the folder (social, followup or exchange)',
      responses: { '200': ExpenseProofResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Date: z
          .string()
          .meta({ examples: ['20160321,null'] })
          .exactOptional(),
        FolderDate: z
          .string()
          .meta({ examples: ['20180306,null'] })
          .exactOptional(),
        Status: z
          .enum(['R', 'W', 'V'])
          .meta({ examples: ['R'] })
          .exactOptional(),
        NoExpenseReport: z
          .stringbool()
          .meta({ examples: ['1'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/expense-proofs',
    describeRoute({
      description: 'Add a expense proof in a folder followup or exchange',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of expense proof created',
          headers: {
            Location: {
              schema: {
                description: 'path of the expense proof created',
                example: '/folders/PFJOJAF14546/expenseproofs/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          Account: z
            .enum(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES'])
            .meta({ examples: ['CAB'] })
            .exactOptional(),
          ArchivalDate: z
            .string()
            .meta({ examples: [20211231] })
            .exactOptional(),
          BeforeVAT: z
            .number()
            .meta({ examples: [1000] })
            .exactOptional(),
          DocumentId: z
            .string()
            .meta({ examples: ['PBUFBAUBF1531'] })
            .exactOptional(),
          ExpenseDate: z
            .string()
            .meta({ examples: ['20200202'] })
            .exactOptional(),
          ExpenseReportId: z
            .string()
            .meta({ examples: ['PFOIAHF874984'] })
            .exactOptional(),
          Provider: z
            .string()
            .meta({ examples: ['G7'] })
            .exactOptional(),
          Reason: z
            .string()
            .meta({ examples: ['taxi'] })
            .exactOptional(),
          Status: z
            .enum(['R', 'V', 'W'])
            .meta({ examples: ['R'] })
            .exactOptional(),
          VAT: z
            .number()
            .meta({ examples: [19.5] })
            .exactOptional(),
        }),
        z.object({
          Account: z
            .enum(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES'])
            .meta({ examples: ['CAB'] })
            .exactOptional(),
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          ArchivalDate: z
            .string()
            .meta({ examples: [20211231] })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          BeforeVAT: z
            .number()
            .meta({ examples: [1000] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          ExpenseDate: z
            .string()
            .meta({ examples: ['20200202'] })
            .exactOptional(),
          ExpenseReportId: z
            .string()
            .meta({ examples: ['PFOIAHF874984'] })
            .exactOptional(),
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['MonDocument.pdf'] })
                .exactOptional(),
            })
            .exactOptional(),
          Provider: z
            .string()
            .meta({ examples: ['G7'] })
            .exactOptional(),
          Reason: z
            .string()
            .meta({ examples: ['taxi'] })
            .exactOptional(),
          Status: z
            .enum(['R', 'V', 'W'])
            .meta({ examples: ['R'] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
          VAT: z
            .number()
            .meta({ examples: [19.5] })
            .exactOptional(),
        }),
      ]),
    ),
    validator(
      'form',
      z.object({
        Account: z
          .enum(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES'])
          .meta({ examples: ['CAB'] })
          .exactOptional(),
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        ArchivalDate: z
          .string()
          .meta({ examples: [20211231] })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        BeforeVAT: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1000] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        ExpenseDate: z
          .string()
          .meta({ examples: ['20200202'] })
          .exactOptional(),
        ExpenseReportId: z
          .string()
          .meta({ examples: ['PFOIAHF874984'] })
          .exactOptional(),
        File: z.file().exactOptional(),
        Provider: z
          .string()
          .meta({ examples: ['G7'] })
          .exactOptional(),
        Reason: z
          .string()
          .meta({ examples: ['taxi'] })
          .exactOptional(),
        Status: z
          .enum(['R', 'V', 'W'])
          .meta({ examples: ['R'] })
          .exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
        VAT: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [19.5] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-reports',
    describeRoute({
      description: 'Returns expense reports of the folder (social or followup)',
      responses: { '200': ExpenseReportResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Date: z
          .string()
          .meta({ examples: ['20160321,null'] })
          .exactOptional(),
        FolderDate: z
          .string()
          .meta({ examples: ['20180306,null'] })
          .exactOptional(),
        WithExtend: z
          .enum(['true', 'false'])
          .meta({ examples: ['true'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
        ProcessingDate: z
          .string()
          .meta({ examples: ['20180526,null'] })
          .exactOptional(),
        ExpenseDate: z
          .any()
          .meta({ examples: ['20180526,null'] })
          .exactOptional(),
        SortOrder: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        SortName: z
          .enum(['ExpenseDate', 'InclVAT', 'Title'])
          .meta({ examples: ['ExpenseDate'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/expense-reports',
    describeRoute({
      description: 'Add a expense report in a folder followup',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of expense report created',
          headers: {
            Location: {
              schema: {
                description: 'path of the expense report created',
                example: '/folders/PFJOJAF14546/expensereports/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          BeforeVAT: z
            .number()
            .meta({ examples: [1000] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          DocumentId: z
            .string()
            .meta({ examples: ['PBUFBAUBF1531'] })
            .exactOptional(),
          ExpenseDate: z
            .string()
            .meta({ examples: ['20200202'] })
            .exactOptional(),
          InclVAT: z
            .number()
            .meta({ examples: [1200] })
            .exactOptional(),
          ProcessingDate: z
            .string()
            .meta({ examples: ['20200203'] })
            .exactOptional(),
          VAT: z
            .number()
            .meta({ examples: [19.5] })
            .exactOptional(),
        }),
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          BeforeVAT: z
            .number()
            .meta({ examples: [1000] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          ExpenseDate: z
            .string()
            .meta({ examples: ['20200202'] })
            .exactOptional(),
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['MonDocument.pdf'] })
                .exactOptional(),
            })
            .exactOptional(),
          InclVAT: z
            .number()
            .meta({ examples: [1200] })
            .exactOptional(),
          ProcessingDate: z
            .string()
            .meta({ examples: ['20200203'] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
          VAT: z
            .number()
            .meta({ examples: [19.5] })
            .exactOptional(),
        }),
      ]),
    ),
    validator(
      'form',
      z.object({
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        BeforeVAT: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1000] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        ExpenseDate: z
          .string()
          .meta({ examples: ['20200202'] })
          .exactOptional(),
        File: z.file().exactOptional(),
        InclVAT: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1200] })
          .exactOptional(),
        ProcessingDate: z
          .string()
          .meta({ examples: ['20200203'] })
          .exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
        VAT: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [19.5] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-reports/:expenseReportId/expense-proofs',
    describeRoute({
      description: 'Returns expense proofs linked to the expenseReportId',
      responses: { '200': ExpenseProofResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        expenseReportId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Date: z
          .string()
          .meta({ examples: ['20160321'] })
          .exactOptional(),
        Status: z
          .enum(['R', 'W', 'V'])
          .meta({ examples: ['R'] })
          .exactOptional(),
        FolderDate: z
          .string()
          .meta({ examples: [20180202000000] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/insurance',
    describeRoute({
      description: 'Returns folder with Id and insurance data',
      responses: { '200': OneInsuranceResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/insurance',
    describeRoute({
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Insurance data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/insurance',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Insurance data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['pieces company'] })
          .exactOptional(),
        CustomerNumber: z
          .string()
          .meta({ examples: ['13587449420F'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['client pièces détachées'] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20190101'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        PolicyNumber: z
          .string()
          .meta({ examples: ['1358'] })
          .exactOptional(),
        Start: z
          .string()
          .meta({ examples: ['20180630'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/invoices',
    describeRoute({
      description:
        'Returns invoices of the folder (customer, provider, accountingyear or root folders customers or providers)',
      responses: { '200': InvoiceResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Title: z
          .string()
          .meta({ examples: ['factrure'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20160321,null'] })
          .exactOptional(),
        Number: z
          .string()
          .meta({ examples: [23585] })
          .exactOptional(),
        InclVAT: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['100.50,123.69'] })
          .exactOptional(),
        BeforeVAT: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['102.50,123.69'] })
          .exactOptional(),
        DueDate: z
          .string()
          .meta({ examples: ['20201231,20211231'] })
          .exactOptional(),
        PaymentDate: z
          .string()
          .meta({ examples: ['20201201,20211201'] })
          .exactOptional(),
        InvoiceDate: z
          .string()
          .meta({ examples: ['20201201'] })
          .exactOptional(),
        FolderDate: z
          .string()
          .meta({ examples: ['20180306,null'] })
          .exactOptional(),
        AccountedOn: z
          .string()
          .meta({ examples: ['20220101'] })
          .exactOptional(),
        WithExtend: z
          .string()
          .meta({ examples: ['202102,null'] })
          .exactOptional(),
        Extend: z
          .string()
          .meta({
            examples: [
              '[{"Name":"field1","Equals":"test"},{"Name":"field2","Start":"20180101"},{"Name":"field3","End":"20190101"}]',
            ],
          })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
        SortOrder: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        SortName: z
          .enum(['DueDate', 'PaymentDate', 'InvoiceDate', 'InclVAT', 'Contracting', 'Title'])
          .meta({ examples: ['PaymentDate'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/invoices',
    describeRoute({
      description: 'Add a invoice in a folder of a customer or a provider',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of invoice created',
          headers: {
            Location: {
              schema: {
                description: 'path of the invoice created',
                example: '/folders/PFJOJAF14546/invoices/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          BeforeVAT: z
            .number()
            .meta({ examples: [1000] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          DocumentId: z
            .string()
            .meta({ examples: ['PBUFBAUBF1531'] })
            .exactOptional(),
          DueDate: z
            .string()
            .meta({ examples: [20190130] })
            .exactOptional(),
          InclVAT: z
            .number()
            .meta({ examples: [1200] })
            .exactOptional(),
          InvoiceDate: z
            .string()
            .meta({ examples: ['20200202'] })
            .exactOptional(),
          Number: z
            .string()
            .meta({ examples: ['036459879874'] })
            .exactOptional(),
          PaymentDate: z
            .string()
            .meta({ examples: [20190131] })
            .exactOptional(),
          Type: z
            .enum([
              'commercial-invoice',
              'credit-note',
              'amending-invoice',
              'self-billing',
              'credit-self-billing',
              'down-payment-invoice',
              'informations-invoice',
            ])
            .meta({ examples: ['commercial-invoice'] })
            .exactOptional(),
          VAT: z
            .number()
            .meta({ examples: [19.5] })
            .exactOptional(),
        }),
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          BeforeVAT: z
            .number()
            .meta({ examples: [1000] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          DueDate: z
            .string()
            .meta({ examples: [20190130] })
            .exactOptional(),
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['MonDocument.pdf'] })
                .exactOptional(),
            })
            .exactOptional(),
          InclVAT: z
            .number()
            .meta({ examples: [1200] })
            .exactOptional(),
          InvoiceDate: z
            .string()
            .meta({ examples: ['20200202'] })
            .exactOptional(),
          Number: z
            .string()
            .meta({ examples: ['036459879874'] })
            .exactOptional(),
          PaymentDate: z
            .string()
            .meta({ examples: [20190131] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
          Type: z
            .enum([
              'commercial-invoice',
              'credit-note',
              'amending-invoice',
              'self-billing',
              'credit-self-billing',
              'down-payment-invoice',
              'informations-invoice',
            ])
            .meta({ examples: ['commercial-invoice'] })
            .exactOptional(),
          VAT: z
            .number()
            .meta({ examples: [19.5] })
            .exactOptional(),
        }),
      ]),
    ),
    validator(
      'form',
      z.object({
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        BeforeVAT: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1000] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        DueDate: z
          .string()
          .meta({ examples: [20190130] })
          .exactOptional(),
        File: z.file().exactOptional(),
        InclVAT: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1200] })
          .exactOptional(),
        InvoiceDate: z
          .string()
          .meta({ examples: ['20200202'] })
          .exactOptional(),
        Number: z
          .string()
          .meta({ examples: ['036459879874'] })
          .exactOptional(),
        PaymentDate: z
          .string()
          .meta({ examples: [20190131] })
          .exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
        Type: z
          .enum([
            'commercial-invoice',
            'credit-note',
            'amending-invoice',
            'self-billing',
            'credit-self-billing',
            'down-payment-invoice',
            'informations-invoice',
          ])
          .meta({ examples: ['commercial-invoice'] })
          .exactOptional(),
        VAT: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [19.5] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/legal-entity',
    describeRoute({
      description: 'Returns legal entity of a follow up folder',
      responses: { '200': LegalEntityFollowResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/loan',
    describeRoute({
      description: 'Returns folder with Id and loan data',
      responses: { '200': OneLoanResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/loan',
    describeRoute({
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and Loan data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/loan',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Loan data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Amount: z
          .float32()
          .meta({ examples: [1000] })
          .exactOptional(),
        Category: z
          .enum([
            'debt spreading',
            'bank loan',
            'current account',
            'overdraft agreement',
            'leasing',
            'obligation',
          ])
          .meta({ examples: ['debt spreading'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['pieces company'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['emprunt entreprise'] })
          .exactOptional(),
        DueAmount: z
          .float32()
          .meta({ examples: [1000.6] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20190101'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        MonthsNumber: z
          .number()
          .meta({ examples: [12] })
          .exactOptional(),
        Rate: z
          .float32()
          .meta({ examples: [2.5] })
          .exactOptional(),
        Start: z
          .string()
          .meta({ examples: ['20180630'] })
          .exactOptional(),
        TotalCost: z
          .float32()
          .meta({ examples: [10200] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/messages',
    describeRoute({
      description: 'Returns messages of the folder',
      responses: { '200': MessageResponse },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        id: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Text: z
          .string()
          .meta({ examples: ['*welcom*'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
        MessageDate: z
          .string()
          .meta({ examples: ['20190202'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/messages',
    describeRoute({
      description: 'Write a message in the journal of a folder',
      responses: { '200': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Level: z
          .enum(['confidential', 'regular'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        MessageDate: z
          .string()
          .meta({ examples: ['20160203'] })
          .exactOptional(),
        Notify: z
          .object({
            How: z
              .enum(['std', 'mail', 'sms'])
              .meta({ examples: ['sms'] })
              .exactOptional(),
            MemberIds: z
              .array(z.string().meta({ examples: [['PJOFJAFJAOJ', 'PJFJAPJF']] }))
              .exactOptional(),
          })
          .exactOptional(),
        Text: z
          .string()
          .meta({ examples: ['<p> hello world </p>'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/messages/:messageId',
    describeRoute({
      description: 'Returns message with Id',
      responses: { '200': OneMessageResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        messageId: z.string().meta({ examples: ['TJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/messages/:messageId',
    describeRoute({ description: 'Modify a Message', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        messageId: z.string().meta({ examples: ['TJOFJAFA8Y'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Level: z
          .enum(['confidential', 'regular'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        MessageDate: z
          .string()
          .meta({ examples: ['20160203'] })
          .exactOptional(),
        Notify: z
          .object({
            How: z
              .enum(['std', 'mail', 'sms'])
              .meta({ examples: ['sms'] })
              .exactOptional(),
            MemberIds: z
              .array(z.string().meta({ examples: [['PJOFJAFJAOJ', 'PJFJAPJF']] }))
              .exactOptional(),
          })
          .exactOptional(),
        Text: z
          .string()
          .meta({ examples: ['<p> hello world </p>'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/nominative-social-declarations',
    describeRoute({
      description: 'Returns nominative social declarations of the folder social',
      responses: { '200': NSDResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Date: z
          .string()
          .meta({ examples: ['20160321, null'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/other-taxes',
    describeRoute({
      description: 'Returns other taxes declarations',
      responses: { '200': OtherTaxResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Date: z
          .string()
          .meta({ examples: ['20160321, null'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/other-taxes',
    describeRoute({
      description: 'Add a tax declaration',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/othertaxes/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          Amount: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          DeclarationDate: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          DocumentId: z
            .string()
            .meta({ examples: ['PBUFBAUBF1531'] })
            .exactOptional(),
          Reference: z
            .string()
            .meta({ examples: ['décla CFE'] })
            .exactOptional(),
        }),
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Amount: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          DeclarationDate: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['MonDocument.pdf'] })
                .exactOptional(),
            })
            .exactOptional(),
          Reference: z
            .string()
            .meta({ examples: ['décla CFE'] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
        }),
      ]),
    ),
    validator(
      'form',
      z.object({
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        Amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [132.63] })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        DeclarationDate: z
          .string()
          .meta({ examples: ['20160801'] })
          .exactOptional(),
        File: z.file().exactOptional(),
        Reference: z
          .string()
          .meta({ examples: ['décla CFE'] })
          .exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/passwords',
    describeRoute({
      description: 'Returns identifiers/passwords of the folder',
      responses: { '200': PasswordResponse },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        id: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/passwords',
    describeRoute({
      description: 'Write a identifier/password in aa folder',
      responses: { '200': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Comment: z
          .string()
          .meta({ examples: ['mon compte google'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['compte google'] })
          .exactOptional(),
        Ident: z
          .string()
          .meta({ examples: ['test'] })
          .exactOptional(),
        Link: z
          .string()
          .meta({ examples: ['www.google.fr'] })
          .exactOptional(),
        Password: z
          .string()
          .meta({ examples: ['azerty'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    describeRoute({
      description: 'Returns password with Id',
      responses: { '200': OnePasswordResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        passwordId: z.string().meta({ examples: ['TJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    describeRoute({
      description: 'delete a password',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        passwordId: z.string().meta({ examples: ['TJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    describeRoute({
      description: 'Modify a Password',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        passwordId: z.string().meta({ examples: ['TJOFJAFA8Y'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Comment: z
          .string()
          .meta({ examples: ['mon compte google'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['compte google'] })
          .exactOptional(),
        Ident: z
          .string()
          .meta({ examples: ['test'] })
          .exactOptional(),
        Link: z
          .string()
          .meta({ examples: ['www.google.fr'] })
          .exactOptional(),
        Password: z
          .string()
          .meta({ examples: ['azerty'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/payrolls',
    describeRoute({
      description: 'Returns payrolls of the folder social',
      responses: { '200': PayrollResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Date: z
          .string()
          .meta({ examples: ['20160321, null'] })
          .exactOptional(),
        Begin: z
          .string()
          .meta({ examples: ['20160321,null'] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20160321,null'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payrolls',
    describeRoute({
      description: 'Add a payroll in a folder social',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/payrolls/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          Begin: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          DocumentId: z
            .string()
            .meta({ examples: ['PBUFBAUBF1531'] })
            .exactOptional(),
          EmployeeContributions: z
            .float32()
            .meta({ examples: [1352.63] })
            .exactOptional(),
          EmployerContributions: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20160831'] })
            .exactOptional(),
          NetAmount: z
            .float32()
            .meta({ examples: [1005.63] })
            .exactOptional(),
          TotalGrossAmount: z
            .float32()
            .meta({ examples: [1548.63] })
            .exactOptional(),
        }),
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Begin: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          EmployeeContributions: z
            .float32()
            .meta({ examples: [1352.63] })
            .exactOptional(),
          EmployerContributions: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20160831'] })
            .exactOptional(),
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['MonDocument.pdf'] })
                .exactOptional(),
            })
            .exactOptional(),
          NetAmount: z
            .float32()
            .meta({ examples: [1005.63] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
          TotalGrossAmount: z
            .float32()
            .meta({ examples: [1548.63] })
            .exactOptional(),
        }),
      ]),
    ),
    validator(
      'form',
      z.object({
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Begin: z
          .string()
          .meta({ examples: ['20160801'] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        EmployeeContributions: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1352.63] })
          .exactOptional(),
        EmployerContributions: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [132.63] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20160831'] })
          .exactOptional(),
        File: z.file().exactOptional(),
        NetAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1005.63] })
          .exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
        TotalGrossAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1548.63] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payrolls/:payrollId/nominative-social-declaration',
    describeRoute({
      description: 'Add a nominative social declaration in a folder social',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example:
                  '/folders/PFJOJAF14546/payrolls/P48548FDAF/nominativesocialdeclaration/PFJAIFJ',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        payrollId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          DocumentId: z
            .string()
            .meta({ examples: ['PBUFBAUBF1531'] })
            .exactOptional(),
        }),
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['MonDocument.pdf'] })
                .exactOptional(),
            })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
        }),
      ]),
    ),
    validator(
      'form',
      z.object({
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        File: z.file().exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/payrolls/:payrollId/nominative-social-declaration',
    describeRoute({
      description: 'delete a nominative social declaration in a folder social',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        payrollId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/payslips',
    describeRoute({
      description: 'Returns payslips of the folder employee',
      responses: { '200': PaySlipResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Date: z
          .string()
          .meta({ examples: ['20160321, null'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payslips',
    describeRoute({
      description: 'Add a payslip in a folder employee',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/payslips/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          Begin: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          DocumentId: z
            .string()
            .meta({ examples: ['PBUFBAUBF1531'] })
            .exactOptional(),
          EmployeeContributions: z
            .float32()
            .meta({ examples: [2000.5] })
            .exactOptional(),
          EmployerContributions: z
            .float32()
            .meta({ examples: [400.5] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20160831'] })
            .exactOptional(),
          FixedGrossAmount: z
            .float32()
            .meta({ examples: [1352.63] })
            .exactOptional(),
          NetAmount: z
            .float32()
            .meta({ examples: [1005.63] })
            .exactOptional(),
          TotalGrossAmount: z
            .float32()
            .meta({ examples: [1548.63] })
            .exactOptional(),
          Vacation: z
            .float32()
            .meta({ examples: [20.5] })
            .exactOptional(),
          VariableGrossAmount: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
        }),
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Begin: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          EmployeeContributions: z
            .float32()
            .meta({ examples: [2000.5] })
            .exactOptional(),
          EmployerContributions: z
            .float32()
            .meta({ examples: [400.5] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20160831'] })
            .exactOptional(),
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['MonDocument.pdf'] })
                .exactOptional(),
            })
            .exactOptional(),
          FixedGrossAmount: z
            .float32()
            .meta({ examples: [1352.63] })
            .exactOptional(),
          NetAmount: z
            .float32()
            .meta({ examples: [1005.63] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
          TotalGrossAmount: z
            .float32()
            .meta({ examples: [1548.63] })
            .exactOptional(),
          Vacation: z
            .float32()
            .meta({ examples: [20.5] })
            .exactOptional(),
          VariableGrossAmount: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
        }),
      ]),
    ),
    validator(
      'form',
      z.object({
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Begin: z
          .string()
          .meta({ examples: ['20160801'] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        EmployeeContributions: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [2000.5] })
          .exactOptional(),
        EmployerContributions: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [400.5] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20160831'] })
          .exactOptional(),
        File: z.file().exactOptional(),
        FixedGrossAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1352.63] })
          .exactOptional(),
        NetAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1005.63] })
          .exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
        TotalGrossAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1548.63] })
          .exactOptional(),
        Vacation: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [20.5] })
          .exactOptional(),
        VariableGrossAmount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [132.63] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/portfolio/:portfolioId',
    describeRoute({
      description: 'delete a secondary portfolio of a customer contract',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        portfolioId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/professional-vehicle',
    describeRoute({
      description: 'delete a Professional Vehicle',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/professional-vehicle',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Professional Vehicle data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Brand: z
          .string()
          .meta({ examples: ['Renault'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['Peugeot Lyon'] })
          .exactOptional(),
        CompanyTax: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        DateIn: z
          .string()
          .meta({ examples: ['20201802'] })
          .exactOptional(),
        DateOut: z
          .string()
          .meta({ examples: ['20201802'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['peugeot siège'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'clio']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        Model: z
          .string()
          .meta({ examples: ['Clio'] })
          .exactOptional(),
        RegistrationDate: z
          .string()
          .meta({ examples: ['20181231'] })
          .exactOptional(),
        RegistrationNumber: z
          .string()
          .meta({ examples: ['AA001AA'] })
          .exactOptional(),
        Type: z
          .string()
          .meta({ examples: ['car'] })
          .exactOptional(),
        Value: z
          .number()
          .meta({ examples: [1500.23] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/provider',
    describeRoute({
      description: 'Returns folder with Id and provider data',
      responses: { '200': OneProviderResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/provider',
    describeRoute({
      description: 'delete a provider',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/provider',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Provider data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['pieces company'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['client pièces détachées'] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20190101'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        ProviderNumber: z
          .string()
          .meta({ examples: ['13587449420F'] })
          .exactOptional(),
        Start: z
          .string()
          .meta({ examples: ['20180630'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/required-documents',
    describeRoute({
      description: 'list of the required documents for a person',
      responses: { '200': RequiredDocumentResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid',
    describeRoute({
      description: 'Add a required document to a line',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['P1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        requireddocumentid: z.string().meta({ examples: ['T156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        File: z
          .object({
            Content64Encoded: z
              .string()
              .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
              .exactOptional(),
            Name: z
              .string()
              .meta({ examples: ['MonDocument.pdf'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        File: z.file().exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid',
    describeRoute({
      description: 'Modify the status of a requireddocument',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        requireddocumentid: z.string().meta({ examples: ['T156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Status: z
          .enum(['waiting', 'ended', 'validated'])
          .meta({ examples: ['waiting'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid/documents/:documentId',
    describeRoute({
      description: 'delete a document from a required document',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        requireddocumentid: z.string().meta({ examples: ['T156HUFHA476'] }),
        documentId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/sections',
    describeRoute({
      description: 'Returns sections of the folder',
      responses: { '200': SectionResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-contracts',
    describeRoute({
      description: 'Returns social contracts of the folder employee',
      responses: { '200': SocialContractResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Date: z
          .string()
          .meta({ examples: ['20160321, null'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/social-contracts',
    describeRoute({
      description: 'Add a social contract in a folder employee',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/socialcontracts/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          ContractDate: z
            .string()
            .meta({ examples: ['20190202'] })
            .exactOptional(),
          ContractDuration: z
            .string()
            .meta({ examples: ['6 mois'] })
            .exactOptional(),
          ContractualChange: z
            .string()
            .meta({ examples: ['augmentation'] })
            .exactOptional(),
          DocumentId: z
            .string()
            .meta({ examples: ['PBUFBAUBF1531'] })
            .exactOptional(),
          Position: z
            .string()
            .meta({ examples: ['cadre'] })
            .exactOptional(),
          WageDevelopments: z
            .float32()
            .meta({ examples: [1548.63] })
            .exactOptional(),
        }),
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          ContractDate: z
            .string()
            .meta({ examples: ['20190202'] })
            .exactOptional(),
          ContractDuration: z
            .string()
            .meta({ examples: ['6 mois'] })
            .exactOptional(),
          ContractualChange: z
            .string()
            .meta({ examples: ['augmentation'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['MonDocument.pdf'] })
                .exactOptional(),
            })
            .exactOptional(),
          Position: z
            .string()
            .meta({ examples: ['cadre'] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
          WageDevelopments: z
            .float32()
            .meta({ examples: [1548.63] })
            .exactOptional(),
        }),
      ]),
    ),
    validator(
      'form',
      z.object({
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        ContractDate: z
          .string()
          .meta({ examples: ['20190202'] })
          .exactOptional(),
        ContractDuration: z
          .string()
          .meta({ examples: ['6 mois'] })
          .exactOptional(),
        ContractualChange: z
          .string()
          .meta({ examples: ['augmentation'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        File: z.file().exactOptional(),
        Position: z
          .string()
          .meta({ examples: ['cadre'] })
          .exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
        WageDevelopments: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1548.63] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-declarations',
    describeRoute({
      description: 'Returns social declarations',
      responses: { '200': SocialDeclarationResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Date: z
          .string()
          .meta({ examples: ['20160321, null'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/social-declarations',
    describeRoute({
      description: 'Add a social declaration',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/socialdeclarations/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          Amount: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          DeclarationDate: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          DocumentId: z
            .string()
            .meta({ examples: ['PBUFBAUBF1531'] })
            .exactOptional(),
        }),
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Amount: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          DeclarationDate: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['MonDocument.pdf'] })
                .exactOptional(),
            })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
        }),
      ]),
    ),
    validator(
      'form',
      z.object({
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        Amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [132.63] })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        DeclarationDate: z
          .string()
          .meta({ examples: ['20160801'] })
          .exactOptional(),
        File: z.file().exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-regimes',
    describeRoute({
      description: 'Returns folder with Id and social regime data',
      responses: { '200': OneSocialRegimeResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/social-regimes',
    describeRoute({
      description: 'delete a social regime',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/social-regimes',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Social Regime data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['pieces company'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['client pièces détachées'] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20190101'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        Periodicity: z
          .enum(['monthly', 'quarterly', 'half-yearly', 'annual', 'null'])
          .meta({ examples: ['monthly'] })
          .exactOptional(),
        Start: z
          .string()
          .meta({ examples: ['20180630'] })
          .exactOptional(),
        Type: z
          .enum(['mandatory', 'optional', 'null'])
          .meta({ examples: ['mandatory'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/sum-invoices',
    describeRoute({
      description:
        'Returns sum of invoices of the folder (customer, provider, accountingyear or root folders customers or providers)',
      responses: { '200': SumInvoiceResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Number: z
          .string()
          .meta({ examples: [23585] })
          .exactOptional(),
        InclVat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['100.50,101.50'] })
          .exactOptional(),
        BeforeVAT: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: ['102.50,101.50'] })
          .exactOptional(),
        DueDate: z
          .string()
          .meta({ examples: ['20201231'] })
          .exactOptional(),
        PaymentDate: z
          .string()
          .meta({ examples: ['20201201,null'] })
          .exactOptional(),
        InvoiceDate: z
          .string()
          .meta({ examples: ['20201201,null'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/tax-contract',
    describeRoute({
      description:
        'Delete a Folder (except Name, Class, ModificationDate and ArchivalDate) and tax contract data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/tax-contract',
    describeRoute({
      description:
        'Modify a Folder (except Name, Class, ModificationDate and ArchivalDate) and Tax Contract data',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        ArchivalDate: z
          .string()
          .meta({ examples: ['20160203'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['pieces company'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['taxes foncières'] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20190101'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        Start: z
          .string()
          .meta({ examples: ['20180630'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/vat-declarations',
    describeRoute({
      description: 'Returns vat declarations',
      responses: { '200': VATDeclarationResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        Date: z
          .string()
          .meta({ examples: ['20160321, null'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/vat-declarations',
    describeRoute({
      description: 'Add a vat declaration',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/vatdeclarations/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          Begin: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          CollectedVAT: z
            .float32()
            .meta({ examples: [1548.63] })
            .exactOptional(),
          CreditVAT: z
            .float32()
            .meta({ examples: [400.5] })
            .exactOptional(),
          DeductibleVAT: z
            .float32()
            .meta({ examples: [20.5] })
            .exactOptional(),
          DocumentId: z
            .string()
            .meta({ examples: ['PBUFBAUBF1531'] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20160831'] })
            .exactOptional(),
          ExemptTurnover: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          Number: z
            .string()
            .meta({ examples: ['153126'] })
            .exactOptional(),
          PayableVAT: z
            .float32()
            .meta({ examples: [2000.5] })
            .exactOptional(),
          TaxableTurnover: z
            .float32()
            .meta({ examples: [1352.63] })
            .exactOptional(),
        }),
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Begin: z
            .string()
            .meta({ examples: ['20160801'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          CollectedVAT: z
            .float32()
            .meta({ examples: [1548.63] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          CreditVAT: z
            .float32()
            .meta({ examples: [400.5] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          DeductibleVAT: z
            .float32()
            .meta({ examples: [20.5] })
            .exactOptional(),
          End: z
            .string()
            .meta({ examples: ['20160831'] })
            .exactOptional(),
          ExemptTurnover: z
            .float32()
            .meta({ examples: [132.63] })
            .exactOptional(),
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['MonDocument.pdf'] })
                .exactOptional(),
            })
            .exactOptional(),
          Number: z
            .string()
            .meta({ examples: ['153126'] })
            .exactOptional(),
          PayableVAT: z
            .float32()
            .meta({ examples: [2000.5] })
            .exactOptional(),
          TaxableTurnover: z
            .float32()
            .meta({ examples: [1352.63] })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
        }),
      ]),
    ),
    validator(
      'form',
      z.object({
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Begin: z
          .string()
          .meta({ examples: ['20160801'] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        CollectedVAT: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1548.63] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        CreditVAT: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [400.5] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        DeductibleVAT: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [20.5] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20160831'] })
          .exactOptional(),
        ExemptTurnover: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [132.63] })
          .exactOptional(),
        File: z.file().exactOptional(),
        Number: z
          .string()
          .meta({ examples: ['153126'] })
          .exactOptional(),
        PayableVAT: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [2000.5] })
          .exactOptional(),
        TaxableTurnover: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1352.63] })
          .exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/:documentClass',
    describeRoute({
      description: 'Returns document of documentClass (without specific data) of the folder',
      responses: { '200': DocumentResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        documentClass: z.string().meta({ examples: ['birthCertificate'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/:documentClass',
    describeRoute({
      description: 'Add a document in a folder',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['P123'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of document created',
          headers: {
            Location: {
              schema: {
                description: 'path of the document created',
                example: '/folders/PFJOJAF14546/documents/P48548FDAF',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        documentClass: z.string().meta({ examples: ['birthCertificate'] }),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          DocumentId: z
            .string()
            .meta({ examples: ['PBUFBAUBF1531'] })
            .exactOptional(),
        }),
        z.object({
          Accounting: z
            .object({
              AccountedOn: z
                .string()
                .meta({ examples: ['20181202'] })
                .exactOptional(),
              Workbook: z
                .enum([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ])
                .meta({ examples: ['fiscal'] })
                .exactOptional(),
              YearMonth: z
                .string()
                .meta({ examples: [201902] })
                .exactOptional(),
            })
            .exactOptional(),
          Author: z
            .string()
            .meta({ examples: ['Antoine Dupond'] })
            .exactOptional(),
          Code: z
            .string()
            .meta({ examples: ['COD'] })
            .exactOptional(),
          Comment: z
            .string()
            .meta({ examples: ['my document'] })
            .exactOptional(),
          Date: z
            .string()
            .meta({ examples: ['20161203'] })
            .exactOptional(),
          File: z
            .object({
              Content64Encoded: z
                .string()
                .meta({ examples: ['gjgjJ9FJA829H9HA18B'] })
                .exactOptional(),
              Name: z
                .string()
                .meta({ examples: ['MonDocument.pdf'] })
                .exactOptional(),
            })
            .exactOptional(),
          Title: z
            .string()
            .meta({ examples: ['Facture décembre'] })
            .exactOptional(),
        }),
      ]),
    ),
    validator(
      'form',
      z.object({
        Accounting: z
          .object({
            AccountedOn: z
              .string()
              .meta({ examples: ['20181202'] })
              .exactOptional(),
            Workbook: z
              .enum([
                'customer',
                'provider',
                'bank',
                'cashWoucher',
                'fiscal',
                'insurance',
                'social',
                'other',
                'permanent',
              ])
              .meta({ examples: ['fiscal'] })
              .exactOptional(),
            YearMonth: z
              .string()
              .meta({ examples: [201902] })
              .exactOptional(),
          })
          .exactOptional(),
        Author: z
          .string()
          .meta({ examples: ['Antoine Dupond'] })
          .exactOptional(),
        Code: z
          .string()
          .meta({ examples: ['COD'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['my document'] })
          .exactOptional(),
        Date: z
          .string()
          .meta({ examples: ['20161203'] })
          .exactOptional(),
        File: z.file().exactOptional(),
        Title: z
          .string()
          .meta({ examples: ['Facture décembre'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/:documentClass',
    describeRoute({
      description: 'delete a class document',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        id: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentClass: z.string().meta({ examples: ['birthCertificate'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/banks',
    describeRoute({
      description: 'Returns list of bank folders for a legal-entity',
      responses: { '200': BankResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/banks',
    describeRoute({
      description: 'Add a folder for a bank',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T1987HGFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['pieces company'] })
          .exactOptional(),
        ContractReference: z
          .string()
          .meta({ examples: ['13587449420F'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['client pièces détachées'] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20190101'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        Start: z
          .string()
          .meta({ examples: ['20180630'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/banks/all',
    describeRoute({
      description: 'Returns folder of the banks even archived',
      responses: { '200': BankResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contracts',
    describeRoute({
      description: 'Returns all contract folders of the legal entity',
      responses: { '200': ContractResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contractual-relationships',
    describeRoute({
      description: 'Returns folder of the others contract with legal entity',
      responses: { '200': ContractualRelationshipResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contractual-relationships/all',
    describeRoute({
      description: 'Returns folder of the others contract with legal entity (even archived)',
      responses: { '200': ContractualRelationshipResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/customers',
    describeRoute({
      description: 'Returns folder of the customer',
      responses: { '200': CustomerResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/customers',
    describeRoute({
      description: 'Add a folder for a customer',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T1987HGFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['pieces company'] })
          .exactOptional(),
        CustomerNumber: z
          .string()
          .meta({ examples: ['13587449420F'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['client pièces détachées'] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20190101'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        PortfolioId: z
          .string()
          .meta({ examples: ['T1OJFOAZ7449420F'] })
          .exactOptional(),
        Start: z
          .string()
          .meta({ examples: ['20180630'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/customers/all',
    describeRoute({
      description: 'Returns folder of the customers (even archived)',
      responses: { '200': CustomerResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/insurances',
    describeRoute({
      description: 'Returns list of insurance folders for a legal-entity',
      responses: { '200': InsuranceResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/insurances',
    describeRoute({
      description: 'Add a folder for a insurance',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T1987HGFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['pieces company'] })
          .exactOptional(),
        CustomerNumber: z
          .string()
          .meta({ examples: ['13587449420F'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['client pièces détachées'] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20190101'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        PolicyNumber: z
          .string()
          .meta({ examples: ['1358'] })
          .exactOptional(),
        Start: z
          .string()
          .meta({ examples: ['20180630'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/insurances/all',
    describeRoute({
      description: 'Returns folder of the insurances even archived',
      responses: { '200': InsuranceResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/loans',
    describeRoute({
      description: 'Returns folder of the loan',
      responses: { '200': LoanResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/loans',
    describeRoute({
      description: 'Add a folder for a loan',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T1987HGFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Amount: z
          .float32()
          .meta({ examples: [1000] })
          .exactOptional(),
        Category: z
          .enum([
            'debt spreading',
            'bank loan',
            'current account',
            'overdraft agreement',
            'leasing',
            'obligation',
          ])
          .meta({ examples: ['debt spreading'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['pieces company'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['emprunt entreprise'] })
          .exactOptional(),
        DueAmount: z
          .float32()
          .meta({ examples: [1000.6] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20190101'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        MonthsNumber: z
          .number()
          .meta({ examples: [12] })
          .exactOptional(),
        Rate: z
          .float32()
          .meta({ examples: [2.5] })
          .exactOptional(),
        Start: z
          .string()
          .meta({ examples: ['20180630'] })
          .exactOptional(),
        TotalCost: z
          .float32()
          .meta({ examples: [10200] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/loans/all',
    describeRoute({
      description: 'Returns folder of the loans even archived',
      responses: { '200': LoanResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/providers',
    describeRoute({
      description: 'Returns list of providers folders for a legal-entity',
      responses: { '200': ProviderResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/providers',
    describeRoute({
      description: 'Add a folder for a provider',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['pieces company'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['client pièces détachées'] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20190101'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        ProviderNumber: z
          .string()
          .meta({ examples: ['13587449420F'] })
          .exactOptional(),
        Start: z
          .string()
          .meta({ examples: ['20180630'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/providers/all',
    describeRoute({
      description: 'Returns folder of the providers even archived',
      responses: { '200': ProviderResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/social-regimes',
    describeRoute({
      description: 'Returns list of social regimes folders for a legal-entity',
      responses: { '200': SocialRegimeResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/social-regimes',
    describeRoute({
      description: 'Add a folder for a social regime',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['pieces company'] })
          .exactOptional(),
        Designation: z
          .string()
          .meta({ examples: ['client pièces détachées'] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20190101'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        Periodicity: z
          .enum(['monthly', 'quarterly', 'half-yearly', 'annual', 'null'])
          .meta({ examples: ['monthly'] })
          .exactOptional(),
        Start: z
          .string()
          .meta({ examples: ['20180630'] })
          .exactOptional(),
        Type: z
          .enum(['mandatory', 'optional', 'null'])
          .meta({ examples: ['mandatory'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/social-regimes/all',
    describeRoute({
      description: 'Returns folder of the social regimes even archived',
      responses: { '200': SocialRegimeResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/loans',
    describeRoute({
      description: 'Returns list of all loan folders of the space',
      responses: { '200': LoanResponse },
    }),
    validator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/loans/all',
    describeRoute({
      description: 'Returns list of all loan folders even archived of the space',
      responses: { '200': LoanResponse },
    }),
    validator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/call-for-document',
    describeRoute({
      description: 'invite a person to collect documents',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T12FJOAHJ34'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of the folder of the person invited',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder of the person',
                example: '/persons/PFJOFJOAJHZ4546',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator('json', CallForDocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/call-for-document',
    describeRoute({
      description: 'modify the invitation of a person to collect documents',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator('json', ModifyCollectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/employees',
    describeRoute({
      description: 'Returns folder of the employee',
      responses: { '200': EmployeeResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15HBGUFA76'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/employees',
    describeRoute({
      description: 'Add a folder for a employee',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of folder created',
          headers: {
            Location: {
              schema: {
                description: 'path of the folder created',
                example: '/folders/KJF64988',
                type: 'string',
              },
            },
          },
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198JFUAFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        About: z
          .string()
          .meta({ examples: ['<b> Mon premier dossier </b>'] })
          .exactOptional(),
        Comment: z
          .string()
          .meta({ examples: ['pieces company'] })
          .exactOptional(),
        ContractType: z
          .string()
          .meta({ examples: ['01'] })
          .exactOptional(),
        EmployeeNumber: z
          .string()
          .meta({ examples: ['13587FAZCD420F'] })
          .exactOptional(),
        End: z
          .string()
          .meta({ examples: ['20190101'] })
          .exactOptional(),
        Function: z
          .string()
          .meta({ examples: ['commercial'] })
          .exactOptional(),
        Home: z
          .boolean()
          .meta({ examples: ['yes'] })
          .exactOptional(),
        Keywords: z
          .array(z.string())
          .meta({ examples: [['paris', 'comptabilité']] })
          .exactOptional(),
        Level: z
          .enum(['confidential', 'regular', 'public'])
          .meta({ examples: ['confidential'] })
          .exactOptional(),
        PostalMail: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        SSNumber: z
          .string()
          .meta({ examples: ['1542012365985215'] })
          .exactOptional(),
        Start: z
          .string()
          .meta({ examples: ['20180630'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/employees/all',
    describeRoute({
      description: 'Returns folder of all employees (even archived)',
      responses: { '200': EmployeeResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15HBGUFA76'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/exchange',
    describeRoute({
      description: 'Returns folder exchange of the person',
      responses: { '200': OneFolderResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/follow-ups',
    describeRoute({
      description: 'Returns folder of the person',
      responses: { '200': FollowUpResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    describeRoute({
      description: 'invite a person in a space',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator('json', GuestInSpaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    describeRoute({
      description: 'delete the invitation of a person in a space',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    describeRoute({
      description: 'invite a person in a space',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator('json', ModifyInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/invitation',
    describeRoute({
      description: 'Returns invitation of a person',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(InvitationSchema) } },
          description: 'Automatically created',
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/invitation',
    describeRoute({
      description: 'create an invitation in a space for a person',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of invitation created',
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        ClientManagement: z.enum(['no', 'manager', 'adn']).exactOptional(),
        EmployeeAccess: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        Folders: z
          .array(
            z.object({
              Id: z
                .string()
                .meta({ examples: ['PK8481482'] })
                .exactOptional(),
              Right: z
                .enum(['read', 'write'])
                .meta({ examples: ['read'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        GroupIds: z
          .array(z.string().meta({ examples: [['PJFIA84', 'PHAJHFJHA']] }))
          .exactOptional(),
        IsAdmin: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        Player: z
          .enum(['guest', 'owner', 'manager', 'assistant', 'collaborator'])
          .meta({ examples: ['guest'] })
          .exactOptional(),
        PlayerEnd: z
          .string()
          .meta({ examples: ['20190601'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/persons/:id/invitation',
    describeRoute({
      description: 'delete the invitation of a person in a space',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/invitation',
    describeRoute({
      description: 'modify an invitation',
      responses: { '204': { description: 'OK' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        ClientManagement: z.enum(['no', 'manager', 'adn']).exactOptional(),
        EmployeeAccess: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        Folders: z
          .array(
            z.object({
              Id: z
                .string()
                .meta({ examples: ['PK8481482'] })
                .exactOptional(),
              Right: z
                .enum(['read', 'write'])
                .meta({ examples: ['read'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        GroupIds: z
          .array(z.string().meta({ examples: [['PJFIA84', 'PHAJHFJHA']] }))
          .exactOptional(),
        IsAdmin: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        Player: z
          .enum(['guest', 'owner', 'manager', 'assistant', 'collaborator'])
          .meta({ examples: ['guest'] })
          .exactOptional(),
        PlayerEnd: z
          .string()
          .meta({ examples: ['20190601'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/invitation/:invitationId/send',
    describeRoute({
      description: 'send the invitation of a person in a space',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  Id: z
                    .string()
                    .meta({ examples: ['T1234'] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Id of document created',
        },
      },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        invitationId: z.string().meta({ examples: ['P156HUFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.object({
        Contact: z
          .string()
          .meta({ examples: ['Dupond'] })
          .exactOptional(),
        Message: z
          .string()
          .meta({ examples: ["<p> Bienvenue dans l'espace de l'envtreprise SOCIETE </p>"] })
          .exactOptional(),
        Signature: z
          .string()
          .meta({ examples: ['cordialement'] })
          .exactOptional(),
        Subject: z
          .string()
          .meta({ examples: ['invitation sur le coffre'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:memberId/folders/:id',
    describeRoute({
      description: 'Returns folderId with the access of the person',
      responses: { '200': OneAccessResponse },
    }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        memberId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:memberId/folders/:id',
    describeRoute({ description: 'Modify an access', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        memberId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    validator(
      'json',
      z.intersection(
        z.object({
          Right: z
            .enum(['write', 'read', 'none'])
            .meta({ examples: ['write'] })
            .exactOptional(),
        }),
        z.object({
          About: z
            .string()
            .meta({ examples: ['<b> Mon premier dossier </b>'] })
            .exactOptional(),
          Home: z
            .boolean()
            .meta({ examples: ['yes'] })
            .exactOptional(),
          Keywords: z
            .array(z.string())
            .meta({ examples: [['paris', 'comptabilité']] })
            .exactOptional(),
          Level: z
            .enum(['confidential', 'regular', 'public'])
            .meta({ examples: ['confidential'] })
            .exactOptional(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/providers',
    describeRoute({
      description: 'Returns folder with Id and provider data',
      responses: { '200': ProviderResponse },
    }),
    validator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    validator('query', z.object({ WithContractingPartner: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/providers/all',
    describeRoute({
      description: 'Returns folder with Id and provider data (even archived)',
      responses: { '200': ProviderResponse },
    }),
    validator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    validator('query', z.object({ WithContractingPartner: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/search',
    describeRoute({
      description: 'Research text inside documents, folders or messages',
      responses: { '200': SearchResponse },
    }),
    validator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    validator(
      'query',
      z.object({
        Query: z
          .string()
          .meta({ examples: ['durand'] })
          .exactOptional(),
        Range: z
          .string()
          .meta({ examples: ['10-19'] })
          .exactOptional(),
        QueryContext: z
          .object({
            Class: z
              .enum(['Folder', 'Document', 'Message'])
              .meta({ examples: ['Folder'] })
              .exactOptional(),
            Filters: z
              .object({
                DocumentClass: z
                  .string()
                  .meta({ examples: ['payslip'] })
                  .exactOptional(),
                ExcludedFolders: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                IncludedFolders: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string().meta({ examples: [['POJFA9492']] })),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/social-regimes',
    describeRoute({
      description: 'Returns folder with Id and social regime data',
      responses: { '200': SocialRegimeResponse },
    }),
    validator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    validator('query', z.object({ WithContractingPartner: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/social-regimes/all',
    describeRoute({
      description: 'Returns folder with Id and social regime data (even archived)',
      responses: { '200': SocialRegimeResponse },
    }),
    validator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    validator('query', z.object({ WithContractingPartner: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/spaces-invoicings',
    describeRoute({
      description: 'Returns CSV Invoicings of the spaces for the account of the spaceId',
      responses: { '200': SpacesInvoicingResponse },
    }),
    validator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    validator(
      'query',
      z.object({
        Date: z
          .string()
          .meta({ examples: ['20160321,null'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
