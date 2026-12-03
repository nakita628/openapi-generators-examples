import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CallForDocumentSchema,
  GuestInSpaceSchema,
  InvitationPersonSchema,
  LegalSchema,
  ModifyCollectSchema,
  ModifyInvitationSchema,
} from '../components'

export const spacesHandler = new Hono()
  .get(
    '/spaces',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P198746'] }) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P198746'] }) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['T198746'] }) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P187867864'] }),
        companyId: z.string().meta({ examples: ['P1863763784'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P198746'] }) })),
    sValidator(
      'json',
      z.object({
        DocumentId: z.array(z.string().meta({ examples: ['POFA872498'] })).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/folders/:folderId/persons/:memberId',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        memberId: z.string().meta({ examples: ['P18784'] }),
        folderId: z.string().meta({ examples: ['T18784'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        folderId: z.string().meta({ examples: ['T198NFNIAJFAA46'] }),
        personId: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        id: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator('json', InvitationPersonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['T198746'] }) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P187867864'] }),
        groupId: z.string().meta({ examples: ['P1863763784'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P187867864'] }),
        groupId: z.string().meta({ examples: ['P1863763784'] }),
        folderId: z.string().meta({ examples: ['P1863763784'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/legal',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
    sValidator('json', LegalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/logo',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P198746'] }) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        memberId: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646476'] }),
        personId: z.string().meta({ examples: ['T18784'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198746'] }),
        personId: z.string().meta({ examples: ['T18784'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        memberId: z.string().meta({ examples: ['P18784'] }),
        portfolioId: z.string().meta({ examples: ['T18784'] }),
      }),
    ),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P198746'] }) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/settings/nf203/logs',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P198746'] }) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/status',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P18784'] }) })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/tax-contracts',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P198746'] }) })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['P15646476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/triggers/:name',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    sValidator(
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
    sValidator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    sValidator(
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
    sValidator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        documentId: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/folders',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        documentId: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        documentId: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    sValidator(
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
    sValidator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    sValidator(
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
    sValidator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    sValidator(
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
    sValidator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    sValidator(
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
    sValidator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/extend',
    sValidator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders',
    sValidator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    sValidator(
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
    sValidator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        folderId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
        documentId: z.string().meta({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        expenseReportId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        id: z.string().meta({ examples: ['P18784'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        messageId: z.string().meta({ examples: ['TJOFJAFA8Y'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        passwordId: z.string().meta({ examples: ['TJOFJAFA8Y'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        payrollId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        requireddocumentid: z.string().meta({ examples: ['T156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        requireddocumentid: z.string().meta({ examples: ['T156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T15646IFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        documentClass: z.string().meta({ examples: ['birthCertificate'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T1987HGFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T1987HGFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T1987HGFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T1987HGFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P1987HGFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/loans/all',
    sValidator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/call-for-document',
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator('json', CallForDocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/call-for-document',
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator('json', ModifyCollectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/employees',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198JFUAFA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator('json', GuestInSpaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator('json', ModifyInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/invitation',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['P198NFNIAJFAA46'] }),
        invitationId: z.string().meta({ examples: ['P156HUFHA476'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.string().meta({ examples: ['T18784'] }),
        spaceId: z.string().meta({ examples: ['P156HUFHA476'] }),
        memberId: z.string().meta({ examples: ['P156HUFHA476'] }),
      }),
    ),
    sValidator(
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
    sValidator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    sValidator('query', z.object({ WithContractingPartner: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/providers/all',
    sValidator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    sValidator('query', z.object({ WithContractingPartner: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/search',
    sValidator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    sValidator(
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
    sValidator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    sValidator('query', z.object({ WithContractingPartner: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/social-regimes/all',
    sValidator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    sValidator('query', z.object({ WithContractingPartner: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/spaces-invoicings',
    sValidator('param', z.object({ spaceId: z.string().meta({ examples: ['P156HUFHA476'] }) })),
    sValidator(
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
