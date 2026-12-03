import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
              jsonSchemaExamples: ['private'],
            }),
          ),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['P1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LegalStatut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SA'] })),
          Logo: Schema.optionalKey(
            Schema.Struct({
              Content64Encoded: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['NIFHAZFA07GA='] }),
              ),
              Name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['toto.png'] }),
              ),
            }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
          ),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [5146486846] }),
          ),
          TemplateSpaceId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PKOJOFOFKAOKF'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals(['enterprise', 'company', 'association']).annotate({
              jsonSchemaExamples: ['company'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals(['private', 'enterprise', 'company', 'association']).annotate({
              jsonSchemaExamples: ['private'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id',
    describeRoute({ description: 'Returns a space', responses: { '200': OneSpaceResponse } }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id',
    describeRoute({
      description: 'Delete a Space (only space not delivered to customer)',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id',
    describeRoute({
      description: 'Modify a Space (except private)',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Logo: Schema.optionalKey(
            Schema.Struct({
              Content64Encoded: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['NIFHAZFA07GA='] }),
              ),
              Name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['toto.png'] }),
              ),
            }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon Entreprise'] }),
          ),
          TemplateSpaceId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PHAOH8486'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['201603'] })),
          EffectiveDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160301'] }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181231'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          NetIncome: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [52634.36] })),
          NetPosition: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [14580.36] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180101'] })),
          Tax: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [45698.36] })),
          TaxableIncome: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [869523.36] }),
          ),
          Turnover: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1025.36] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160302,null'] }),
          ),
          Event: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OGM'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          HasCompanyRegistrationCertificate: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
          HasStatus: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
          HasSireneRegister: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
          HasMinutes: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180202'] })),
          DividendDistributions: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [1025.36] }),
          ),
          DividendDistributionsDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180203'] }),
          ),
          Event: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
              jsonSchemaExamples: ['EGM'],
            }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Source de France'] }),
          ),
          LegalName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Source de France SAS'] }),
          ),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12356213854'] }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['T198746'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApeCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['420F'] })),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my brother'] }),
          ),
          LegalName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise Dupond'] }),
          ),
          LegalStatut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SAS'] })),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['236542158'] }),
          ),
          Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EPT'] })),
          VatNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['46546847864'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Source de France'] }),
          ),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['12356213854'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          companyId: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
          companyId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApeCode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['420F'] })),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my brother'] }),
          ),
          LegalName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Mon entreprise Dupond'] }),
          ),
          LegalStatut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SAS'] })),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['236542158'] }),
          ),
          Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EPT'] })),
          VatNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['46546847864'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Address: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
              Complement: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
              ),
              Country: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
              ),
              Street: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
              ),
              ZipCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
              ),
            }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Office'] }),
          ),
          Email: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: [['bertrand@monmail.com']] }),
            ),
          ),
          Phone: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['+33606060606']] })),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          designation: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ZipFile: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['KPFKPKAAFKFJ'] }),
                    ),
                  }),
                ),
              ),
            },
            'multipart/form-data': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ ZipFile: Schema.optionalKey(Schema.instanceOf(File)) }),
                ),
              ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DocumentId: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['POFA872498'] })),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Groups: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('tax'),
              Schema.Literal('wealth management'),
              Schema.Literal('social'),
              Schema.Literal('social manager'),
              Schema.Literal('purchases'),
              Schema.Literal('sales'),
              Schema.Literal('legal'),
              Schema.Literal('accounting'),
            ]).annotate({ jsonSchemaExamples: [['social', 'legal']] }),
          ),
          IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          Role: Schema.optionalKey(
            Schema.Literals(['collaborator', 'assistant', 'empty']).annotate({
              jsonSchemaExamples: ['collaborator'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId/unactiveaccess',
    describeRoute({ description: 'close an access', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['T198NFNIAJFAA46'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          id: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(InvitationPersonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups',
    describeRoute({ description: 'Returns list of groups', responses: { '200': GroupResponse } }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['T198746'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EndDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups/:groupId',
    describeRoute({ description: 'Returns a group', responses: { '200': OneGroupResponse } }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId',
    describeRoute({ description: 'Modify a group', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EndDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160203'] })),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['RH'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Right: Schema.optionalKey(
            Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P187867864'] }),
          groupId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P1863763784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/legal',
    describeRoute({
      description: 'Returns legal information of a space (except private)',
      responses: { '200': OneLegalResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/legal',
    describeRoute({
      description: 'Modify legal information of a Space (except private)',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LegalSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/logo',
    describeRoute({
      description: 'Returns a space with the logo',
      responses: { '200': OneSpaceWithLogoResponse },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons',
    describeRoute({ description: 'Returns list of persons', responses: { '200': PersonResponse } }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Function: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['employee'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Germain'] })),
          Validated: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
          Email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['maxgermain@maxgermain.com'] }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Address: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
              Complement: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
              ),
              Country: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
              ),
              Street: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
              ),
              ZipCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
              ),
            }),
          ),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Birth: Schema.optionalKey(
            Schema.Struct({
              Date: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19671231] }),
              ),
              Place: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Lille'] })),
            }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my brother'] }),
          ),
          Email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['bertrand@monmail.com'] }),
          ),
          FirstName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Bertrand'] }),
          ),
          Mobile: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['+33606060606'] }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          Sex: Schema.optionalKey(
            Schema.Literals(['male', 'female']).annotate({ jsonSchemaExamples: ['male'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Germain'] })),
          Function: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['employee'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          Validated: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
          Email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['maxgermain@maxgermain.com'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
          IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          Player: Schema.Literals([
            'guest',
            'owner',
            'manager',
            'assistant',
            'collaborator',
          ]).annotate({ jsonSchemaExamples: ['guest'] }),
          PlayerEnd: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20210203'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId',
    describeRoute({ description: 'Returns a person', responses: { '200': OnePersonResponse } }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/persons/:personId',
    describeRoute({ description: 'delete a person', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/persons/:personId',
    describeRoute({ description: 'Modify a person', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Address: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
              Complement: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
              ),
              Country: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
              ),
              Street: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
              ),
              ZipCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
              ),
            }),
          ),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Birth: Schema.optionalKey(
            Schema.Struct({
              Date: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [19671231] }),
              ),
              Place: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Lille'] })),
            }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my brother'] }),
          ),
          Email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['bertrand@monmail.com'] }),
          ),
          FirstName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Bertrand'] }),
          ),
          Mobile: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['+33606060606'] }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          Sex: Schema.optionalKey(
            Schema.Literals(['male', 'female']).annotate({ jsonSchemaExamples: ['male'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Address: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
              Complement: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
              ),
              Country: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
              ),
              Street: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
              ),
              ZipCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
              ),
            }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Office'] }),
          ),
          Email: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: [['bertrand@monmail.com']] }),
            ),
          ),
          Phone: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['+33606060606']] })),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          designation: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['P1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }),
          personId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['My Portfolio'] }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          portfolioId: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Apply: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          Groups: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('tax'),
              Schema.Literal('wealth management'),
              Schema.Literal('social'),
              Schema.Literal('social manager'),
              Schema.Literal('purchases'),
              Schema.Literal('sales'),
              Schema.Literal('legal'),
              Schema.Literal('accounting'),
            ]).annotate({ jsonSchemaExamples: [['social', 'legal']] }),
          ),
          IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          Role: Schema.optionalKey(
            Schema.Literals(['collaborator', 'assistant', 'empty']).annotate({
              jsonSchemaExamples: ['collaborator'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['peugeot'] }),
          ),
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Brand: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Renault'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Peugeot Lyon'] }),
          ),
          CompanyTax: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          DateIn: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
          DateOut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['peugeot siège'] }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'clio']] }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Model: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Clio'] })),
          RegistrationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20181231'] }),
          ),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['AA001AA'] }),
          ),
          Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['car'] })),
          Value: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1500.23] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/status',
    describeRoute({
      description: 'Replace or Add a status',
      responses: { '204': { description: 'OK' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my first code'] }),
          ),
          Label: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['code 1'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['année 2019'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181231'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180101'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }) }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }),
          name: Schema.String.annotate({ jsonSchemaExamples: ['collect'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198746'] }),
          name: Schema.String.annotate({ jsonSchemaExamples: ['collect'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CustomerNumber: Schema.optionalKey(Schema.String),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          CustomerNumber: Schema.optionalKey(Schema.String),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FullText: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['durand'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['payslip'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201802] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['P1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Address: Schema.optionalKey(
            Schema.Struct({
              City: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Paris'] })),
              Complement: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['batiment A'] }),
              ),
              Country: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['France'] }),
              ),
              Street: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2, rue du chateau'] }),
              ),
              ZipCode: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['75001'] }),
              ),
            }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Société Dupond'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['P1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.optionalKey(
            Schema.Struct({
              Content64Encoded: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
              ),
              Name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
              ),
            }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SSNumber: Schema.optionalKey(Schema.String),
          EmployeeNumber: Schema.optionalKey(Schema.String),
          WithContractingPartner: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SSNumber: Schema.optionalKey(Schema.String),
          EmployeeNumber: Schema.optionalKey(Schema.String),
          WithContractingPartner: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeNumber: Schema.optionalKey(Schema.String),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmployeeNumber: Schema.optionalKey(Schema.String),
          WithContractingPartner: Schema.optionalKey(Schema.String),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['P1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Secrétariat juridique'] }),
          ),
          Keywords: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['juridique'] }),
          ),
          RootFolders: Schema.optionalKey(
            Schema.Literal('all').annotate({ jsonSchemaExamples: ['all'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['social'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Secrétariat juridique'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          Keywords: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['juridique'] }),
          ),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['social'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Balance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1352.63] })),
          Number: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] })),
          StatementDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] })),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
          ),
          Reference: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] }),
          ),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20181128'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals([
              'contract',
              'engagement-letter',
              'amendment',
              'purchase-order',
              'delivery-order',
              'quotation',
              'other',
            ]).annotate({ jsonSchemaExamples: ['quotation'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [132.63] }),
          ),
          DeclarationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
          Order: Schema.optionalKey(
            Schema.Literals([
              '1st advance',
              '2nd advance',
              '3rd advance',
              '4th advance',
              'regularization',
            ]).annotate({ jsonSchemaExamples: ['1st advance'] }),
          ),
          Rate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [10.63] }),
          ),
          TaxBase: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [123.36] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Account: Schema.optionalKey(
            Schema.Literals([
              'CAB',
              'IKM',
              'PRK',
              'TXI',
              'VOY',
              'PTT',
              'FHR',
              'DIV',
              'RES',
            ]).annotate({ jsonSchemaExamples: ['CAB'] }),
          ),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [20211231] }),
          ),
          BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
          ExpenseDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
          ),
          ExpenseReportId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PFOIAHF874984'] }),
          ),
          Provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G7'] })),
          Reason: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['taxi'] })),
          Status: Schema.optionalKey(
            Schema.Literals(['R', 'V', 'W']).annotate({ jsonSchemaExamples: ['R'] }),
          ),
          VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
          ExpenseDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
          ),
          InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
          ProcessingDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200203'] }),
          ),
          VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/invoices/:documentId',
    describeRoute({ description: 'modify a invoice', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
          DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190130] })),
          InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
          InvoiceDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
          ),
          Number: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] }),
          ),
          PaymentDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [20190131] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals([
              'commercial-invoice',
              'credit-note',
              'amending-invoice',
              'self-billing',
              'credit-self-billing',
              'down-payment-invoice',
              'informations-invoice',
            ]).annotate({ jsonSchemaExamples: ['commercial-invoice'] }),
          ),
          VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [132.63] }),
          ),
          DeclarationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
          Reference: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId',
    describeRoute({ description: 'modify a payroll', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          EmployeeContributions: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1352.63] }),
          ),
          EmployerContributions: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [132.63] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
          NetAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1005.63] }),
          ),
          TotalGrossAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1548.63] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    describeRoute({ description: 'delete a payslip', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    describeRoute({ description: 'modify a payslip', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          EmployeeContributions: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [2000.5] }),
          ),
          EmployerContributions: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [400.5] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
          FixedGrossAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1352.63] }),
          ),
          NetAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1005.63] }),
          ),
          TotalGrossAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1548.63] }),
          ),
          Vacation: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [20.5] }),
          ),
          VariableGrossAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [132.63] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ContractDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190202'] }),
          ),
          ContractDuration: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['6 mois'] }),
          ),
          ContractualChange: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['augmentation'] }),
          ),
          Position: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cadre'] })),
          WageDevelopments: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1548.63] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [132.63] }),
          ),
          DeclarationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          folderId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          CollectedVAT: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1548.63] }),
          ),
          CreditVAT: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [400.5] }),
          ),
          DeductibleVAT: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [20.5] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
          ExemptTurnover: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [132.63] }),
          ),
          Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['153126'] })),
          PayableVAT: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [2000.5] }),
          ),
          TaxableTurnover: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1352.63] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20181231'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          NetIncome: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [52634.36] })),
          NetPosition: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [14580.36] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180101'] })),
          Tax: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [45698.36] })),
          TaxableIncome: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [869523.36] }),
          ),
          Turnover: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1025.36] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
          ),
          Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Accounting'] })),
          Workbook: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Accounting'] }),
          ),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Invoice'] })),
          AccountedOn: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180201,null'] }),
          ),
          WithFolders: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['yes'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeliveryDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20191123082536,null'] }),
          ),
          AccountingDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20170215,null'] }),
          ),
          Number: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: ['12,17'] }),
          ),
          Workbook: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['cashwoucher'] }),
          ),
          YearMonth: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['201802'] })),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['invoice'] })),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['delivered'] })),
          TargetFolderName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Exercice*'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          ContractReference: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['201603'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Balance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1352.63] })),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            Number: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] }),
            ),
            StatementDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Balance: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1352.63] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Number: Schema.optionalKey(
              Schema.Number.annotate({ jsonSchemaExamples: ['10015848'] }),
            ),
            StatementDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Balance: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1352.63] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Number: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['10015848'] }),
          ),
          StatementDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ogm of the company'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180202'] })),
          DividendDistributions: Schema.optionalKey(
            Schema.Number.annotate({ jsonSchemaExamples: [1025.36] }),
          ),
          DividendDistributionsDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180203'] }),
          ),
          Event: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
              jsonSchemaExamples: ['EGM'],
            }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Folder one'] })),
          Keywords: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['juridique'] }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          Rights: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Folder one'] })),
          Keywords: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['juridique'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals([
              'contract',
              'engagement-letter',
              'amendment',
              'purchase-order',
              'delivery-order',
              'quotation',
              'other',
            ]).annotate({ jsonSchemaExamples: ['amendment'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] })),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
            ),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            Reference: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] }),
            ),
            StartDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20181128'] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals([
                'contract',
                'engagement-letter',
                'amendment',
                'purchase-order',
                'delivery-order',
                'quotation',
                'other',
              ]).annotate({ jsonSchemaExamples: ['quotation'] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] })),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            Designation: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
            ),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Reference: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] }),
            ),
            StartDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20181128'] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals([
                'contract',
                'engagement-letter',
                'amendment',
                'purchase-order',
                'delivery-order',
                'quotation',
                'other',
              ]).annotate({ jsonSchemaExamples: ['quotation'] }),
            ),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Amount: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1001.36'] })),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['contrat client'] }),
          ),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Reference: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['151465AFHIA'] }),
          ),
          StartDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20181128'] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals([
              'contract',
              'engagement-letter',
              'amendment',
              'purchase-order',
              'delivery-order',
              'quotation',
              'other',
            ]).annotate({ jsonSchemaExamples: ['quotation'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            DeclarationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            Order: Schema.optionalKey(
              Schema.Literals([
                '1st advance',
                '2nd advance',
                '3rd advance',
                '4th advance',
                'regularization',
              ]).annotate({ jsonSchemaExamples: ['1st advance'] }),
            ),
            Rate: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [10.63] }),
            ),
            TaxBase: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [123.36] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DeclarationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Order: Schema.optionalKey(
              Schema.Literals([
                '1st advance',
                '2nd advance',
                '3rd advance',
                '4th advance',
                'regularization',
              ]).annotate({ jsonSchemaExamples: ['1st advance'] }),
            ),
            Rate: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [10.63] }),
            ),
            TaxBase: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [123.36] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Amount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [132.63] }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          DeclarationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Order: Schema.optionalKey(
            Schema.Literals([
              '1st advance',
              '2nd advance',
              '3rd advance',
              '4th advance',
              'regularization',
            ]).annotate({ jsonSchemaExamples: ['1st advance'] }),
          ),
          Rate: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [10.63] }),
          ),
          TaxBase: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [123.36] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          CustomerNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          KeepOld: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          PortfolioId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['T1OJFOAZ7449420F'] }),
          ),
          SecondaryPortfolioId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['T1OJFOAZ7449420F'] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DeliveryDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20191123082536,null'] }),
          ),
          AccountingDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20170215,null'] }),
          ),
          Number: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: ['12,17'] }),
          ),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['invoice'] })),
          TargetFolderName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Exercice*'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture EDF'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
          ),
          Class: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Contract'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['P1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          ContractType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['01'] })),
          EmployeeNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587FAZCD420F'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Function: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['commercial'] }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          PostalMail: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          SSNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1542012365985215'] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
          ),
          Status: Schema.optionalKey(
            Schema.Literals(['R', 'W', 'V']).annotate({ jsonSchemaExamples: ['R'] }),
          ),
          NoExpenseReport: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['1'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Account: Schema.optionalKey(
              Schema.Literals([
                'CAB',
                'IKM',
                'PRK',
                'TXI',
                'VOY',
                'PTT',
                'FHR',
                'DIV',
                'RES',
              ]).annotate({ jsonSchemaExamples: ['CAB'] }),
            ),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [20211231] }),
            ),
            BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            ExpenseDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
            ),
            ExpenseReportId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PFOIAHF874984'] }),
            ),
            Provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G7'] })),
            Reason: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['taxi'] })),
            Status: Schema.optionalKey(
              Schema.Literals(['R', 'V', 'W']).annotate({ jsonSchemaExamples: ['R'] }),
            ),
            VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
          }),
          Schema.Struct({
            Account: Schema.optionalKey(
              Schema.Literals([
                'CAB',
                'IKM',
                'PRK',
                'TXI',
                'VOY',
                'PTT',
                'FHR',
                'DIV',
                'RES',
              ]).annotate({ jsonSchemaExamples: ['CAB'] }),
            ),
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            ArchivalDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [20211231] }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            ExpenseDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
            ),
            ExpenseReportId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PFOIAHF874984'] }),
            ),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G7'] })),
            Reason: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['taxi'] })),
            Status: Schema.optionalKey(
              Schema.Literals(['R', 'V', 'W']).annotate({ jsonSchemaExamples: ['R'] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Account: Schema.optionalKey(
            Schema.Literals([
              'CAB',
              'IKM',
              'PRK',
              'TXI',
              'VOY',
              'PTT',
              'FHR',
              'DIV',
              'RES',
            ]).annotate({ jsonSchemaExamples: ['CAB'] }),
          ),
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [20211231] }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          BeforeVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1000] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          ExpenseDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
          ),
          ExpenseReportId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PFOIAHF874984'] }),
          ),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G7'] })),
          Reason: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['taxi'] })),
          Status: Schema.optionalKey(
            Schema.Literals(['R', 'V', 'W']).annotate({ jsonSchemaExamples: ['R'] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
          VAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [19.5] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
          ),
          WithExtend: Schema.optionalKey(
            Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: ['true'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          ProcessingDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180526,null'] }),
          ),
          ExpenseDate: Schema.optionalKey(
            Schema.Unknown.annotate({ jsonSchemaExamples: ['20180526,null'] }),
          ),
          SortOrder: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          SortName: Schema.optionalKey(
            Schema.Literals(['ExpenseDate', 'InclVAT', 'Title']).annotate({
              jsonSchemaExamples: ['ExpenseDate'],
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            ExpenseDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
            ),
            InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
            ProcessingDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200203'] }),
            ),
            VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            ExpenseDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
            ),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
            ProcessingDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200203'] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          BeforeVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1000] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          ExpenseDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
          ),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          InclVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1200] }),
          ),
          ProcessingDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200203'] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
          VAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [19.5] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          expenseReportId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160321'] })),
          Status: Schema.optionalKey(
            Schema.Literals(['R', 'W', 'V']).annotate({ jsonSchemaExamples: ['R'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [20180202000000] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          CustomerNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          PolicyNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1358'] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Title: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['factrure'] })),
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [23585] })),
          InclVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['100.50,123.69'] }),
          ),
          BeforeVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['102.50,123.69'] }),
          ),
          DueDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20201231,20211231'] }),
          ),
          PaymentDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20201201,20211201'] }),
          ),
          InvoiceDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20201201'] }),
          ),
          FolderDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20180306,null'] }),
          ),
          AccountedOn: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20220101'] }),
          ),
          WithExtend: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['202102,null'] }),
          ),
          Extend: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                '[{"Name":"field1","Equals":"test"},{"Name":"field2","Start":"20180101"},{"Name":"field3","End":"20190101"}]',
              ],
            }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          SortOrder: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          SortName: Schema.optionalKey(
            Schema.Literals([
              'DueDate',
              'PaymentDate',
              'InvoiceDate',
              'InclVAT',
              'Contracting',
              'Title',
            ]).annotate({ jsonSchemaExamples: ['PaymentDate'] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190130] })),
            InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
            InvoiceDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
            ),
            Number: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] }),
            ),
            PaymentDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [20190131] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals([
                'commercial-invoice',
                'credit-note',
                'amending-invoice',
                'self-billing',
                'credit-self-billing',
                'down-payment-invoice',
                'informations-invoice',
              ]).annotate({ jsonSchemaExamples: ['commercial-invoice'] }),
            ),
            VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            BeforeVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190130] })),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            InclVAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1200] })),
            InvoiceDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
            ),
            Number: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] }),
            ),
            PaymentDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: [20190131] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            Type: Schema.optionalKey(
              Schema.Literals([
                'commercial-invoice',
                'credit-note',
                'amending-invoice',
                'self-billing',
                'credit-self-billing',
                'down-payment-invoice',
                'informations-invoice',
              ]).annotate({ jsonSchemaExamples: ['commercial-invoice'] }),
            ),
            VAT: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [19.5] })),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          BeforeVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1000] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [20190130] })),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          InclVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [1200] }),
          ),
          InvoiceDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20200202'] }),
          ),
          Number: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['036459879874'] }),
          ),
          PaymentDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [20190131] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
          Type: Schema.optionalKey(
            Schema.Literals([
              'commercial-invoice',
              'credit-note',
              'amending-invoice',
              'self-billing',
              'credit-self-billing',
              'down-payment-invoice',
              'informations-invoice',
            ]).annotate({ jsonSchemaExamples: ['commercial-invoice'] }),
          ),
          VAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [19.5] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1000] }),
          ),
          Category: Schema.optionalKey(
            Schema.Literals([
              'debt spreading',
              'bank loan',
              'current account',
              'overdraft agreement',
              'leasing',
              'obligation',
            ]).annotate({ jsonSchemaExamples: ['debt spreading'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['emprunt entreprise'] }),
          ),
          DueAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1000.6] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          MonthsNumber: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12] })),
          Rate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [2.5] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          TotalCost: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [10200] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Text: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['*welcom*'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          MessageDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190202'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          MessageDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Notify: Schema.optionalKey(
            Schema.Struct({
              How: Schema.optionalKey(
                Schema.Literals(['std', 'mail', 'sms']).annotate({ jsonSchemaExamples: ['sms'] }),
              ),
              MemberIds: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ jsonSchemaExamples: [['PJOFJAFJAOJ', 'PJFJAPJF']] }),
                ),
              ),
            }),
          ),
          Text: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<p> hello world </p>'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          messageId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/messages/:messageId',
    describeRoute({ description: 'Modify a Message', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          messageId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          MessageDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Notify: Schema.optionalKey(
            Schema.Struct({
              How: Schema.optionalKey(
                Schema.Literals(['std', 'mail', 'sms']).annotate({ jsonSchemaExamples: ['sms'] }),
              ),
              MemberIds: Schema.optionalKey(
                Schema.Array(
                  Schema.String.annotate({ jsonSchemaExamples: [['PJOFJAFJAOJ', 'PJFJAPJF']] }),
                ),
              ),
            }),
          ),
          Text: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<p> hello world </p>'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            DeclarationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            Reference: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DeclarationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Reference: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Amount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [132.63] }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          DeclarationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Reference: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['décla CFE'] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['mon compte google'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['compte google'] }),
          ),
          Ident: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test'] })),
          Link: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['www.google.fr'] }),
          ),
          Password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['azerty'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          passwordId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          passwordId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          passwordId: Schema.String.annotate({ jsonSchemaExamples: ['TJOFJAFA8Y'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['mon compte google'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['compte google'] }),
          ),
          Ident: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['test'] })),
          Link: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['www.google.fr'] }),
          ),
          Password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['azerty'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Begin: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          End: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            EmployeeContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1352.63] }),
            ),
            EmployerContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
            NetAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1005.63] }),
            ),
            TotalGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            EmployeeContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1352.63] }),
            ),
            EmployerContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            NetAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1005.63] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            TotalGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          EmployeeContributions: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1352.63] }),
          ),
          EmployerContributions: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [132.63] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          NetAmount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1005.63] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
          TotalGrossAmount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1548.63] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          payrollId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          payrollId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            EmployeeContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [2000.5] }),
            ),
            EmployerContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [400.5] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
            FixedGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1352.63] }),
            ),
            NetAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1005.63] }),
            ),
            TotalGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
            Vacation: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [20.5] }),
            ),
            VariableGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            EmployeeContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [2000.5] }),
            ),
            EmployerContributions: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [400.5] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            FixedGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1352.63] }),
            ),
            NetAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1005.63] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            TotalGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
            Vacation: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [20.5] }),
            ),
            VariableGrossAmount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          EmployeeContributions: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [2000.5] }),
          ),
          EmployerContributions: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [400.5] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          FixedGrossAmount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1352.63] }),
          ),
          NetAmount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1005.63] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
          TotalGrossAmount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1548.63] }),
          ),
          Vacation: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [20.5] }),
          ),
          VariableGrossAmount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [132.63] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          portfolioId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Brand: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Renault'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Peugeot Lyon'] }),
          ),
          CompanyTax: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          DateIn: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
          DateOut: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201802'] })),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['peugeot siège'] }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['paris', 'clio']] }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Model: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Clio'] })),
          RegistrationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20181231'] }),
          ),
          RegistrationNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['AA001AA'] }),
          ),
          Type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['car'] })),
          Value: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1500.23] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          ProviderNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['P1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          requireddocumentid: Schema.String.annotate({ jsonSchemaExamples: ['T156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          File: Schema.optionalKey(
            Schema.Struct({
              Content64Encoded: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
              ),
              Name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          requireddocumentid: Schema.String.annotate({ jsonSchemaExamples: ['T156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Status: Schema.optionalKey(
            Schema.Literals(['waiting', 'ended', 'validated']).annotate({
              jsonSchemaExamples: ['waiting'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          requireddocumentid: Schema.String.annotate({ jsonSchemaExamples: ['T156HUFHA476'] }),
          documentId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            ContractDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20190202'] }),
            ),
            ContractDuration: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['6 mois'] }),
            ),
            ContractualChange: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['augmentation'] }),
            ),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            Position: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cadre'] })),
            WageDevelopments: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            ContractDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20190202'] }),
            ),
            ContractDuration: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['6 mois'] }),
            ),
            ContractualChange: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['augmentation'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Position: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cadre'] })),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
            WageDevelopments: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          ContractDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190202'] }),
          ),
          ContractDuration: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['6 mois'] }),
          ),
          ContractualChange: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['augmentation'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Position: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['cadre'] })),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
          WageDevelopments: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1548.63] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            DeclarationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Amount: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DeclarationDate: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
            ),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Amount: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [132.63] }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          DeclarationDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160801'] }),
          ),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Periodicity: Schema.optionalKey(
            Schema.Literals(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']).annotate({
              jsonSchemaExamples: ['monthly'],
            }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          Type: Schema.optionalKey(
            Schema.Literals(['mandatory', 'optional', 'null']).annotate({
              jsonSchemaExamples: ['mandatory'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [23585] })),
          InclVat: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['100.50,101.50'] }),
          ),
          BeforeVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: ['102.50,101.50'] }),
          ),
          DueDate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20201231'] })),
          PaymentDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20201201,null'] }),
          ),
          InvoiceDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20201201,null'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          ArchivalDate: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160203'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['taxes foncières'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321, null'] }),
          ),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
            CollectedVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
            CreditVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [400.5] }),
            ),
            DeductibleVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [20.5] }),
            ),
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
            ExemptTurnover: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['153126'] })),
            PayableVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [2000.5] }),
            ),
            TaxableTurnover: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1352.63] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            CollectedVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1548.63] }),
            ),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            CreditVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [400.5] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            DeductibleVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [20.5] }),
            ),
            End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
            ExemptTurnover: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [132.63] }),
            ),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['153126'] })),
            PayableVAT: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [2000.5] }),
            ),
            TaxableTurnover: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({ jsonSchemaExamples: [1352.63] }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Begin: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160801'] })),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          CollectedVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1548.63] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          CreditVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [400.5] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          DeductibleVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [20.5] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20160831'] })),
          ExemptTurnover: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [132.63] }),
          ),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['153126'] })),
          PayableVAT: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [2000.5] }),
          ),
          TaxableTurnover: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1352.63] }),
          ),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          documentClass: Schema.String.annotate({ jsonSchemaExamples: ['birthCertificate'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['P123'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFKJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          documentClass: Schema.String.annotate({ jsonSchemaExamples: ['birthCertificate'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            DocumentId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['PBUFBAUBF1531'] }),
            ),
          }),
          Schema.Struct({
            Accounting: Schema.optionalKey(
              Schema.Struct({
                AccountedOn: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
                ),
                Workbook: Schema.optionalKey(
                  Schema.Literals([
                    'customer',
                    'provider',
                    'bank',
                    'cashWoucher',
                    'fiscal',
                    'insurance',
                    'social',
                    'other',
                    'permanent',
                  ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
                ),
                YearMonth: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: [201902] }),
                ),
              }),
            ),
            Author: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
            ),
            Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
            Comment: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
            ),
            Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
            File: Schema.optionalKey(
              Schema.Struct({
                Content64Encoded: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['gjgjJ9FJA829H9HA18B'] }),
                ),
                Name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MonDocument.pdf'] }),
                ),
              }),
            ),
            Title: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
            ),
          }),
        ]),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Accounting: Schema.optionalKey(
            Schema.Struct({
              AccountedOn: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['20181202'] }),
              ),
              Workbook: Schema.optionalKey(
                Schema.Literals([
                  'customer',
                  'provider',
                  'bank',
                  'cashWoucher',
                  'fiscal',
                  'insurance',
                  'social',
                  'other',
                  'permanent',
                ]).annotate({ jsonSchemaExamples: ['fiscal'] }),
              ),
              YearMonth: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: [201902] }),
              ),
            }),
          ),
          Author: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Antoine Dupond'] }),
          ),
          Code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['COD'] })),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my document'] }),
          ),
          Date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20161203'] })),
          File: Schema.optionalKey(Schema.instanceOf(File)),
          Title: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Facture décembre'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          id: Schema.String.annotate({ jsonSchemaExamples: ['PJOFJAFA8Y'] }),
          documentClass: Schema.String.annotate({ jsonSchemaExamples: ['birthCertificate'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T1987HGFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          ContractReference: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T1987HGFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          CustomerNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          PortfolioId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['T1OJFOAZ7449420F'] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T1987HGFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          CustomerNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          PolicyNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1358'] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T1987HGFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Amount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1000] }),
          ),
          Category: Schema.optionalKey(
            Schema.Literals([
              'debt spreading',
              'bank loan',
              'current account',
              'overdraft agreement',
              'leasing',
              'obligation',
            ]).annotate({ jsonSchemaExamples: ['debt spreading'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['emprunt entreprise'] }),
          ),
          DueAmount: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [1000.6] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          MonthsNumber: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [12] })),
          Rate: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [2.5] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          TotalCost: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ jsonSchemaExamples: [10200] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          ProviderNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587449420F'] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P1987HGFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          Designation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['client pièces détachées'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          Periodicity: Schema.optionalKey(
            Schema.Literals(['monthly', 'quarterly', 'half-yearly', 'annual', 'null']).annotate({
              jsonSchemaExamples: ['monthly'],
            }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
          Type: Schema.optionalKey(
            Schema.Literals(['mandatory', 'optional', 'null']).annotate({
              jsonSchemaExamples: ['mandatory'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T12FJOAHJ34'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CallForDocumentSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ModifyCollectSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15HBGUFA76'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198JFUAFA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          About: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
          ),
          Comment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pieces company'] }),
          ),
          ContractType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['01'] })),
          EmployeeNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['13587FAZCD420F'] }),
          ),
          End: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20190101'] })),
          Function: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['commercial'] }),
          ),
          Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
          Keywords: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              jsonSchemaExamples: [['paris', 'comptabilité']],
            }),
          ),
          Level: Schema.optionalKey(
            Schema.Literals(['confidential', 'regular', 'public']).annotate({
              jsonSchemaExamples: ['confidential'],
            }),
          ),
          PostalMail: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          SSNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1542012365985215'] }),
          ),
          Start: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['20180630'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P15HBGUFA76'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646IFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GuestInSpaceSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ModifyInvitationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/invitation',
    describeRoute({
      description: 'Returns invitation of a person',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(InvitationSchema)) } },
          description: 'Automatically created',
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
          EmployeeAccess: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          Folders: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['PK8481482'] }),
                ),
                Right: Schema.optionalKey(
                  Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
                ),
              }),
            ),
          ),
          GroupIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: [['PJFIA84', 'PHAJHFJHA']] }),
            ),
          ),
          IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          Player: Schema.optionalKey(
            Schema.Literals(['guest', 'owner', 'manager', 'assistant', 'collaborator']).annotate({
              jsonSchemaExamples: ['guest'],
            }),
          ),
          PlayerEnd: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190601'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClientManagement: Schema.optionalKey(Schema.Literals(['no', 'manager', 'adn'])),
          EmployeeAccess: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          Folders: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['PK8481482'] }),
                ),
                Right: Schema.optionalKey(
                  Schema.Literals(['read', 'write']).annotate({ jsonSchemaExamples: ['read'] }),
                ),
              }),
            ),
          ),
          GroupIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: [['PJFIA84', 'PHAJHFJHA']] }),
            ),
          ),
          IsAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          Player: Schema.optionalKey(
            Schema.Literals(['guest', 'owner', 'manager', 'assistant', 'collaborator']).annotate({
              jsonSchemaExamples: ['guest'],
            }),
          ),
          PlayerEnd: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20190601'] }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    Id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['T1234'] }),
                    ),
                  }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['P198NFNIAJFAA46'] }),
          invitationId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Contact: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Dupond'] })),
          Message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ["<p> Bienvenue dans l'espace de l'envtreprise SOCIETE </p>"],
            }),
          ),
          Signature: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['cordialement'] }),
          ),
          Subject: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['invitation sur le coffre'] }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T15646476'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:memberId/folders/:id',
    describeRoute({ description: 'Modify an access', responses: { '204': { description: 'OK' } } }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['T18784'] }),
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
          memberId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            Right: Schema.optionalKey(
              Schema.Literals(['write', 'read', 'none']).annotate({
                jsonSchemaExamples: ['write'],
              }),
            ),
          }).fields,
          ...Schema.Struct({
            About: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<b> Mon premier dossier </b>'] }),
            ),
            Home: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['yes'] })),
            Keywords: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                jsonSchemaExamples: [['paris', 'comptabilité']],
              }),
            ),
            Level: Schema.optionalKey(
              Schema.Literals(['confidential', 'regular', 'public']).annotate({
                jsonSchemaExamples: ['confidential'],
              }),
            ),
          }).fields,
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ WithContractingPartner: Schema.optionalKey(Schema.String) }),
      ),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ WithContractingPartner: Schema.optionalKey(Schema.String) }),
      ),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['durand'] })),
          Range: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10-19'] })),
          QueryContext: Schema.optionalKey(
            Schema.Struct({
              Class: Schema.optionalKey(
                Schema.Literals(['Folder', 'Document', 'Message']).annotate({
                  jsonSchemaExamples: ['Folder'],
                }),
              ),
              Filters: Schema.optionalKey(
                Schema.Struct({
                  DocumentClass: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['payslip'] }),
                  ),
                  ExcludedFolders: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String)),
                    ),
                  ),
                  IncludedFolders: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(
                          Schema.String.annotate({ jsonSchemaExamples: [['POJFA9492']] }),
                        ),
                      ),
                    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ WithContractingPartner: Schema.optionalKey(Schema.String) }),
      ),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ WithContractingPartner: Schema.optionalKey(Schema.String) }),
      ),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.annotate({ jsonSchemaExamples: ['P156HUFHA476'] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Date: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['20160321,null'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
