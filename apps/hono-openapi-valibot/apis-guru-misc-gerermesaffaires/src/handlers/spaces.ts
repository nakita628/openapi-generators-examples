import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          Type: v.pipe(
            v.picklist(['private', 'enterprise', 'company', 'association']),
            v.metadata({ examples: ['private'] }),
          ),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }),
                ),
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
      v.partial(
        v.object({
          LegalStatut: v.pipe(v.string(), v.metadata({ examples: ['SA'] })),
          Logo: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['NIFHAZFA07GA='] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['toto.png'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: [5146486846] })),
          TemplateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PKOJOFOFKAOKF'] })),
          Type: v.pipe(
            v.picklist(['enterprise', 'company', 'association']),
            v.metadata({ examples: ['company'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/all',
    describeRoute({ description: 'Returns all spaces', responses: { '200': SpaceResponse } }),
    validator(
      'query',
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          Type: v.pipe(
            v.picklist(['private', 'enterprise', 'company', 'association']),
            v.metadata({ examples: ['private'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id',
    describeRoute({ description: 'Returns a space', responses: { '200': OneSpaceResponse } }),
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id',
    describeRoute({
      description: 'Delete a Space (only space not delivered to customer)',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id',
    describeRoute({
      description: 'Modify a Space (except private)',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
    validator(
      'json',
      v.partial(
        v.object({
          Logo: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['NIFHAZFA07GA='] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['toto.png'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          TemplateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PHAOH8486'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/accounting-year',
    describeRoute({
      description: 'Returns list of accounting years for the space {id}',
      responses: { '200': AccountingYearResponse },
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          End: v.pipe(v.string(), v.metadata({ examples: ['201603'] })),
          EffectiveDate: v.pipe(v.string(), v.metadata({ examples: ['20160301'] })),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) })),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          NetIncome: v.pipe(v.number(), v.metadata({ examples: [52634.36] })),
          NetPosition: v.pipe(v.number(), v.metadata({ examples: [14580.36] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180101'] })),
          Tax: v.pipe(v.number(), v.metadata({ examples: [45698.36] })),
          TaxableIncome: v.pipe(v.number(), v.metadata({ examples: [869523.36] })),
          Turnover: v.pipe(v.number(), v.metadata({ examples: [1025.36] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/collective-decision',
    describeRoute({
      description: 'Returns list of collective decisions for the space {id}',
      responses: { '200': CollectiveDecisionResponse },
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160302,null'] })),
          Event: v.pipe(v.string(), v.metadata({ examples: ['OGM'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          HasCompanyRegistrationCertificate: v.pipe(
            v.picklist(['true', 'false']),
            v.metadata({ examples: ['true'] }),
          ),
          HasStatus: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
          HasSireneRegister: v.pipe(
            v.picklist(['true', 'false']),
            v.metadata({ examples: ['true'] }),
          ),
          HasMinutes: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) })),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20180202'] })),
          DividendDistributions: v.pipe(v.number(), v.metadata({ examples: [1025.36] })),
          DividendDistributionsDate: v.pipe(v.string(), v.metadata({ examples: ['20180203'] })),
          Event: v.pipe(
            v.picklist([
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
            ]),
            v.description(
              "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
            ),
            v.metadata({ examples: ['EGM'] }),
          ),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities',
    describeRoute({
      description: 'Returns list of company entities',
      responses: { '200': CompanyEntityResponse },
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Source de France'] })),
          LegalName: v.pipe(v.string(), v.metadata({ examples: ['Source de France SAS'] })),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['12356213854'] })),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['T198746'] })) })),
    validator(
      'json',
      v.partial(
        v.object({
          ApeCode: v.pipe(v.string(), v.metadata({ examples: ['420F'] })),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my brother'] })),
          LegalName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise Dupond'] })),
          LegalStatut: v.pipe(v.string(), v.metadata({ examples: ['SAS'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['236542158'] })),
          Type: v.pipe(v.string(), v.metadata({ examples: ['EPT'] })),
          VatNumber: v.pipe(v.string(), v.metadata({ examples: ['46546847864'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/all',
    describeRoute({
      description: 'Returns list of company entities even company entities archived',
      responses: { '200': CompanyEntityResponse },
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Source de France'] })),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['12356213854'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        companyId: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        companyId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          ApeCode: v.pipe(v.string(), v.metadata({ examples: ['420F'] })),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my brother'] })),
          LegalName: v.pipe(v.string(), v.metadata({ examples: ['Mon entreprise Dupond'] })),
          LegalStatut: v.pipe(v.string(), v.metadata({ examples: ['SAS'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['236542158'] })),
          Type: v.pipe(v.string(), v.metadata({ examples: ['EPT'] })),
          VatNumber: v.pipe(v.string(), v.metadata({ examples: ['46546847864'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Address: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
              Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
              Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
            }),
          ),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['Office'] })),
          Email: v.array(v.pipe(v.string(), v.metadata({ examples: [['bertrand@monmail.com']] }))),
          Phone: v.array(v.pipe(v.string(), v.metadata({ examples: [['+33606060606']] }))),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        designation: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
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
                v.partial(
                  v.object({
                    ZipFile: v.pipe(v.string(), v.metadata({ examples: ['KPFKPKAAFKFJ'] })),
                  }),
                ),
              ),
            },
            'multipart/form-data': { schema: resolver(v.partial(v.object({ ZipFile: v.file() }))) },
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
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) })),
    validator(
      'json',
      v.partial(
        v.object({
          DocumentId: v.array(v.pipe(v.string(), v.metadata({ examples: ['POFA872498'] }))),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Groups: v.pipe(
            v.union([
              v.literal('tax'),
              v.literal('wealth management'),
              v.literal('social'),
              v.literal('social manager'),
              v.literal('purchases'),
              v.literal('sales'),
              v.literal('legal'),
              v.literal('accounting'),
            ]),
            v.metadata({ examples: [['social', 'legal']] }),
          ),
          IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          Role: v.pipe(
            v.picklist(['collaborator', 'assistant', 'empty']),
            v.metadata({ examples: ['collaborator'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId/activeaccess',
    describeRoute({ description: 'open an access', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId/unactiveaccess',
    describeRoute({ description: 'close an access', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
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
      v.object({
        folderId: v.pipe(v.string(), v.metadata({ examples: ['T198NFNIAJFAA46'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator('json', InvitationPersonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups',
    describeRoute({ description: 'Returns list of groups', responses: { '200': GroupResponse } }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    validator(
      'query',
      v.partial(v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })) })),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['T198746'] })) })),
    validator(
      'json',
      v.partial(
        v.object({
          EndDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups/all',
    describeRoute({
      description: 'Returns list of groups even archived of the space',
      responses: { '200': GroupResponse },
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    validator(
      'query',
      v.partial(v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups/:groupId',
    describeRoute({ description: 'Returns a group', responses: { '200': OneGroupResponse } }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId',
    describeRoute({ description: 'Modify a group', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          EndDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['RH'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P187867864'] })),
        groupId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P1863763784'] })),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/legal',
    describeRoute({
      description: 'Modify legal information of a Space (except private)',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
    validator('json', LegalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/logo',
    describeRoute({
      description: 'Returns a space with the logo',
      responses: { '200': OneSpaceWithLogoResponse },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons',
    describeRoute({ description: 'Returns list of persons', responses: { '200': PersonResponse } }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Function: v.pipe(v.string(), v.metadata({ examples: ['employee'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Germain'] })),
          Validated: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['maxgermain@maxgermain.com'] })),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) })),
    validator(
      'json',
      v.partial(
        v.object({
          Address: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
              Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
              Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
            }),
          ),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Birth: v.partial(
            v.object({
              Date: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [19671231] })),
              Place: v.pipe(v.string(), v.metadata({ examples: ['Lille'] })),
            }),
          ),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my brother'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['bertrand@monmail.com'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Bertrand'] })),
          Mobile: v.pipe(v.string(), v.metadata({ examples: ['+33606060606'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Sex: v.pipe(v.picklist(['male', 'female']), v.metadata({ examples: ['male'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/all',
    describeRoute({
      description: 'Returns list of persons even persons archived',
      responses: { '200': PersonResponse },
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Germain'] })),
          Function: v.pipe(v.string(), v.metadata({ examples: ['employee'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          Validated: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['maxgermain@maxgermain.com'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    validator(
      'json',
      v.object({
        ClientManagement: v.optional(v.picklist(['no', 'manager', 'adn'])),
        IsAdmin: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        Player: v.pipe(
          v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
          v.metadata({ examples: ['guest'] }),
        ),
        PlayerEnd: v.optional(v.pipe(v.string(), v.metadata({ examples: ['20210203'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId',
    describeRoute({ description: 'Returns a person', responses: { '200': OnePersonResponse } }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/persons/:personId',
    describeRoute({ description: 'delete a person', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/persons/:personId',
    describeRoute({ description: 'Modify a person', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Address: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
              Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
              Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
            }),
          ),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Birth: v.partial(
            v.object({
              Date: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [19671231] })),
              Place: v.pipe(v.string(), v.metadata({ examples: ['Lille'] })),
            }),
          ),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my brother'] })),
          Email: v.pipe(v.string(), v.metadata({ examples: ['bertrand@monmail.com'] })),
          FirstName: v.pipe(v.string(), v.metadata({ examples: ['Bertrand'] })),
          Mobile: v.pipe(v.string(), v.metadata({ examples: ['+33606060606'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Sex: v.pipe(v.picklist(['male', 'female']), v.metadata({ examples: ['male'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Address: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
              Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
              Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
            }),
          ),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['Office'] })),
          Email: v.array(v.pipe(v.string(), v.metadata({ examples: [['bertrand@monmail.com']] }))),
          Phone: v.array(v.pipe(v.string(), v.metadata({ examples: [['+33606060606']] }))),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        designation: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })) })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['My Portfolio'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        portfolioId: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Apply: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          Groups: v.pipe(
            v.union([
              v.literal('tax'),
              v.literal('wealth management'),
              v.literal('social'),
              v.literal('social manager'),
              v.literal('purchases'),
              v.literal('sales'),
              v.literal('legal'),
              v.literal('accounting'),
            ]),
            v.metadata({ examples: [['social', 'legal']] }),
          ),
          IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          Role: v.pipe(
            v.picklist(['collaborator', 'assistant', 'empty']),
            v.metadata({ examples: ['collaborator'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/professional-vehicles',
    describeRoute({
      description: 'Returns list of professionalvehicles for the space {id}',
      responses: { '200': ProfessionalVehicleResponse },
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({ Designation: v.pipe(v.string(), v.metadata({ examples: ['peugeot'] })) }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) })),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Brand: v.pipe(v.string(), v.metadata({ examples: ['Renault'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['Peugeot Lyon'] })),
          CompanyTax: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          DateIn: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
          DateOut: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['peugeot siège'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'clio']] })),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Model: v.pipe(v.string(), v.metadata({ examples: ['Clio'] })),
          RegistrationDate: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['AA001AA'] })),
          Type: v.pipe(v.string(), v.metadata({ examples: ['car'] })),
          Value: v.pipe(v.number(), v.metadata({ examples: [1500.23] })),
        }),
      ),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/settings/nf203/logs',
    describeRoute({
      description: 'Enable/Disable logs',
      responses: { '204': { description: 'Nothing' } },
      security: [{ gma_auth: ['collaborator', 'owner', 'robot'] }],
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) })),
    validator(
      'json',
      v.partial(v.object({ Enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/status',
    describeRoute({
      description: 'Returns all status of the space',
      responses: { '200': StatusResponse },
    }),
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/status',
    describeRoute({
      description: 'Replace or Add a status',
      responses: { '204': { description: 'OK' } },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
    validator(
      'json',
      v.partial(
        v.object({
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my first code'] })),
          Label: v.pipe(v.string(), v.metadata({ examples: ['code 1'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        code: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })) })),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['année 2019'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180101'] })),
        }),
      ),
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
    validator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })) }),
    ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['collect'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198746'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['collect'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
    validator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    validator(
      'query',
      v.partial(v.object({ CustomerNumber: v.string(), WithContractingPartner: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/customers/all',
    describeRoute({
      description: 'Returns folder with Id and customer data (even archived)',
      responses: { '200': CustomerResponse },
    }),
    validator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    validator(
      'query',
      v.partial(v.object({ CustomerNumber: v.string(), WithContractingPartner: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents',
    describeRoute({
      description: 'Returns documents of the folder',
      responses: { '200': DocumentSearchResponse },
    }),
    validator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          FullText: v.pipe(v.string(), v.metadata({ examples: ['durand'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          Class: v.pipe(v.string(), v.metadata({ examples: ['payslip'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/documents/:documentId',
    describeRoute({ description: 'modify a doc', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Accounting: v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201802] })),
            }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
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
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }),
                ),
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
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator('json', v.object({})),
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
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Address: v.partial(
            v.object({
              City: v.pipe(v.string(), v.metadata({ examples: ['Paris'] })),
              Complement: v.pipe(v.string(), v.metadata({ examples: ['batiment A'] })),
              Country: v.pipe(v.string(), v.metadata({ examples: ['France'] })),
              Street: v.pipe(v.string(), v.metadata({ examples: ['2, rue du chateau'] })),
              ZipCode: v.pipe(v.string(), v.metadata({ examples: ['75001'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Société Dupond'] })),
        }),
      ),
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
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }),
                ),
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
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          File: v.partial(
            v.object({
              Content64Encoded: v.pipe(
                v.string(),
                v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
              ),
              Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
            }),
          ),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          File: v.file(),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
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
      v.object({
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
    validator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          SSNumber: v.string(),
          EmployeeNumber: v.string(),
          WithContractingPartner: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employees/all',
    describeRoute({
      description: 'Returns folders with Id and employee data (even archived)',
      responses: { '200': EmployeeResponse },
    }),
    validator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          SSNumber: v.string(),
          EmployeeNumber: v.string(),
          WithContractingPartner: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employers',
    describeRoute({
      description: 'Returns folders with Id and employer data',
      responses: { '200': EmployeeResponse },
    }),
    validator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    validator(
      'query',
      v.partial(v.object({ EmployeeNumber: v.string(), WithContractingPartner: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employers/all',
    describeRoute({
      description: 'Returns folders with Id and employer data (even archived)',
      responses: { '200': EmployeeResponse },
    }),
    validator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    validator(
      'query',
      v.partial(v.object({ EmployeeNumber: v.string(), WithContractingPartner: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/extend',
    describeRoute({
      description: 'read the data of a space',
      responses: { '200': OneSpaceWithExtendResponse },
    }),
    validator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }),
                ),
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
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    validator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders',
    describeRoute({
      description: 'Returns folders of the space',
      responses: { '200': FolderResponse },
    }),
    validator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Secrétariat juridique'] })),
          Keywords: v.pipe(v.string(), v.metadata({ examples: ['juridique'] })),
          RootFolders: v.pipe(v.literal('all'), v.metadata({ examples: ['all'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          Class: v.pipe(v.string(), v.metadata({ examples: ['social'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/all',
    describeRoute({
      description: 'Returns folders of the space (even archived)',
      responses: { '200': FolderResponse },
    }),
    validator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Secrétariat juridique'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          Keywords: v.pipe(v.string(), v.metadata({ examples: ['juridique'] })),
          Class: v.pipe(v.string(), v.metadata({ examples: ['social'] })),
        }),
      ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Balance: v.pipe(v.number(), v.metadata({ examples: [1352.63] })),
          Number: v.pipe(v.number(), v.metadata({ examples: ['10015848'] })),
          StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
        }),
      ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Amount: v.pipe(v.string(), v.metadata({ examples: ['1001.36'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['contrat client'] })),
          Reference: v.pipe(v.string(), v.metadata({ examples: ['151465AFHIA'] })),
          StartDate: v.pipe(v.string(), v.metadata({ examples: ['20181128'] })),
          Type: v.pipe(
            v.picklist([
              'contract',
              'engagement-letter',
              'amendment',
              'purchase-order',
              'delivery-order',
              'quotation',
              'other',
            ]),
            v.metadata({ examples: ['quotation'] }),
          ),
        }),
      ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Amount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          Order: v.pipe(
            v.picklist([
              '1st advance',
              '2nd advance',
              '3rd advance',
              '4th advance',
              'regularization',
            ]),
            v.metadata({ examples: ['1st advance'] }),
          ),
          Rate: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [10.63] }),
          ),
          TaxBase: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [123.36] }),
          ),
        }),
      ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Account: v.pipe(
            v.picklist(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']),
            v.metadata({ examples: ['CAB'] }),
          ),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: [20211231] })),
          BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
          ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
          ExpenseReportId: v.pipe(v.string(), v.metadata({ examples: ['PFOIAHF874984'] })),
          Provider: v.pipe(v.string(), v.metadata({ examples: ['G7'] })),
          Reason: v.pipe(v.string(), v.metadata({ examples: ['taxi'] })),
          Status: v.pipe(v.picklist(['R', 'V', 'W']), v.metadata({ examples: ['R'] })),
          VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
        }),
      ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
          ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
          InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
          ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20200203'] })),
          VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
        }),
      ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/invoices/:documentId',
    describeRoute({ description: 'modify a invoice', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
          DueDate: v.pipe(v.string(), v.metadata({ examples: [20190130] })),
          InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
          InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
          Number: v.pipe(v.string(), v.metadata({ examples: ['036459879874'] })),
          PaymentDate: v.pipe(v.string(), v.metadata({ examples: [20190131] })),
          Type: v.pipe(
            v.picklist([
              'commercial-invoice',
              'credit-note',
              'amending-invoice',
              'self-billing',
              'credit-self-billing',
              'down-payment-invoice',
              'informations-invoice',
            ]),
            v.metadata({ examples: ['commercial-invoice'] }),
          ),
          VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
        }),
      ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Amount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          Reference: v.pipe(v.string(), v.metadata({ examples: ['décla CFE'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId',
    describeRoute({ description: 'delete a payroll', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId',
    describeRoute({ description: 'modify a payroll', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          EmployeeContributions: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
          EmployerContributions: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
          NetAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1005.63] }),
          ),
          TotalGrossAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    describeRoute({ description: 'delete a payslip', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    describeRoute({ description: 'modify a payslip', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          EmployeeContributions: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [2000.5] }),
          ),
          EmployerContributions: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [400.5] }),
          ),
          End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
          FixedGrossAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
          NetAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1005.63] }),
          ),
          TotalGrossAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
          Vacation: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [20.5] }),
          ),
          VariableGrossAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
        }),
      ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          ContractDate: v.pipe(v.string(), v.metadata({ examples: ['20190202'] })),
          ContractDuration: v.pipe(v.string(), v.metadata({ examples: ['6 mois'] })),
          ContractualChange: v.pipe(v.string(), v.metadata({ examples: ['augmentation'] })),
          Position: v.pipe(v.string(), v.metadata({ examples: ['cadre'] })),
          WageDevelopments: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
        }),
      ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Amount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
        }),
      ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          CollectedVAT: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
          CreditVAT: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [400.5] }),
          ),
          DeductibleVAT: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [20.5] }),
          ),
          End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
          ExemptTurnover: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          Number: v.pipe(v.string(), v.metadata({ examples: ['153126'] })),
          PayableVAT: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [2000.5] }),
          ),
          TaxableTurnover: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          NetIncome: v.pipe(v.number(), v.metadata({ examples: [52634.36] })),
          NetPosition: v.pipe(v.number(), v.metadata({ examples: [14580.36] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180101'] })),
          Tax: v.pipe(v.number(), v.metadata({ examples: [45698.36] })),
          TaxableIncome: v.pipe(v.number(), v.metadata({ examples: [869523.36] })),
          Turnover: v.pipe(v.number(), v.metadata({ examples: [1025.36] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
          FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Accounting'] })),
          Workbook: v.pipe(v.string(), v.metadata({ examples: ['Accounting'] })),
          Class: v.pipe(v.string(), v.metadata({ examples: ['Invoice'] })),
          AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20180201,null'] })),
          WithFolders: v.pipe(v.string(), v.metadata({ examples: ['yes'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          DeliveryDate: v.pipe(v.string(), v.metadata({ examples: ['20191123082536,null'] })),
          AccountingDate: v.pipe(v.string(), v.metadata({ examples: ['20170215,null'] })),
          Number: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: ['12,17'] }),
          ),
          Workbook: v.pipe(v.string(), v.metadata({ examples: ['cashwoucher'] })),
          YearMonth: v.pipe(v.string(), v.metadata({ examples: ['201802'] })),
          Class: v.pipe(v.string(), v.metadata({ examples: ['invoice'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['delivered'] })),
          TargetFolderName: v.pipe(v.string(), v.metadata({ examples: ['Exercice*'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          ContractReference: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
          Number: v.pipe(v.string(), v.metadata({ examples: ['201603'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.union([
        v.partial(
          v.object({
            Balance: v.pipe(v.number(), v.metadata({ examples: [1352.63] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            Number: v.pipe(v.number(), v.metadata({ examples: ['10015848'] })),
            StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
              v.object({
                AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
                Workbook: v.pipe(
                  v.picklist([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]),
                  v.metadata({ examples: ['fiscal'] }),
                ),
                YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
              }),
            ),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Balance: v.pipe(v.number(), v.metadata({ examples: [1352.63] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Number: v.pipe(v.number(), v.metadata({ examples: ['10015848'] })),
            StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          }),
        ),
      ]),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          Accounting: v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Balance: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          File: v.file(),
          Number: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: ['10015848'] }),
          ),
          StatementDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['ogm of the company'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20180202'] })),
          DividendDistributions: v.pipe(v.number(), v.metadata({ examples: [1025.36] })),
          DividendDistributionsDate: v.pipe(v.string(), v.metadata({ examples: ['20180203'] })),
          Event: v.pipe(
            v.picklist([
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
            ]),
            v.description(
              "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
            ),
            v.metadata({ examples: ['EGM'] }),
          ),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Folder one'] })),
          Keywords: v.pipe(v.string(), v.metadata({ examples: ['juridique'] })),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Rights: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Folder one'] })),
          Keywords: v.pipe(v.string(), v.metadata({ examples: ['juridique'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
          FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] })),
          Type: v.pipe(
            v.picklist([
              'contract',
              'engagement-letter',
              'amendment',
              'purchase-order',
              'delivery-order',
              'quotation',
              'other',
            ]),
            v.metadata({ examples: ['amendment'] }),
          ),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.union([
        v.partial(
          v.object({
            Amount: v.pipe(v.string(), v.metadata({ examples: ['1001.36'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['contrat client'] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            Reference: v.pipe(v.string(), v.metadata({ examples: ['151465AFHIA'] })),
            StartDate: v.pipe(v.string(), v.metadata({ examples: ['20181128'] })),
            Type: v.pipe(
              v.picklist([
                'contract',
                'engagement-letter',
                'amendment',
                'purchase-order',
                'delivery-order',
                'quotation',
                'other',
              ]),
              v.metadata({ examples: ['quotation'] }),
            ),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
              v.object({
                AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
                Workbook: v.pipe(
                  v.picklist([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]),
                  v.metadata({ examples: ['fiscal'] }),
                ),
                YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
              }),
            ),
            Amount: v.pipe(v.string(), v.metadata({ examples: ['1001.36'] })),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            Designation: v.pipe(v.string(), v.metadata({ examples: ['contrat client'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Reference: v.pipe(v.string(), v.metadata({ examples: ['151465AFHIA'] })),
            StartDate: v.pipe(v.string(), v.metadata({ examples: ['20181128'] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            Type: v.pipe(
              v.picklist([
                'contract',
                'engagement-letter',
                'amendment',
                'purchase-order',
                'delivery-order',
                'quotation',
                'other',
              ]),
              v.metadata({ examples: ['quotation'] }),
            ),
          }),
        ),
      ]),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          Accounting: v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
          Amount: v.pipe(v.string(), v.metadata({ examples: ['1001.36'] })),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['contrat client'] })),
          File: v.file(),
          Reference: v.pipe(v.string(), v.metadata({ examples: ['151465AFHIA'] })),
          StartDate: v.pipe(v.string(), v.metadata({ examples: ['20181128'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          Type: v.pipe(
            v.picklist([
              'contract',
              'engagement-letter',
              'amendment',
              'purchase-order',
              'delivery-order',
              'quotation',
              'other',
            ]),
            v.metadata({ examples: ['quotation'] }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.union([
        v.partial(
          v.object({
            Amount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            Order: v.pipe(
              v.picklist([
                '1st advance',
                '2nd advance',
                '3rd advance',
                '4th advance',
                'regularization',
              ]),
              v.metadata({ examples: ['1st advance'] }),
            ),
            Rate: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [10.63] }),
            ),
            TaxBase: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [123.36] }),
            ),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
              v.object({
                AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
                Workbook: v.pipe(
                  v.picklist([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]),
                  v.metadata({ examples: ['fiscal'] }),
                ),
                YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
              }),
            ),
            Amount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Order: v.pipe(
              v.picklist([
                '1st advance',
                '2nd advance',
                '3rd advance',
                '4th advance',
                'regularization',
              ]),
              v.metadata({ examples: ['1st advance'] }),
            ),
            Rate: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [10.63] }),
            ),
            TaxBase: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [123.36] }),
            ),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          }),
        ),
      ]),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          Accounting: v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
          Amount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          File: v.file(),
          Order: v.pipe(
            v.picklist([
              '1st advance',
              '2nd advance',
              '3rd advance',
              '4th advance',
              'regularization',
            ]),
            v.metadata({ examples: ['1st advance'] }),
          ),
          Rate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [10.63] }),
          ),
          TaxBase: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [123.36] }),
          ),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          KeepOld: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          PortfolioId: v.pipe(v.string(), v.metadata({ examples: ['T1OJFOAZ7449420F'] })),
          SecondaryPortfolioId: v.pipe(v.string(), v.metadata({ examples: ['T1OJFOAZ7449420F'] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          DeliveryDate: v.pipe(v.string(), v.metadata({ examples: ['20191123082536,null'] })),
          AccountingDate: v.pipe(v.string(), v.metadata({ examples: ['20170215,null'] })),
          Number: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: ['12,17'] }),
          ),
          Class: v.pipe(v.string(), v.metadata({ examples: ['invoice'] })),
          TargetFolderName: v.pipe(v.string(), v.metadata({ examples: ['Exercice*'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture EDF'] })),
          FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] })),
          Class: v.pipe(v.string(), v.metadata({ examples: ['Contract'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.union([
        v.partial(
          v.object({ DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })) }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
              v.object({
                AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
                Workbook: v.pipe(
                  v.picklist([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]),
                  v.metadata({ examples: ['fiscal'] }),
                ),
                YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
              }),
            ),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          }),
        ),
      ]),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          Accounting: v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          File: v.file(),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          ContractType: v.pipe(v.string(), v.metadata({ examples: ['01'] })),
          EmployeeNumber: v.pipe(v.string(), v.metadata({ examples: ['13587FAZCD420F'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Function: v.pipe(v.string(), v.metadata({ examples: ['commercial'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          PostalMail: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          SSNumber: v.pipe(v.string(), v.metadata({ examples: ['1542012365985215'] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
          FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] })),
          Status: v.pipe(v.picklist(['R', 'W', 'V']), v.metadata({ examples: ['R'] })),
          NoExpenseReport: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: ['1'] }),
          ),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.union([
        v.partial(
          v.object({
            Account: v.pipe(
              v.picklist(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']),
              v.metadata({ examples: ['CAB'] }),
            ),
            ArchivalDate: v.pipe(v.string(), v.metadata({ examples: [20211231] })),
            BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
            ExpenseReportId: v.pipe(v.string(), v.metadata({ examples: ['PFOIAHF874984'] })),
            Provider: v.pipe(v.string(), v.metadata({ examples: ['G7'] })),
            Reason: v.pipe(v.string(), v.metadata({ examples: ['taxi'] })),
            Status: v.pipe(v.picklist(['R', 'V', 'W']), v.metadata({ examples: ['R'] })),
            VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
          }),
        ),
        v.partial(
          v.object({
            Account: v.pipe(
              v.picklist(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']),
              v.metadata({ examples: ['CAB'] }),
            ),
            Accounting: v.partial(
              v.object({
                AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
                Workbook: v.pipe(
                  v.picklist([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]),
                  v.metadata({ examples: ['fiscal'] }),
                ),
                YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
              }),
            ),
            ArchivalDate: v.pipe(v.string(), v.metadata({ examples: [20211231] })),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
            ExpenseReportId: v.pipe(v.string(), v.metadata({ examples: ['PFOIAHF874984'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Provider: v.pipe(v.string(), v.metadata({ examples: ['G7'] })),
            Reason: v.pipe(v.string(), v.metadata({ examples: ['taxi'] })),
            Status: v.pipe(v.picklist(['R', 'V', 'W']), v.metadata({ examples: ['R'] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
          }),
        ),
      ]),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          Account: v.pipe(
            v.picklist(['CAB', 'IKM', 'PRK', 'TXI', 'VOY', 'PTT', 'FHR', 'DIV', 'RES']),
            v.metadata({ examples: ['CAB'] }),
          ),
          Accounting: v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: [20211231] })),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          BeforeVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1000] }),
          ),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
          ExpenseReportId: v.pipe(v.string(), v.metadata({ examples: ['PFOIAHF874984'] })),
          File: v.file(),
          Provider: v.pipe(v.string(), v.metadata({ examples: ['G7'] })),
          Reason: v.pipe(v.string(), v.metadata({ examples: ['taxi'] })),
          Status: v.pipe(v.picklist(['R', 'V', 'W']), v.metadata({ examples: ['R'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          VAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [19.5] }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
          FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] })),
          WithExtend: v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20180526,null'] })),
          ExpenseDate: v.pipe(v.any(), v.metadata({ examples: ['20180526,null'] })),
          SortOrder: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
          SortName: v.pipe(
            v.picklist(['ExpenseDate', 'InclVAT', 'Title']),
            v.metadata({ examples: ['ExpenseDate'] }),
          ),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.union([
        v.partial(
          v.object({
            BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
            InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
            ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20200203'] })),
            VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
              v.object({
                AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
                Workbook: v.pipe(
                  v.picklist([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]),
                  v.metadata({ examples: ['fiscal'] }),
                ),
                YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
              }),
            ),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
            ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20200203'] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
          }),
        ),
      ]),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          Accounting: v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          BeforeVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1000] }),
          ),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          ExpenseDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
          File: v.file(),
          InclVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1200] }),
          ),
          ProcessingDate: v.pipe(v.string(), v.metadata({ examples: ['20200203'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          VAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [19.5] }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        expenseReportId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321'] })),
          Status: v.pipe(v.picklist(['R', 'W', 'V']), v.metadata({ examples: ['R'] })),
          FolderDate: v.pipe(v.string(), v.metadata({ examples: [20180202000000] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          PolicyNumber: v.pipe(v.string(), v.metadata({ examples: ['1358'] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Title: v.pipe(v.string(), v.metadata({ examples: ['factrure'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
          Number: v.pipe(v.string(), v.metadata({ examples: [23585] })),
          InclVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: ['100.50,123.69'] }),
          ),
          BeforeVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: ['102.50,123.69'] }),
          ),
          DueDate: v.pipe(v.string(), v.metadata({ examples: ['20201231,20211231'] })),
          PaymentDate: v.pipe(v.string(), v.metadata({ examples: ['20201201,20211201'] })),
          InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20201201'] })),
          FolderDate: v.pipe(v.string(), v.metadata({ examples: ['20180306,null'] })),
          AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20220101'] })),
          WithExtend: v.pipe(v.string(), v.metadata({ examples: ['202102,null'] })),
          Extend: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '[{"Name":"field1","Equals":"test"},{"Name":"field2","Start":"20180101"},{"Name":"field3","End":"20190101"}]',
              ],
            }),
          ),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          SortOrder: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
          SortName: v.pipe(
            v.picklist([
              'DueDate',
              'PaymentDate',
              'InvoiceDate',
              'InclVAT',
              'Contracting',
              'Title',
            ]),
            v.metadata({ examples: ['PaymentDate'] }),
          ),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.union([
        v.partial(
          v.object({
            BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            DueDate: v.pipe(v.string(), v.metadata({ examples: [20190130] })),
            InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
            InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
            Number: v.pipe(v.string(), v.metadata({ examples: ['036459879874'] })),
            PaymentDate: v.pipe(v.string(), v.metadata({ examples: [20190131] })),
            Type: v.pipe(
              v.picklist([
                'commercial-invoice',
                'credit-note',
                'amending-invoice',
                'self-billing',
                'credit-self-billing',
                'down-payment-invoice',
                'informations-invoice',
              ]),
              v.metadata({ examples: ['commercial-invoice'] }),
            ),
            VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
              v.object({
                AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
                Workbook: v.pipe(
                  v.picklist([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]),
                  v.metadata({ examples: ['fiscal'] }),
                ),
                YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
              }),
            ),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            BeforeVAT: v.pipe(v.number(), v.metadata({ examples: [1000] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            DueDate: v.pipe(v.string(), v.metadata({ examples: [20190130] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            InclVAT: v.pipe(v.number(), v.metadata({ examples: [1200] })),
            InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
            Number: v.pipe(v.string(), v.metadata({ examples: ['036459879874'] })),
            PaymentDate: v.pipe(v.string(), v.metadata({ examples: [20190131] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            Type: v.pipe(
              v.picklist([
                'commercial-invoice',
                'credit-note',
                'amending-invoice',
                'self-billing',
                'credit-self-billing',
                'down-payment-invoice',
                'informations-invoice',
              ]),
              v.metadata({ examples: ['commercial-invoice'] }),
            ),
            VAT: v.pipe(v.number(), v.metadata({ examples: [19.5] })),
          }),
        ),
      ]),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          Accounting: v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          BeforeVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1000] }),
          ),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          DueDate: v.pipe(v.string(), v.metadata({ examples: [20190130] })),
          File: v.file(),
          InclVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1200] }),
          ),
          InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20200202'] })),
          Number: v.pipe(v.string(), v.metadata({ examples: ['036459879874'] })),
          PaymentDate: v.pipe(v.string(), v.metadata({ examples: [20190131] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          Type: v.pipe(
            v.picklist([
              'commercial-invoice',
              'credit-note',
              'amending-invoice',
              'self-billing',
              'credit-self-billing',
              'down-payment-invoice',
              'informations-invoice',
            ]),
            v.metadata({ examples: ['commercial-invoice'] }),
          ),
          VAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [19.5] }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Amount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1000] }),
          ),
          Category: v.pipe(
            v.picklist([
              'debt spreading',
              'bank loan',
              'current account',
              'overdraft agreement',
              'leasing',
              'obligation',
            ]),
            v.metadata({ examples: ['debt spreading'] }),
          ),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['emprunt entreprise'] })),
          DueAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1000.6] }),
          ),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          MonthsNumber: v.pipe(v.number(), v.metadata({ examples: [12] })),
          Rate: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [2.5] }),
          ),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
          TotalCost: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [10200] }),
          ),
        }),
      ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Text: v.pipe(v.string(), v.metadata({ examples: ['*welcom*'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          MessageDate: v.pipe(v.string(), v.metadata({ examples: ['20190202'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Level: v.pipe(
            v.picklist(['confidential', 'regular']),
            v.metadata({ examples: ['confidential'] }),
          ),
          MessageDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Notify: v.partial(
            v.object({
              How: v.pipe(v.picklist(['std', 'mail', 'sms']), v.metadata({ examples: ['sms'] })),
              MemberIds: v.array(
                v.pipe(v.string(), v.metadata({ examples: [['PJOFJAFJAOJ', 'PJFJAPJF']] })),
              ),
            }),
          ),
          Text: v.pipe(v.string(), v.metadata({ examples: ['<p> hello world </p>'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        messageId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/messages/:messageId',
    describeRoute({ description: 'Modify a Message', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        messageId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Level: v.pipe(
            v.picklist(['confidential', 'regular']),
            v.metadata({ examples: ['confidential'] }),
          ),
          MessageDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Notify: v.partial(
            v.object({
              How: v.pipe(v.picklist(['std', 'mail', 'sms']), v.metadata({ examples: ['sms'] })),
              MemberIds: v.array(
                v.pipe(v.string(), v.metadata({ examples: [['PJOFJAFJAOJ', 'PJFJAPJF']] })),
              ),
            }),
          ),
          Text: v.pipe(v.string(), v.metadata({ examples: ['<p> hello world </p>'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.union([
        v.partial(
          v.object({
            Amount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            Reference: v.pipe(v.string(), v.metadata({ examples: ['décla CFE'] })),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
              v.object({
                AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
                Workbook: v.pipe(
                  v.picklist([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]),
                  v.metadata({ examples: ['fiscal'] }),
                ),
                YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
              }),
            ),
            Amount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Reference: v.pipe(v.string(), v.metadata({ examples: ['décla CFE'] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          }),
        ),
      ]),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          Accounting: v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
          Amount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          File: v.file(),
          Reference: v.pipe(v.string(), v.metadata({ examples: ['décla CFE'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Comment: v.pipe(v.string(), v.metadata({ examples: ['mon compte google'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['compte google'] })),
          Ident: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
          Link: v.pipe(v.string(), v.metadata({ examples: ['www.google.fr'] })),
          Password: v.pipe(v.string(), v.metadata({ examples: ['azerty'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        passwordId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        passwordId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        passwordId: v.pipe(v.string(), v.metadata({ examples: ['TJOFJAFA8Y'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Comment: v.pipe(v.string(), v.metadata({ examples: ['mon compte google'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['compte google'] })),
          Ident: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
          Link: v.pipe(v.string(), v.metadata({ examples: ['www.google.fr'] })),
          Password: v.pipe(v.string(), v.metadata({ examples: ['azerty'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
          Begin: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.union([
        v.partial(
          v.object({
            Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            EmployeeContributions: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1352.63] }),
            ),
            EmployerContributions: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
            NetAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1005.63] }),
            ),
            TotalGrossAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1548.63] }),
            ),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
              v.object({
                AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
                Workbook: v.pipe(
                  v.picklist([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]),
                  v.metadata({ examples: ['fiscal'] }),
                ),
                YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
              }),
            ),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            EmployeeContributions: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1352.63] }),
            ),
            EmployerContributions: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            NetAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1005.63] }),
            ),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            TotalGrossAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1548.63] }),
            ),
          }),
        ),
      ]),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          Accounting: v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          EmployeeContributions: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
          EmployerContributions: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
          File: v.file(),
          NetAmount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1005.63] }),
          ),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          TotalGrossAmount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        payrollId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.union([
        v.partial(
          v.object({ DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })) }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
              v.object({
                AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
                Workbook: v.pipe(
                  v.picklist([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]),
                  v.metadata({ examples: ['fiscal'] }),
                ),
                YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
              }),
            ),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          }),
        ),
      ]),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          Accounting: v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          File: v.file(),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        payrollId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.union([
        v.partial(
          v.object({
            Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            EmployeeContributions: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [2000.5] }),
            ),
            EmployerContributions: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [400.5] }),
            ),
            End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
            FixedGrossAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1352.63] }),
            ),
            NetAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1005.63] }),
            ),
            TotalGrossAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1548.63] }),
            ),
            Vacation: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [20.5] }),
            ),
            VariableGrossAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
              v.object({
                AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
                Workbook: v.pipe(
                  v.picklist([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]),
                  v.metadata({ examples: ['fiscal'] }),
                ),
                YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
              }),
            ),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            EmployeeContributions: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [2000.5] }),
            ),
            EmployerContributions: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [400.5] }),
            ),
            End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            FixedGrossAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1352.63] }),
            ),
            NetAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1005.63] }),
            ),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            TotalGrossAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1548.63] }),
            ),
            Vacation: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [20.5] }),
            ),
            VariableGrossAmount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
          }),
        ),
      ]),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          Accounting: v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          EmployeeContributions: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [2000.5] }),
          ),
          EmployerContributions: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [400.5] }),
          ),
          End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
          File: v.file(),
          FixedGrossAmount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
          NetAmount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1005.63] }),
          ),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          TotalGrossAmount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
          Vacation: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [20.5] }),
          ),
          VariableGrossAmount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        portfolioId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Brand: v.pipe(v.string(), v.metadata({ examples: ['Renault'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['Peugeot Lyon'] })),
          CompanyTax: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          DateIn: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
          DateOut: v.pipe(v.string(), v.metadata({ examples: ['20201802'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['peugeot siège'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(v.array(v.string()), v.metadata({ examples: [['paris', 'clio']] })),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Model: v.pipe(v.string(), v.metadata({ examples: ['Clio'] })),
          RegistrationDate: v.pipe(v.string(), v.metadata({ examples: ['20181231'] })),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['AA001AA'] })),
          Type: v.pipe(v.string(), v.metadata({ examples: ['car'] })),
          Value: v.pipe(v.number(), v.metadata({ examples: [1500.23] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          ProviderNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        requireddocumentid: v.pipe(v.string(), v.metadata({ examples: ['T156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          File: v.partial(
            v.object({
              Content64Encoded: v.pipe(
                v.string(),
                v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
              ),
              Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          File: v.file(),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        requireddocumentid: v.pipe(v.string(), v.metadata({ examples: ['T156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Status: v.pipe(
            v.picklist(['waiting', 'ended', 'validated']),
            v.metadata({ examples: ['waiting'] }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        requireddocumentid: v.pipe(v.string(), v.metadata({ examples: ['T156HUFHA476'] })),
        documentId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.union([
        v.partial(
          v.object({
            ContractDate: v.pipe(v.string(), v.metadata({ examples: ['20190202'] })),
            ContractDuration: v.pipe(v.string(), v.metadata({ examples: ['6 mois'] })),
            ContractualChange: v.pipe(v.string(), v.metadata({ examples: ['augmentation'] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            Position: v.pipe(v.string(), v.metadata({ examples: ['cadre'] })),
            WageDevelopments: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1548.63] }),
            ),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
              v.object({
                AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
                Workbook: v.pipe(
                  v.picklist([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]),
                  v.metadata({ examples: ['fiscal'] }),
                ),
                YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
              }),
            ),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            ContractDate: v.pipe(v.string(), v.metadata({ examples: ['20190202'] })),
            ContractDuration: v.pipe(v.string(), v.metadata({ examples: ['6 mois'] })),
            ContractualChange: v.pipe(v.string(), v.metadata({ examples: ['augmentation'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Position: v.pipe(v.string(), v.metadata({ examples: ['cadre'] })),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
            WageDevelopments: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1548.63] }),
            ),
          }),
        ),
      ]),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          Accounting: v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          ContractDate: v.pipe(v.string(), v.metadata({ examples: ['20190202'] })),
          ContractDuration: v.pipe(v.string(), v.metadata({ examples: ['6 mois'] })),
          ContractualChange: v.pipe(v.string(), v.metadata({ examples: ['augmentation'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          File: v.file(),
          Position: v.pipe(v.string(), v.metadata({ examples: ['cadre'] })),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          WageDevelopments: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.union([
        v.partial(
          v.object({
            Amount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
              v.object({
                AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
                Workbook: v.pipe(
                  v.picklist([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]),
                  v.metadata({ examples: ['fiscal'] }),
                ),
                YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
              }),
            ),
            Amount: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          }),
        ),
      ]),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          Accounting: v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
          Amount: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          DeclarationDate: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          File: v.file(),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Periodicity: v.pipe(
            v.picklist(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']),
            v.metadata({ examples: ['monthly'] }),
          ),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
          Type: v.pipe(
            v.picklist(['mandatory', 'optional', 'null']),
            v.metadata({ examples: ['mandatory'] }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Number: v.pipe(v.string(), v.metadata({ examples: [23585] })),
          InclVat: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: ['100.50,101.50'] }),
          ),
          BeforeVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: ['102.50,101.50'] }),
          ),
          DueDate: v.pipe(v.string(), v.metadata({ examples: ['20201231'] })),
          PaymentDate: v.pipe(v.string(), v.metadata({ examples: ['20201201,null'] })),
          InvoiceDate: v.pipe(v.string(), v.metadata({ examples: ['20201201,null'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          ArchivalDate: v.pipe(v.string(), v.metadata({ examples: ['20160203'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['taxes foncières'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Date: v.pipe(v.string(), v.metadata({ examples: ['20160321, null'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.union([
        v.partial(
          v.object({
            Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            CollectedVAT: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1548.63] }),
            ),
            CreditVAT: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [400.5] }),
            ),
            DeductibleVAT: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [20.5] }),
            ),
            DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })),
            End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
            ExemptTurnover: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            Number: v.pipe(v.string(), v.metadata({ examples: ['153126'] })),
            PayableVAT: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [2000.5] }),
            ),
            TaxableTurnover: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1352.63] }),
            ),
          }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
              v.object({
                AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
                Workbook: v.pipe(
                  v.picklist([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]),
                  v.metadata({ examples: ['fiscal'] }),
                ),
                YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
              }),
            ),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            CollectedVAT: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1548.63] }),
            ),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            CreditVAT: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [400.5] }),
            ),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            DeductibleVAT: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [20.5] }),
            ),
            End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
            ExemptTurnover: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [132.63] }),
            ),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Number: v.pipe(v.string(), v.metadata({ examples: ['153126'] })),
            PayableVAT: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [2000.5] }),
            ),
            TaxableTurnover: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.metadata({ examples: [1352.63] }),
            ),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          }),
        ),
      ]),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          Accounting: v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Begin: v.pipe(v.string(), v.metadata({ examples: ['20160801'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          CollectedVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1548.63] }),
          ),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          CreditVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [400.5] }),
          ),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          DeductibleVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [20.5] }),
          ),
          End: v.pipe(v.string(), v.metadata({ examples: ['20160831'] })),
          ExemptTurnover: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [132.63] }),
          ),
          File: v.file(),
          Number: v.pipe(v.string(), v.metadata({ examples: ['153126'] })),
          PayableVAT: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [2000.5] }),
          ),
          TaxableTurnover: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({
                type: 'number',
                minimum: -3.4028234663852886e38,
                maximum: 3.4028234663852886e38,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1352.63] }),
          ),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        documentClass: v.pipe(v.string(), v.metadata({ examples: ['birthCertificate'] })),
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
                v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P123'] })) })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFKJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        documentClass: v.pipe(v.string(), v.metadata({ examples: ['birthCertificate'] })),
      }),
    ),
    validator(
      'json',
      v.union([
        v.partial(
          v.object({ DocumentId: v.pipe(v.string(), v.metadata({ examples: ['PBUFBAUBF1531'] })) }),
        ),
        v.partial(
          v.object({
            Accounting: v.partial(
              v.object({
                AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
                Workbook: v.pipe(
                  v.picklist([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]),
                  v.metadata({ examples: ['fiscal'] }),
                ),
                YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
              }),
            ),
            Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
            Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
            Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
            Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
            File: v.partial(
              v.object({
                Content64Encoded: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: v.pipe(v.string(), v.metadata({ examples: ['MonDocument.pdf'] })),
              }),
            ),
            Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
          }),
        ),
      ]),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          Accounting: v.partial(
            v.object({
              AccountedOn: v.pipe(v.string(), v.metadata({ examples: ['20181202'] })),
              Workbook: v.pipe(
                v.picklist([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]),
                v.metadata({ examples: ['fiscal'] }),
              ),
              YearMonth: v.pipe(v.string(), v.metadata({ examples: [201902] })),
            }),
          ),
          Author: v.pipe(v.string(), v.metadata({ examples: ['Antoine Dupond'] })),
          Code: v.pipe(v.string(), v.metadata({ examples: ['COD'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['my document'] })),
          Date: v.pipe(v.string(), v.metadata({ examples: ['20161203'] })),
          File: v.file(),
          Title: v.pipe(v.string(), v.metadata({ examples: ['Facture décembre'] })),
        }),
      ),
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
      v.object({
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['PJOFJAFA8Y'] })),
        documentClass: v.pipe(v.string(), v.metadata({ examples: ['birthCertificate'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          ContractReference: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          PortfolioId: v.pipe(v.string(), v.metadata({ examples: ['T1OJFOAZ7449420F'] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          CustomerNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          PolicyNumber: v.pipe(v.string(), v.metadata({ examples: ['1358'] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Amount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1000] }),
          ),
          Category: v.pipe(
            v.picklist([
              'debt spreading',
              'bank loan',
              'current account',
              'overdraft agreement',
              'leasing',
              'obligation',
            ]),
            v.metadata({ examples: ['debt spreading'] }),
          ),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['emprunt entreprise'] })),
          DueAmount: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [1000.6] }),
          ),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          MonthsNumber: v.pipe(v.number(), v.metadata({ examples: [12] })),
          Rate: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [2.5] }),
          ),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
          TotalCost: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [10200] }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          ProviderNumber: v.pipe(v.string(), v.metadata({ examples: ['13587449420F'] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P1987HGFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          Designation: v.pipe(v.string(), v.metadata({ examples: ['client pièces détachées'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          Periodicity: v.pipe(
            v.picklist(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']),
            v.metadata({ examples: ['monthly'] }),
          ),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
          Type: v.pipe(
            v.picklist(['mandatory', 'optional', 'null']),
            v.metadata({ examples: ['mandatory'] }),
          ),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
    validator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/loans/all',
    describeRoute({
      description: 'Returns list of all loan folders even archived of the space',
      responses: { '200': LoanResponse },
    }),
    validator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T12FJOAHJ34'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15HBGUFA76'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198JFUAFA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
          Comment: v.pipe(v.string(), v.metadata({ examples: ['pieces company'] })),
          ContractType: v.pipe(v.string(), v.metadata({ examples: ['01'] })),
          EmployeeNumber: v.pipe(v.string(), v.metadata({ examples: ['13587FAZCD420F'] })),
          End: v.pipe(v.string(), v.metadata({ examples: ['20190101'] })),
          Function: v.pipe(v.string(), v.metadata({ examples: ['commercial'] })),
          Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
          Keywords: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['paris', 'comptabilité']] }),
          ),
          Level: v.pipe(
            v.picklist(['confidential', 'regular', 'public']),
            v.metadata({ examples: ['confidential'] }),
          ),
          PostalMail: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          SSNumber: v.pipe(v.string(), v.metadata({ examples: ['1542012365985215'] })),
          Start: v.pipe(v.string(), v.metadata({ examples: ['20180630'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P15HBGUFA76'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646IFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          ClientManagement: v.picklist(['no', 'manager', 'adn']),
          EmployeeAccess: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          Folders: v.array(
            v.partial(
              v.object({
                Id: v.pipe(v.string(), v.metadata({ examples: ['PK8481482'] })),
                Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
              }),
            ),
          ),
          GroupIds: v.array(
            v.pipe(v.string(), v.metadata({ examples: [['PJFIA84', 'PHAJHFJHA']] })),
          ),
          IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          Player: v.pipe(
            v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
            v.metadata({ examples: ['guest'] }),
          ),
          PlayerEnd: v.pipe(v.string(), v.metadata({ examples: ['20190601'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          ClientManagement: v.picklist(['no', 'manager', 'adn']),
          EmployeeAccess: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          Folders: v.array(
            v.partial(
              v.object({
                Id: v.pipe(v.string(), v.metadata({ examples: ['PK8481482'] })),
                Right: v.pipe(v.picklist(['read', 'write']), v.metadata({ examples: ['read'] })),
              }),
            ),
          ),
          GroupIds: v.array(
            v.pipe(v.string(), v.metadata({ examples: [['PJFIA84', 'PHAJHFJHA']] })),
          ),
          IsAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          Player: v.pipe(
            v.picklist(['guest', 'owner', 'manager', 'assistant', 'collaborator']),
            v.metadata({ examples: ['guest'] }),
          ),
          PlayerEnd: v.pipe(v.string(), v.metadata({ examples: ['20190601'] })),
        }),
      ),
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
                v.partial(
                  v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['T1234'] })) }),
                ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P198NFNIAJFAA46'] })),
        invitationId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Contact: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })),
          Message: v.pipe(
            v.string(),
            v.metadata({ examples: ["<p> Bienvenue dans l'espace de l'envtreprise SOCIETE </p>"] }),
          ),
          Signature: v.pipe(v.string(), v.metadata({ examples: ['cordialement'] })),
          Subject: v.pipe(v.string(), v.metadata({ examples: ['invitation sur le coffre'] })),
        }),
      ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T15646476'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:memberId/folders/:id',
    describeRoute({ description: 'Modify an access', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['T18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
        memberId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })),
      }),
    ),
    validator(
      'json',
      v.intersect([
        v.partial(
          v.object({
            Right: v.pipe(
              v.picklist(['write', 'read', 'none']),
              v.metadata({ examples: ['write'] }),
            ),
          }),
        ),
        v.partial(
          v.object({
            About: v.pipe(v.string(), v.metadata({ examples: ['<b> Mon premier dossier </b>'] })),
            Home: v.pipe(v.boolean(), v.metadata({ examples: ['yes'] })),
            Keywords: v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['paris', 'comptabilité']] }),
            ),
            Level: v.pipe(
              v.picklist(['confidential', 'regular', 'public']),
              v.metadata({ examples: ['confidential'] }),
            ),
          }),
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/providers',
    describeRoute({
      description: 'Returns folder with Id and provider data',
      responses: { '200': ProviderResponse },
    }),
    validator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    validator('query', v.partial(v.object({ WithContractingPartner: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/providers/all',
    describeRoute({
      description: 'Returns folder with Id and provider data (even archived)',
      responses: { '200': ProviderResponse },
    }),
    validator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    validator('query', v.partial(v.object({ WithContractingPartner: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/search',
    describeRoute({
      description: 'Research text inside documents, folders or messages',
      responses: { '200': SearchResponse },
    }),
    validator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          Query: v.pipe(v.string(), v.metadata({ examples: ['durand'] })),
          Range: v.pipe(v.string(), v.metadata({ examples: ['10-19'] })),
          QueryContext: v.partial(
            v.object({
              Class: v.pipe(
                v.picklist(['Folder', 'Document', 'Message']),
                v.metadata({ examples: ['Folder'] }),
              ),
              Filters: v.partial(
                v.object({
                  DocumentClass: v.pipe(v.string(), v.metadata({ examples: ['payslip'] })),
                  ExcludedFolders: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.string()),
                  ),
                  IncludedFolders: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.pipe(v.string(), v.metadata({ examples: [['POJFA9492']] }))),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/social-regimes',
    describeRoute({
      description: 'Returns folder with Id and social regime data',
      responses: { '200': SocialRegimeResponse },
    }),
    validator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    validator('query', v.partial(v.object({ WithContractingPartner: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/social-regimes/all',
    describeRoute({
      description: 'Returns folder with Id and social regime data (even archived)',
      responses: { '200': SocialRegimeResponse },
    }),
    validator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    validator('query', v.partial(v.object({ WithContractingPartner: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/spaces-invoicings',
    describeRoute({
      description: 'Returns CSV Invoicings of the spaces for the account of the spaceId',
      responses: { '200': SpacesInvoicingResponse },
    }),
    validator(
      'param',
      v.object({ spaceId: v.pipe(v.string(), v.metadata({ examples: ['P156HUFHA476'] })) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({ Date: v.pipe(v.string(), v.metadata({ examples: ['20160321,null'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
