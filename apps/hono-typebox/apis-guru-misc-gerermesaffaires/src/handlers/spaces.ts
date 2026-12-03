import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        Name: Type.Optional(Type.String({ examples: ['Mon Entreprise'] })),
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('private'),
              Type.Literal('enterprise'),
              Type.Literal('company'),
              Type.Literal('association'),
            ],
            { examples: ['private'] },
          ),
        ),
        RegistrationNumber: Type.Optional(Type.String({ examples: ['12345'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces',
    tbValidator(
      'json',
      Type.Object({
        LegalStatut: Type.Optional(Type.String({ examples: ['SA'] })),
        Logo: Type.Optional(
          Type.Object({
            Content64Encoded: Type.Optional(Type.String({ examples: ['NIFHAZFA07GA='] })),
            Name: Type.Optional(Type.String({ examples: ['toto.png'] })),
          }),
        ),
        Name: Type.Optional(Type.String({ examples: ['Mon Entreprise'] })),
        RegistrationNumber: Type.Optional(Type.String({ examples: [5146486846] })),
        TemplateSpaceId: Type.Optional(Type.String({ examples: ['PKOJOFOFKAOKF'] })),
        Type: Type.Optional(
          Type.Union(
            [Type.Literal('enterprise'), Type.Literal('company'), Type.Literal('association')],
            { examples: ['company'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/all',
    tbValidator(
      'query',
      Type.Object({
        Name: Type.Optional(Type.String({ examples: ['Mon Entreprise'] })),
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('private'),
              Type.Literal('enterprise'),
              Type.Literal('company'),
              Type.Literal('association'),
            ],
            { examples: ['private'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P18784'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P18784'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P18784'] }) })),
    tbValidator(
      'json',
      Type.Object({
        Logo: Type.Optional(
          Type.Object({
            Content64Encoded: Type.Optional(Type.String({ examples: ['NIFHAZFA07GA='] })),
            Name: Type.Optional(Type.String({ examples: ['toto.png'] })),
          }),
        ),
        Name: Type.Optional(Type.String({ examples: ['Mon Entreprise'] })),
        TemplateSpaceId: Type.Optional(Type.String({ examples: ['PHAOH8486'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/accounting-year',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    tbValidator(
      'query',
      Type.Object({
        End: Type.Optional(Type.String({ examples: ['201603'] })),
        EffectiveDate: Type.Optional(Type.String({ examples: ['20160301'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/accounting-year',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P198746'] }) })),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Comment: Type.Optional(Type.String({ examples: ['ogm of the company'] })),
        End: Type.Optional(Type.String({ examples: ['20181231'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        NetIncome: Type.Optional(Type.Number({ examples: [52634.36] })),
        NetPosition: Type.Optional(Type.Number({ examples: [14580.36] })),
        Start: Type.Optional(Type.String({ examples: ['20180101'] })),
        Tax: Type.Optional(Type.Number({ examples: [45698.36] })),
        TaxableIncome: Type.Optional(Type.Number({ examples: [869523.36] })),
        Turnover: Type.Optional(Type.Number({ examples: [1025.36] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/collective-decision',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    tbValidator(
      'query',
      Type.Object({
        Date: Type.Optional(Type.String({ examples: ['20160302,null'] })),
        Event: Type.Optional(Type.String({ examples: ['OGM'] })),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        HasCompanyRegistrationCertificate: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: ['true'] }),
        ),
        HasStatus: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: ['true'] }),
        ),
        HasSireneRegister: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: ['true'] }),
        ),
        HasMinutes: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: ['true'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/collective-decision',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P198746'] }) })),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Comment: Type.Optional(Type.String({ examples: ['ogm of the company'] })),
        Date: Type.Optional(Type.String({ examples: ['20180202'] })),
        DividendDistributions: Type.Optional(Type.Number({ examples: [1025.36] })),
        DividendDistributionsDate: Type.Optional(Type.String({ examples: ['20180203'] })),
        Event: Type.Optional(
          Type.Union(
            [
              Type.Literal('EGM'),
              Type.Literal('CGM'),
              Type.Literal('OGM'),
              Type.Literal('ConstituentAssembly'),
              Type.Literal('SolePartner'),
              Type.Literal('OtherEvent'),
              Type.Literal('Other'),
              Type.Literal('Office'),
              Type.Literal('ExecutiveCommittee'),
              Type.Literal('Consulting'),
              Type.Literal('Board'),
              Type.Literal('PartnersMeeting'),
            ],
            {
              description:
                "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
              examples: ['EGM'],
            },
          ),
        ),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    tbValidator(
      'query',
      Type.Object({
        Name: Type.Optional(Type.String({ examples: ['Source de France'] })),
        LegalName: Type.Optional(Type.String({ examples: ['Source de France SAS'] })),
        RegistrationNumber: Type.Optional(Type.String({ examples: ['12356213854'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/company-entities',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['T198746'] }) })),
    tbValidator(
      'json',
      Type.Object({
        ApeCode: Type.Optional(Type.String({ examples: ['420F'] })),
        ArchivalDate: Type.Optional(Type.String({ examples: ['20160203'] })),
        Comment: Type.Optional(Type.String({ examples: ['my brother'] })),
        LegalName: Type.Optional(Type.String({ examples: ['Mon entreprise Dupond'] })),
        LegalStatut: Type.Optional(Type.String({ examples: ['SAS'] })),
        Name: Type.Optional(Type.String({ examples: ['Dupond'] })),
        RegistrationNumber: Type.Optional(Type.String({ examples: ['236542158'] })),
        Type: Type.Optional(Type.String({ examples: ['EPT'] })),
        VatNumber: Type.Optional(Type.String({ examples: ['46546847864'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/all',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    tbValidator(
      'query',
      Type.Object({
        Name: Type.Optional(Type.String({ examples: ['Source de France'] })),
        RegistrationNumber: Type.Optional(Type.String({ examples: ['12356213854'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/:companyId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P15646476'] }),
        companyId: Type.String({ examples: ['P15646476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/company-entities/:companyId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P187867864'] }),
        companyId: Type.String({ examples: ['P1863763784'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ApeCode: Type.Optional(Type.String({ examples: ['420F'] })),
        ArchivalDate: Type.Optional(Type.String({ examples: ['20160203'] })),
        Comment: Type.Optional(Type.String({ examples: ['my brother'] })),
        LegalName: Type.Optional(Type.String({ examples: ['Mon entreprise Dupond'] })),
        LegalStatut: Type.Optional(Type.String({ examples: ['SAS'] })),
        Name: Type.Optional(Type.String({ examples: ['Dupond'] })),
        RegistrationNumber: Type.Optional(Type.String({ examples: ['236542158'] })),
        Type: Type.Optional(Type.String({ examples: ['EPT'] })),
        VatNumber: Type.Optional(Type.String({ examples: ['46546847864'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/company-entities/:personId/details',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P15646476'] }),
        personId: Type.String({ examples: ['T18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/company-entities/:personId/details',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        personId: Type.String({ examples: ['P18784'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Address: Type.Optional(
          Type.Object({
            City: Type.Optional(Type.String({ examples: ['Paris'] })),
            Complement: Type.Optional(Type.String({ examples: ['batiment A'] })),
            Country: Type.Optional(Type.String({ examples: ['France'] })),
            Street: Type.Optional(Type.String({ examples: ['2, rue du chateau'] })),
            ZipCode: Type.Optional(Type.String({ examples: ['75001'] })),
          }),
        ),
        Designation: Type.Optional(Type.String({ examples: ['Office'] })),
        Email: Type.Optional(Type.Array(Type.String({ examples: [['bertrand@monmail.com']] }))),
        Phone: Type.Optional(Type.Array(Type.String({ examples: [['+33606060606']] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/company-entities/:personId/details/:designation',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        personId: Type.String({ examples: ['P18784'] }),
        designation: Type.String({ examples: ['P18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/documents/download',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P198746'] }) })),
    tbValidator(
      'json',
      Type.Object({
        DocumentId: Type.Optional(Type.Array(Type.String({ examples: ['POFA872498'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/folders/:folderId/persons/:memberId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        memberId: Type.String({ examples: ['P18784'] }),
        folderId: Type.String({ examples: ['T18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        memberId: Type.String({ examples: ['P18784'] }),
        folderId: Type.String({ examples: ['T18784'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Groups: Type.Optional(
          Type.Union(
            [
              Type.Literal('tax'),
              Type.Literal('wealth management'),
              Type.Literal('social'),
              Type.Literal('social manager'),
              Type.Literal('purchases'),
              Type.Literal('sales'),
              Type.Literal('legal'),
              Type.Literal('accounting'),
            ],
            { examples: [['social', 'legal']] },
          ),
        ),
        IsAdmin: Type.Optional(Type.Boolean({ examples: [false] })),
        Role: Type.Optional(
          Type.Union(
            [Type.Literal('collaborator'), Type.Literal('assistant'), Type.Literal('empty')],
            { examples: ['collaborator'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId/activeaccess',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        memberId: Type.String({ examples: ['P18784'] }),
        folderId: Type.String({ examples: ['T18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/folders/:folderId/persons/:memberId/unactiveaccess',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        memberId: Type.String({ examples: ['P18784'] }),
        folderId: Type.String({ examples: ['T18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/folders/:folderId/persons/:personId/guest-in-space',
    tbValidator(
      'param',
      Type.Object({
        folderId: Type.String({ examples: ['T198NFNIAJFAA46'] }),
        personId: Type.String({ examples: ['P198NFNIAJFAA46'] }),
        id: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator('json', InvitationPersonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    tbValidator('query', Type.Object({ Name: Type.Optional(Type.String({ examples: ['RH'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/groups',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['T198746'] }) })),
    tbValidator(
      'json',
      Type.Object({
        EndDate: Type.Optional(Type.String({ examples: ['20160203'] })),
        Name: Type.Optional(Type.String({ examples: ['RH'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups/all',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    tbValidator('query', Type.Object({ Name: Type.Optional(Type.String({ examples: ['RH'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/groups/:groupId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P15646476'] }),
        groupId: Type.String({ examples: ['P15646476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P187867864'] }),
        groupId: Type.String({ examples: ['P1863763784'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        EndDate: Type.Optional(Type.String({ examples: ['20160203'] })),
        Name: Type.Optional(Type.String({ examples: ['RH'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/groups/:groupId/folders/:folderId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P187867864'] }),
        groupId: Type.String({ examples: ['P1863763784'] }),
        folderId: Type.String({ examples: ['P1863763784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId/folders/:folderId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P187867864'] }),
        groupId: Type.String({ examples: ['P1863763784'] }),
        folderId: Type.String({ examples: ['P1863763784'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Right: Type.Optional(
          Type.Union([Type.Literal('read'), Type.Literal('write')], { examples: ['read'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/groups/:groupId/persons/:memberId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P187867864'] }),
        groupId: Type.String({ examples: ['P1863763784'] }),
        memberId: Type.String({ examples: ['P1863763784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/groups/:groupId/persons/:memberId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P187867864'] }),
        groupId: Type.String({ examples: ['P1863763784'] }),
        memberId: Type.String({ examples: ['P1863763784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/legal',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P18784'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/legal',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P18784'] }) })),
    tbValidator('json', LegalSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/logo',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P18784'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    tbValidator(
      'query',
      Type.Object({
        Function: Type.Optional(Type.String({ examples: ['employee'] })),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        Name: Type.Optional(Type.String({ examples: ['Germain'] })),
        Validated: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: ['true'] }),
        ),
        Email: Type.Optional(Type.String({ examples: ['maxgermain@maxgermain.com'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P198746'] }) })),
    tbValidator(
      'json',
      Type.Object({
        Address: Type.Optional(
          Type.Object({
            City: Type.Optional(Type.String({ examples: ['Paris'] })),
            Complement: Type.Optional(Type.String({ examples: ['batiment A'] })),
            Country: Type.Optional(Type.String({ examples: ['France'] })),
            Street: Type.Optional(Type.String({ examples: ['2, rue du chateau'] })),
            ZipCode: Type.Optional(Type.String({ examples: ['75001'] })),
          }),
        ),
        ArchivalDate: Type.Optional(Type.String({ examples: ['20160203'] })),
        Birth: Type.Optional(
          Type.Object({
            Date: Type.Optional(Type.Integer({ examples: [19671231] })),
            Place: Type.Optional(Type.String({ examples: ['Lille'] })),
          }),
        ),
        Comment: Type.Optional(Type.String({ examples: ['my brother'] })),
        Email: Type.Optional(Type.String({ examples: ['bertrand@monmail.com'] })),
        FirstName: Type.Optional(Type.String({ examples: ['Bertrand'] })),
        Mobile: Type.Optional(Type.String({ examples: ['+33606060606'] })),
        Name: Type.Optional(Type.String({ examples: ['Dupond'] })),
        Sex: Type.Optional(
          Type.Union([Type.Literal('male'), Type.Literal('female')], { examples: ['male'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/all',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    tbValidator(
      'query',
      Type.Object({
        Name: Type.Optional(Type.String({ examples: ['Germain'] })),
        Function: Type.Optional(Type.String({ examples: ['employee'] })),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        Validated: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: ['true'] }),
        ),
        Email: Type.Optional(Type.String({ examples: ['maxgermain@maxgermain.com'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/persons/:memberId/player',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        memberId: Type.String({ examples: ['P18784'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ClientManagement: Type.Optional(
          Type.Union([Type.Literal('no'), Type.Literal('manager'), Type.Literal('adn')]),
        ),
        IsAdmin: Type.Optional(Type.Boolean({ examples: [true] })),
        Player: Type.Union(
          [
            Type.Literal('guest'),
            Type.Literal('owner'),
            Type.Literal('manager'),
            Type.Literal('assistant'),
            Type.Literal('collaborator'),
          ],
          { examples: ['guest'] },
        ),
        PlayerEnd: Type.Optional(Type.String({ examples: ['20210203'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P15646476'] }),
        personId: Type.String({ examples: ['T18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/persons/:personId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        personId: Type.String({ examples: ['P18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/persons/:personId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        personId: Type.String({ examples: ['P18784'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Address: Type.Optional(
          Type.Object({
            City: Type.Optional(Type.String({ examples: ['Paris'] })),
            Complement: Type.Optional(Type.String({ examples: ['batiment A'] })),
            Country: Type.Optional(Type.String({ examples: ['France'] })),
            Street: Type.Optional(Type.String({ examples: ['2, rue du chateau'] })),
            ZipCode: Type.Optional(Type.String({ examples: ['75001'] })),
          }),
        ),
        ArchivalDate: Type.Optional(Type.String({ examples: ['20160203'] })),
        Birth: Type.Optional(
          Type.Object({
            Date: Type.Optional(Type.Integer({ examples: [19671231] })),
            Place: Type.Optional(Type.String({ examples: ['Lille'] })),
          }),
        ),
        Comment: Type.Optional(Type.String({ examples: ['my brother'] })),
        Email: Type.Optional(Type.String({ examples: ['bertrand@monmail.com'] })),
        FirstName: Type.Optional(Type.String({ examples: ['Bertrand'] })),
        Mobile: Type.Optional(Type.String({ examples: ['+33606060606'] })),
        Name: Type.Optional(Type.String({ examples: ['Dupond'] })),
        Sex: Type.Optional(
          Type.Union([Type.Literal('male'), Type.Literal('female')], { examples: ['male'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/details',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P15646476'] }),
        personId: Type.String({ examples: ['T18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons/:personId/details',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        personId: Type.String({ examples: ['P18784'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Address: Type.Optional(
          Type.Object({
            City: Type.Optional(Type.String({ examples: ['Paris'] })),
            Complement: Type.Optional(Type.String({ examples: ['batiment A'] })),
            Country: Type.Optional(Type.String({ examples: ['France'] })),
            Street: Type.Optional(Type.String({ examples: ['2, rue du chateau'] })),
            ZipCode: Type.Optional(Type.String({ examples: ['75001'] })),
          }),
        ),
        Designation: Type.Optional(Type.String({ examples: ['Office'] })),
        Email: Type.Optional(Type.Array(Type.String({ examples: [['bertrand@monmail.com']] }))),
        Phone: Type.Optional(Type.Array(Type.String({ examples: [['+33606060606']] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/persons/:personId/details/:designation',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        personId: Type.String({ examples: ['P18784'] }),
        designation: Type.String({ examples: ['P18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/folders',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P15646476'] }),
        personId: Type.String({ examples: ['T18784'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ Range: Type.Optional(Type.String({ examples: ['10-19'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/groups',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P15646476'] }),
        personId: Type.String({ examples: ['T18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/persons/:personId/portfolios',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P15646476'] }),
        personId: Type.String({ examples: ['T18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/persons/:personId/portfolios',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P198746'] }),
        personId: Type.String({ examples: ['T18784'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        ArchivalDate: Type.Optional(Type.String({ examples: ['20160203'] })),
        Designation: Type.Optional(Type.String({ examples: ['My Portfolio'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        Name: Type.Optional(Type.String({ examples: ['Dupond'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:id/portfolios/:portfolioId/persons/:memberId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        memberId: Type.String({ examples: ['P18784'] }),
        portfolioId: Type.String({ examples: ['T18784'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Apply: Type.Optional(Type.Boolean({ examples: [true] })),
        Groups: Type.Optional(
          Type.Union(
            [
              Type.Literal('tax'),
              Type.Literal('wealth management'),
              Type.Literal('social'),
              Type.Literal('social manager'),
              Type.Literal('purchases'),
              Type.Literal('sales'),
              Type.Literal('legal'),
              Type.Literal('accounting'),
            ],
            { examples: [['social', 'legal']] },
          ),
        ),
        IsAdmin: Type.Optional(Type.Boolean({ examples: [false] })),
        Role: Type.Optional(
          Type.Union(
            [Type.Literal('collaborator'), Type.Literal('assistant'), Type.Literal('empty')],
            { examples: ['collaborator'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/professional-vehicles',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    tbValidator(
      'query',
      Type.Object({ Designation: Type.Optional(Type.String({ examples: ['peugeot'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/professional-vehicles',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P198746'] }) })),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Brand: Type.Optional(Type.String({ examples: ['Renault'] })),
        Comment: Type.Optional(Type.String({ examples: ['Peugeot Lyon'] })),
        CompanyTax: Type.Optional(Type.Boolean({ examples: [true] })),
        DateIn: Type.Optional(Type.String({ examples: ['20201802'] })),
        DateOut: Type.Optional(Type.String({ examples: ['20201802'] })),
        Designation: Type.Optional(Type.String({ examples: ['peugeot siège'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(Type.Array(Type.String(), { examples: [['paris', 'clio']] })),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        Model: Type.Optional(Type.String({ examples: ['Clio'] })),
        RegistrationDate: Type.Optional(Type.String({ examples: ['20181231'] })),
        RegistrationNumber: Type.Optional(Type.String({ examples: ['AA001AA'] })),
        Type: Type.Optional(Type.String({ examples: ['car'] })),
        Value: Type.Optional(Type.Number({ examples: [1500.23] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/settings/nf203/logs',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/settings/nf203/logs',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P198746'] }) })),
    tbValidator(
      'json',
      Type.Object({ Enabled: Type.Optional(Type.Boolean({ examples: [true] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/status',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/status',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P18784'] }) })),
    tbValidator(
      'json',
      Type.Object({
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my first code'] })),
        Label: Type.Optional(Type.String({ examples: ['code 1'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/status/:code',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        code: Type.String({ examples: ['P18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/tax-contracts',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/tax-contracts',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P198746'] }) })),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Comment: Type.Optional(Type.String({ examples: ['ogm of the company'] })),
        Designation: Type.Optional(Type.String({ examples: ['année 2019'] })),
        End: Type.Optional(Type.String({ examples: ['20181231'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        Start: Type.Optional(Type.String({ examples: ['20180101'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:id/triggers',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['P15646476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:id/triggers/:name',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P198746'] }),
        name: Type.String({ examples: ['collect'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:id/triggers/:name',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P198746'] }),
        name: Type.String({ examples: ['collect'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/common-folders/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/common-folders/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        ArchivalDate: Type.Optional(Type.String({ examples: ['20160203'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        Name: Type.Optional(Type.String({ examples: ['Dupond'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/company-entities/:id/follow-ups',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/customers',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    tbValidator(
      'query',
      Type.Object({
        CustomerNumber: Type.Optional(Type.String()),
        WithContractingPartner: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/customers/all',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    tbValidator(
      'query',
      Type.Object({
        CustomerNumber: Type.Optional(Type.String()),
        WithContractingPartner: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    tbValidator(
      'query',
      Type.Object({
        FullText: Type.Optional(Type.String({ examples: ['durand'] })),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        Class: Type.Optional(Type.String({ examples: ['payslip'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201802] })),
          }),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/extend',
    tbValidator(
      'param',
      Type.Object({
        documentId: Type.String({ examples: ['P15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/extend',
    tbValidator(
      'param',
      Type.Object({
        documentId: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/folders',
    tbValidator(
      'param',
      Type.Object({
        documentId: Type.String({ examples: ['P15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/mailing',
    tbValidator(
      'param',
      Type.Object({
        documentId: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Address: Type.Optional(
          Type.Object({
            City: Type.Optional(Type.String({ examples: ['Paris'] })),
            Complement: Type.Optional(Type.String({ examples: ['batiment A'] })),
            Country: Type.Optional(Type.String({ examples: ['France'] })),
            Street: Type.Optional(Type.String({ examples: ['2, rue du chateau'] })),
            ZipCode: Type.Optional(Type.String({ examples: ['75001'] })),
          }),
        ),
        Name: Type.Optional(Type.String({ examples: ['Société Dupond'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/mailingprice',
    tbValidator(
      'param',
      Type.Object({
        documentId: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/versions',
    tbValidator(
      'param',
      Type.Object({
        documentId: Type.String({ examples: ['P15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/documents/:documentId/versions',
    tbValidator(
      'param',
      Type.Object({
        documentId: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        File: Type.Optional(
          Type.Object({
            Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
          }),
        ),
        Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        File: Type.Optional(Type.String()),
        Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:documentId/versions/current',
    tbValidator(
      'param',
      Type.Object({
        documentId: Type.String({ examples: ['P15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/access',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/accounting',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/documents/:id/download',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employees',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    tbValidator(
      'query',
      Type.Object({
        SSNumber: Type.Optional(Type.String()),
        EmployeeNumber: Type.Optional(Type.String()),
        WithContractingPartner: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employees/all',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    tbValidator(
      'query',
      Type.Object({
        SSNumber: Type.Optional(Type.String()),
        EmployeeNumber: Type.Optional(Type.String()),
        WithContractingPartner: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employers',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    tbValidator(
      'query',
      Type.Object({
        EmployeeNumber: Type.Optional(Type.String()),
        WithContractingPartner: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/employers/all',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    tbValidator(
      'query',
      Type.Object({
        EmployeeNumber: Type.Optional(Type.String()),
        WithContractingPartner: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/extend',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/extend',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    tbValidator(
      'query',
      Type.Object({
        Name: Type.Optional(Type.String({ examples: ['Secrétariat juridique'] })),
        Keywords: Type.Optional(Type.String({ examples: ['juridique'] })),
        RootFolders: Type.Optional(Type.Literal('all', { examples: ['all'] })),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        Class: Type.Optional(Type.String({ examples: ['social'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/all',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    tbValidator(
      'query',
      Type.Object({
        Name: Type.Optional(Type.String({ examples: ['Secrétariat juridique'] })),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        Keywords: Type.Optional(Type.String({ examples: ['juridique'] })),
        Class: Type.Optional(Type.String({ examples: ['social'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/bank-statements/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/bank-statements/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Balance: Type.Optional(Type.Number({ examples: [1352.63] })),
        Number: Type.Optional(Type.Number({ examples: ['10015848'] })),
        StatementDate: Type.Optional(Type.String({ examples: ['20160801'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/contractual-documents/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/contractual-documents/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Amount: Type.Optional(Type.String({ examples: ['1001.36'] })),
        Designation: Type.Optional(Type.String({ examples: ['contrat client'] })),
        Reference: Type.Optional(Type.String({ examples: ['151465AFHIA'] })),
        StartDate: Type.Optional(Type.String({ examples: ['20181128'] })),
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('contract'),
              Type.Literal('engagement-letter'),
              Type.Literal('amendment'),
              Type.Literal('purchase-order'),
              Type.Literal('delivery-order'),
              Type.Literal('quotation'),
              Type.Literal('other'),
            ],
            { examples: ['quotation'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/corporate-tax-declarations/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/corporate-tax-declarations/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Amount: Type.Optional(Type.Number({ examples: [132.63] })),
        DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
        Order: Type.Optional(
          Type.Union(
            [
              Type.Literal('1st advance'),
              Type.Literal('2nd advance'),
              Type.Literal('3rd advance'),
              Type.Literal('4th advance'),
              Type.Literal('regularization'),
            ],
            { examples: ['1st advance'] },
          ),
        ),
        Rate: Type.Optional(Type.Number({ examples: [10.63] })),
        TaxBase: Type.Optional(Type.Number({ examples: [123.36] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/expense-proofs/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/expense-proofs/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Account: Type.Optional(
          Type.Union(
            [
              Type.Literal('CAB'),
              Type.Literal('IKM'),
              Type.Literal('PRK'),
              Type.Literal('TXI'),
              Type.Literal('VOY'),
              Type.Literal('PTT'),
              Type.Literal('FHR'),
              Type.Literal('DIV'),
              Type.Literal('RES'),
            ],
            { examples: ['CAB'] },
          ),
        ),
        ArchivalDate: Type.Optional(Type.String({ examples: [20211231] })),
        BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
        ExpenseDate: Type.Optional(Type.String({ examples: ['20200202'] })),
        ExpenseReportId: Type.Optional(Type.String({ examples: ['PFOIAHF874984'] })),
        Provider: Type.Optional(Type.String({ examples: ['G7'] })),
        Reason: Type.Optional(Type.String({ examples: ['taxi'] })),
        Status: Type.Optional(
          Type.Union([Type.Literal('R'), Type.Literal('V'), Type.Literal('W')], {
            examples: ['R'],
          }),
        ),
        VAT: Type.Optional(Type.Number({ examples: [19.5] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/expense-reports/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/expense-reports/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
        ExpenseDate: Type.Optional(Type.String({ examples: ['20200202'] })),
        InclVAT: Type.Optional(Type.Number({ examples: [1200] })),
        ProcessingDate: Type.Optional(Type.String({ examples: ['20200203'] })),
        VAT: Type.Optional(Type.Number({ examples: [19.5] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/invoices/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/invoices/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
        DueDate: Type.Optional(Type.String({ examples: [20190130] })),
        InclVAT: Type.Optional(Type.Number({ examples: [1200] })),
        InvoiceDate: Type.Optional(Type.String({ examples: ['20200202'] })),
        Number: Type.Optional(Type.String({ examples: ['036459879874'] })),
        PaymentDate: Type.Optional(Type.String({ examples: [20190131] })),
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('commercial-invoice'),
              Type.Literal('credit-note'),
              Type.Literal('amending-invoice'),
              Type.Literal('self-billing'),
              Type.Literal('credit-self-billing'),
              Type.Literal('down-payment-invoice'),
              Type.Literal('informations-invoice'),
            ],
            { examples: ['commercial-invoice'] },
          ),
        ),
        VAT: Type.Optional(Type.Number({ examples: [19.5] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:folderId/nominative-social-declarations/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/other-taxes/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/other-taxes/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Amount: Type.Optional(Type.Number({ examples: [132.63] })),
        DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
        Reference: Type.Optional(Type.String({ examples: ['décla CFE'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
        EmployeeContributions: Type.Optional(Type.Number({ examples: [1352.63] })),
        EmployerContributions: Type.Optional(Type.Number({ examples: [132.63] })),
        End: Type.Optional(Type.String({ examples: ['20160831'] })),
        NetAmount: Type.Optional(Type.Number({ examples: [1005.63] })),
        TotalGrossAmount: Type.Optional(Type.Number({ examples: [1548.63] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:folderId/payrolls/:documentId/refresh',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/payslips/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
        EmployeeContributions: Type.Optional(Type.Number({ examples: [2000.5] })),
        EmployerContributions: Type.Optional(Type.Number({ examples: [400.5] })),
        End: Type.Optional(Type.String({ examples: ['20160831'] })),
        FixedGrossAmount: Type.Optional(Type.Number({ examples: [1352.63] })),
        NetAmount: Type.Optional(Type.Number({ examples: [1005.63] })),
        TotalGrossAmount: Type.Optional(Type.Number({ examples: [1548.63] })),
        Vacation: Type.Optional(Type.Number({ examples: [20.5] })),
        VariableGrossAmount: Type.Optional(Type.Number({ examples: [132.63] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/social-contracts/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/social-contracts/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ContractDate: Type.Optional(Type.String({ examples: ['20190202'] })),
        ContractDuration: Type.Optional(Type.String({ examples: ['6 mois'] })),
        ContractualChange: Type.Optional(Type.String({ examples: ['augmentation'] })),
        Position: Type.Optional(Type.String({ examples: ['cadre'] })),
        WageDevelopments: Type.Optional(Type.Number({ examples: [1548.63] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/social-declarations/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/social-declarations/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Amount: Type.Optional(Type.Number({ examples: [132.63] })),
        DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:folderId/vat-declarations/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:folderId/vat-declarations/:documentId',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        folderId: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
        CollectedVAT: Type.Optional(Type.Number({ examples: [1548.63] })),
        CreditVAT: Type.Optional(Type.Number({ examples: [400.5] })),
        DeductibleVAT: Type.Optional(Type.Number({ examples: [20.5] })),
        End: Type.Optional(Type.String({ examples: ['20160831'] })),
        ExemptTurnover: Type.Optional(Type.Number({ examples: [132.63] })),
        Number: Type.Optional(Type.String({ examples: ['153126'] })),
        PayableVAT: Type.Optional(Type.Number({ examples: [2000.5] })),
        TaxableTurnover: Type.Optional(Type.Number({ examples: [1352.63] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/accounting-year',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/accounting-year',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Comment: Type.Optional(Type.String({ examples: ['ogm of the company'] })),
        End: Type.Optional(Type.String({ examples: ['20181231'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        NetIncome: Type.Optional(Type.Number({ examples: [52634.36] })),
        NetPosition: Type.Optional(Type.Number({ examples: [14580.36] })),
        Start: Type.Optional(Type.String({ examples: ['20180101'] })),
        Tax: Type.Optional(Type.Number({ examples: [45698.36] })),
        TaxableIncome: Type.Optional(Type.Number({ examples: [869523.36] })),
        Turnover: Type.Optional(Type.Number({ examples: [1025.36] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/accountings',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Date: Type.Optional(Type.String({ examples: ['20160321,null'] })),
        FolderDate: Type.Optional(Type.String({ examples: ['20180306,null'] })),
        Title: Type.Optional(Type.String({ examples: ['Accounting'] })),
        Workbook: Type.Optional(Type.String({ examples: ['Accounting'] })),
        Class: Type.Optional(Type.String({ examples: ['Invoice'] })),
        AccountedOn: Type.Optional(Type.String({ examples: ['20180201,null'] })),
        WithFolders: Type.Optional(Type.String({ examples: ['yes'] })),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/accountings-journal',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        DeliveryDate: Type.Optional(Type.String({ examples: ['20191123082536,null'] })),
        AccountingDate: Type.Optional(Type.String({ examples: ['20170215,null'] })),
        Number: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Workbook: Type.Optional(Type.String({ examples: ['cashwoucher'] })),
        YearMonth: Type.Optional(Type.String({ examples: ['201802'] })),
        Class: Type.Optional(Type.String({ examples: ['invoice'] })),
        Code: Type.Optional(Type.String({ examples: ['delivered'] })),
        TargetFolderName: Type.Optional(Type.String({ examples: ['Exercice*'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/bank',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/bank',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/bank',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
        ContractReference: Type.Optional(Type.String({ examples: ['13587449420F'] })),
        Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
        End: Type.Optional(Type.String({ examples: ['20190101'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        Start: Type.Optional(Type.String({ examples: ['20180630'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/bank-statements',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Date: Type.Optional(Type.String({ examples: ['20160321, null'] })),
        Number: Type.Optional(Type.String({ examples: ['201603'] })),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/bank-statements',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          Balance: Type.Optional(Type.Number({ examples: [1352.63] })),
          DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
          Number: Type.Optional(Type.Number({ examples: ['10015848'] })),
          StatementDate: Type.Optional(Type.String({ examples: ['20160801'] })),
        }),
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Balance: Type.Optional(Type.Number({ examples: [1352.63] })),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          File: Type.Optional(
            Type.Object({
              Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
              Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
            }),
          ),
          Number: Type.Optional(Type.Number({ examples: ['10015848'] })),
          StatementDate: Type.Optional(Type.String({ examples: ['20160801'] })),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
        }),
      ]),
    ),
    tbValidator(
      'form',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Balance: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        File: Type.Optional(Type.String()),
        Number: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        StatementDate: Type.Optional(Type.String({ examples: ['20160801'] })),
        Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/collective-decision',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Comment: Type.Optional(Type.String({ examples: ['ogm of the company'] })),
        Date: Type.Optional(Type.String({ examples: ['20180202'] })),
        DividendDistributions: Type.Optional(Type.Number({ examples: [1025.36] })),
        DividendDistributionsDate: Type.Optional(Type.String({ examples: ['20180203'] })),
        Event: Type.Optional(
          Type.Union(
            [
              Type.Literal('EGM'),
              Type.Literal('CGM'),
              Type.Literal('OGM'),
              Type.Literal('ConstituentAssembly'),
              Type.Literal('SolePartner'),
              Type.Literal('OtherEvent'),
              Type.Literal('Other'),
              Type.Literal('Office'),
              Type.Literal('ExecutiveCommittee'),
              Type.Literal('Consulting'),
              Type.Literal('Board'),
              Type.Literal('PartnersMeeting'),
            ],
            {
              description:
                "for space type 'company' enums allowed are  'EGM','CGM','OGM','ConstituentAssembly','SolePartner','OtherEvent','Office','ExecutiveCommittee','Consulting','Board','PartnersMeeting' and for space type 'association' enums allowed are 'EGM','CGM','OGM','Other','Office','ExecutiveCommittee'",
              examples: ['EGM'],
            },
          ),
        ),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/common-folders',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Name: Type.Optional(Type.String({ examples: ['Folder one'] })),
        Keywords: Type.Optional(Type.String({ examples: ['juridique'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/common-folders',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        ArchivalDate: Type.Optional(Type.String({ examples: ['20160203'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        Name: Type.Optional(Type.String({ examples: ['Dupond'] })),
        Rights: Type.Optional(Type.Boolean({ examples: [true] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/common-folders/all',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Name: Type.Optional(Type.String({ examples: ['Folder one'] })),
        Keywords: Type.Optional(Type.String({ examples: ['juridique'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contracting-partner',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contracting-partner/space',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contractual-documents',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Date: Type.Optional(Type.String({ examples: ['20160321,null'] })),
        FolderDate: Type.Optional(Type.String({ examples: ['20180306,null'] })),
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('contract'),
              Type.Literal('engagement-letter'),
              Type.Literal('amendment'),
              Type.Literal('purchase-order'),
              Type.Literal('delivery-order'),
              Type.Literal('quotation'),
              Type.Literal('other'),
            ],
            { examples: ['amendment'] },
          ),
        ),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/contractual-documents',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          Amount: Type.Optional(Type.String({ examples: ['1001.36'] })),
          Designation: Type.Optional(Type.String({ examples: ['contrat client'] })),
          DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
          Reference: Type.Optional(Type.String({ examples: ['151465AFHIA'] })),
          StartDate: Type.Optional(Type.String({ examples: ['20181128'] })),
          Type: Type.Optional(
            Type.Union(
              [
                Type.Literal('contract'),
                Type.Literal('engagement-letter'),
                Type.Literal('amendment'),
                Type.Literal('purchase-order'),
                Type.Literal('delivery-order'),
                Type.Literal('quotation'),
                Type.Literal('other'),
              ],
              { examples: ['quotation'] },
            ),
          ),
        }),
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Amount: Type.Optional(Type.String({ examples: ['1001.36'] })),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          Designation: Type.Optional(Type.String({ examples: ['contrat client'] })),
          File: Type.Optional(
            Type.Object({
              Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
              Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
            }),
          ),
          Reference: Type.Optional(Type.String({ examples: ['151465AFHIA'] })),
          StartDate: Type.Optional(Type.String({ examples: ['20181128'] })),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          Type: Type.Optional(
            Type.Union(
              [
                Type.Literal('contract'),
                Type.Literal('engagement-letter'),
                Type.Literal('amendment'),
                Type.Literal('purchase-order'),
                Type.Literal('delivery-order'),
                Type.Literal('quotation'),
                Type.Literal('other'),
              ],
              { examples: ['quotation'] },
            ),
          ),
        }),
      ]),
    ),
    tbValidator(
      'form',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Amount: Type.Optional(Type.String({ examples: ['1001.36'] })),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        Designation: Type.Optional(Type.String({ examples: ['contrat client'] })),
        File: Type.Optional(Type.String()),
        Reference: Type.Optional(Type.String({ examples: ['151465AFHIA'] })),
        StartDate: Type.Optional(Type.String({ examples: ['20181128'] })),
        Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('contract'),
              Type.Literal('engagement-letter'),
              Type.Literal('amendment'),
              Type.Literal('purchase-order'),
              Type.Literal('delivery-order'),
              Type.Literal('quotation'),
              Type.Literal('other'),
            ],
            { examples: ['quotation'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/contractual-relationship',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/coporate-tax-declarations',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Date: Type.Optional(Type.String({ examples: ['20160321, null'] })),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/coporate-tax-declarations',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          Amount: Type.Optional(Type.Number({ examples: [132.63] })),
          DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
          DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
          Order: Type.Optional(
            Type.Union(
              [
                Type.Literal('1st advance'),
                Type.Literal('2nd advance'),
                Type.Literal('3rd advance'),
                Type.Literal('4th advance'),
                Type.Literal('regularization'),
              ],
              { examples: ['1st advance'] },
            ),
          ),
          Rate: Type.Optional(Type.Number({ examples: [10.63] })),
          TaxBase: Type.Optional(Type.Number({ examples: [123.36] })),
        }),
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Amount: Type.Optional(Type.Number({ examples: [132.63] })),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
          File: Type.Optional(
            Type.Object({
              Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
              Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
            }),
          ),
          Order: Type.Optional(
            Type.Union(
              [
                Type.Literal('1st advance'),
                Type.Literal('2nd advance'),
                Type.Literal('3rd advance'),
                Type.Literal('4th advance'),
                Type.Literal('regularization'),
              ],
              { examples: ['1st advance'] },
            ),
          ),
          Rate: Type.Optional(Type.Number({ examples: [10.63] })),
          TaxBase: Type.Optional(Type.Number({ examples: [123.36] })),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
        }),
      ]),
    ),
    tbValidator(
      'form',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
        File: Type.Optional(Type.String()),
        Order: Type.Optional(
          Type.Union(
            [
              Type.Literal('1st advance'),
              Type.Literal('2nd advance'),
              Type.Literal('3rd advance'),
              Type.Literal('4th advance'),
              Type.Literal('regularization'),
            ],
            { examples: ['1st advance'] },
          ),
        ),
        Rate: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        TaxBase: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/customer',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/customer',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/customer',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
        CustomerNumber: Type.Optional(Type.String({ examples: ['13587449420F'] })),
        Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
        End: Type.Optional(Type.String({ examples: ['20190101'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        KeepOld: Type.Optional(Type.Boolean({ examples: [true] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        PortfolioId: Type.Optional(Type.String({ examples: ['T1OJFOAZ7449420F'] })),
        SecondaryPortfolioId: Type.Optional(Type.String({ examples: ['T1OJFOAZ7449420F'] })),
        Start: Type.Optional(Type.String({ examples: ['20180630'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/deliveries-journal',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        DeliveryDate: Type.Optional(Type.String({ examples: ['20191123082536,null'] })),
        AccountingDate: Type.Optional(Type.String({ examples: ['20170215,null'] })),
        Number: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Class: Type.Optional(Type.String({ examples: ['invoice'] })),
        TargetFolderName: Type.Optional(Type.String({ examples: ['Exercice*'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/documents',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Date: Type.Optional(Type.String({ examples: ['20160321,null'] })),
        Title: Type.Optional(Type.String({ examples: ['Facture EDF'] })),
        FolderDate: Type.Optional(Type.String({ examples: ['20180306,null'] })),
        Class: Type.Optional(Type.String({ examples: ['Contract'] })),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/documents',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({ DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })) }),
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          File: Type.Optional(
            Type.Object({
              Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
              Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
            }),
          ),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
        }),
      ]),
    ),
    tbValidator(
      'form',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        File: Type.Optional(Type.String()),
        Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/documents/:documentId/detach',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        documentId: Type.String({ examples: ['PJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/employee',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/employee',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/employee',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
        ContractType: Type.Optional(Type.String({ examples: ['01'] })),
        EmployeeNumber: Type.Optional(Type.String({ examples: ['13587FAZCD420F'] })),
        End: Type.Optional(Type.String({ examples: ['20190101'] })),
        Function: Type.Optional(Type.String({ examples: ['commercial'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        PostalMail: Type.Optional(Type.Boolean({ examples: [true] })),
        SSNumber: Type.Optional(Type.String({ examples: ['1542012365985215'] })),
        Start: Type.Optional(Type.String({ examples: ['20180630'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-proofs',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Date: Type.Optional(Type.String({ examples: ['20160321,null'] })),
        FolderDate: Type.Optional(Type.String({ examples: ['20180306,null'] })),
        Status: Type.Optional(
          Type.Union([Type.Literal('R'), Type.Literal('W'), Type.Literal('V')], {
            examples: ['R'],
          }),
        ),
        NoExpenseReport: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/expense-proofs',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          Account: Type.Optional(
            Type.Union(
              [
                Type.Literal('CAB'),
                Type.Literal('IKM'),
                Type.Literal('PRK'),
                Type.Literal('TXI'),
                Type.Literal('VOY'),
                Type.Literal('PTT'),
                Type.Literal('FHR'),
                Type.Literal('DIV'),
                Type.Literal('RES'),
              ],
              { examples: ['CAB'] },
            ),
          ),
          ArchivalDate: Type.Optional(Type.String({ examples: [20211231] })),
          BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
          DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
          ExpenseDate: Type.Optional(Type.String({ examples: ['20200202'] })),
          ExpenseReportId: Type.Optional(Type.String({ examples: ['PFOIAHF874984'] })),
          Provider: Type.Optional(Type.String({ examples: ['G7'] })),
          Reason: Type.Optional(Type.String({ examples: ['taxi'] })),
          Status: Type.Optional(
            Type.Union([Type.Literal('R'), Type.Literal('V'), Type.Literal('W')], {
              examples: ['R'],
            }),
          ),
          VAT: Type.Optional(Type.Number({ examples: [19.5] })),
        }),
        Type.Object({
          Account: Type.Optional(
            Type.Union(
              [
                Type.Literal('CAB'),
                Type.Literal('IKM'),
                Type.Literal('PRK'),
                Type.Literal('TXI'),
                Type.Literal('VOY'),
                Type.Literal('PTT'),
                Type.Literal('FHR'),
                Type.Literal('DIV'),
                Type.Literal('RES'),
              ],
              { examples: ['CAB'] },
            ),
          ),
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          ArchivalDate: Type.Optional(Type.String({ examples: [20211231] })),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          ExpenseDate: Type.Optional(Type.String({ examples: ['20200202'] })),
          ExpenseReportId: Type.Optional(Type.String({ examples: ['PFOIAHF874984'] })),
          File: Type.Optional(
            Type.Object({
              Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
              Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
            }),
          ),
          Provider: Type.Optional(Type.String({ examples: ['G7'] })),
          Reason: Type.Optional(Type.String({ examples: ['taxi'] })),
          Status: Type.Optional(
            Type.Union([Type.Literal('R'), Type.Literal('V'), Type.Literal('W')], {
              examples: ['R'],
            }),
          ),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          VAT: Type.Optional(Type.Number({ examples: [19.5] })),
        }),
      ]),
    ),
    tbValidator(
      'form',
      Type.Object({
        Account: Type.Optional(
          Type.Union(
            [
              Type.Literal('CAB'),
              Type.Literal('IKM'),
              Type.Literal('PRK'),
              Type.Literal('TXI'),
              Type.Literal('VOY'),
              Type.Literal('PTT'),
              Type.Literal('FHR'),
              Type.Literal('DIV'),
              Type.Literal('RES'),
            ],
            { examples: ['CAB'] },
          ),
        ),
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        ArchivalDate: Type.Optional(Type.String({ examples: [20211231] })),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        BeforeVAT: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        ExpenseDate: Type.Optional(Type.String({ examples: ['20200202'] })),
        ExpenseReportId: Type.Optional(Type.String({ examples: ['PFOIAHF874984'] })),
        File: Type.Optional(Type.String()),
        Provider: Type.Optional(Type.String({ examples: ['G7'] })),
        Reason: Type.Optional(Type.String({ examples: ['taxi'] })),
        Status: Type.Optional(
          Type.Union([Type.Literal('R'), Type.Literal('V'), Type.Literal('W')], {
            examples: ['R'],
          }),
        ),
        Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
        VAT: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-reports',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Date: Type.Optional(Type.String({ examples: ['20160321,null'] })),
        FolderDate: Type.Optional(Type.String({ examples: ['20180306,null'] })),
        WithExtend: Type.Optional(
          Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: ['true'] }),
        ),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        ProcessingDate: Type.Optional(Type.String({ examples: ['20180526,null'] })),
        ExpenseDate: Type.Optional(Type.Any({ examples: ['20180526,null'] })),
        SortOrder: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
        ),
        SortName: Type.Optional(
          Type.Union(
            [Type.Literal('ExpenseDate'), Type.Literal('InclVAT'), Type.Literal('Title')],
            { examples: ['ExpenseDate'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/expense-reports',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
          ExpenseDate: Type.Optional(Type.String({ examples: ['20200202'] })),
          InclVAT: Type.Optional(Type.Number({ examples: [1200] })),
          ProcessingDate: Type.Optional(Type.String({ examples: ['20200203'] })),
          VAT: Type.Optional(Type.Number({ examples: [19.5] })),
        }),
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          ExpenseDate: Type.Optional(Type.String({ examples: ['20200202'] })),
          File: Type.Optional(
            Type.Object({
              Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
              Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
            }),
          ),
          InclVAT: Type.Optional(Type.Number({ examples: [1200] })),
          ProcessingDate: Type.Optional(Type.String({ examples: ['20200203'] })),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          VAT: Type.Optional(Type.Number({ examples: [19.5] })),
        }),
      ]),
    ),
    tbValidator(
      'form',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        BeforeVAT: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        ExpenseDate: Type.Optional(Type.String({ examples: ['20200202'] })),
        File: Type.Optional(Type.String()),
        InclVAT: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ProcessingDate: Type.Optional(Type.String({ examples: ['20200203'] })),
        Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
        VAT: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/expense-reports/:expenseReportId/expense-proofs',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        expenseReportId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Date: Type.Optional(Type.String({ examples: ['20160321'] })),
        Status: Type.Optional(
          Type.Union([Type.Literal('R'), Type.Literal('W'), Type.Literal('V')], {
            examples: ['R'],
          }),
        ),
        FolderDate: Type.Optional(Type.String({ examples: [20180202000000] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/insurance',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/insurance',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/insurance',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
        CustomerNumber: Type.Optional(Type.String({ examples: ['13587449420F'] })),
        Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
        End: Type.Optional(Type.String({ examples: ['20190101'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        PolicyNumber: Type.Optional(Type.String({ examples: ['1358'] })),
        Start: Type.Optional(Type.String({ examples: ['20180630'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/invoices',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Title: Type.Optional(Type.String({ examples: ['factrure'] })),
        Date: Type.Optional(Type.String({ examples: ['20160321,null'] })),
        Number: Type.Optional(Type.String({ examples: [23585] })),
        InclVAT: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        BeforeVAT: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        DueDate: Type.Optional(Type.String({ examples: ['20201231,20211231'] })),
        PaymentDate: Type.Optional(Type.String({ examples: ['20201201,20211201'] })),
        InvoiceDate: Type.Optional(Type.String({ examples: ['20201201'] })),
        FolderDate: Type.Optional(Type.String({ examples: ['20180306,null'] })),
        AccountedOn: Type.Optional(Type.String({ examples: ['20220101'] })),
        WithExtend: Type.Optional(Type.String({ examples: ['202102,null'] })),
        Extend: Type.Optional(
          Type.String({
            examples: [
              '[{"Name":"field1","Equals":"test"},{"Name":"field2","Start":"20180101"},{"Name":"field3","End":"20190101"}]',
            ],
          }),
        ),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        SortOrder: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { examples: ['asc'] }),
        ),
        SortName: Type.Optional(
          Type.Union(
            [
              Type.Literal('DueDate'),
              Type.Literal('PaymentDate'),
              Type.Literal('InvoiceDate'),
              Type.Literal('InclVAT'),
              Type.Literal('Contracting'),
              Type.Literal('Title'),
            ],
            { examples: ['PaymentDate'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/invoices',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
          DueDate: Type.Optional(Type.String({ examples: [20190130] })),
          InclVAT: Type.Optional(Type.Number({ examples: [1200] })),
          InvoiceDate: Type.Optional(Type.String({ examples: ['20200202'] })),
          Number: Type.Optional(Type.String({ examples: ['036459879874'] })),
          PaymentDate: Type.Optional(Type.String({ examples: [20190131] })),
          Type: Type.Optional(
            Type.Union(
              [
                Type.Literal('commercial-invoice'),
                Type.Literal('credit-note'),
                Type.Literal('amending-invoice'),
                Type.Literal('self-billing'),
                Type.Literal('credit-self-billing'),
                Type.Literal('down-payment-invoice'),
                Type.Literal('informations-invoice'),
              ],
              { examples: ['commercial-invoice'] },
            ),
          ),
          VAT: Type.Optional(Type.Number({ examples: [19.5] })),
        }),
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          BeforeVAT: Type.Optional(Type.Number({ examples: [1000] })),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          DueDate: Type.Optional(Type.String({ examples: [20190130] })),
          File: Type.Optional(
            Type.Object({
              Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
              Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
            }),
          ),
          InclVAT: Type.Optional(Type.Number({ examples: [1200] })),
          InvoiceDate: Type.Optional(Type.String({ examples: ['20200202'] })),
          Number: Type.Optional(Type.String({ examples: ['036459879874'] })),
          PaymentDate: Type.Optional(Type.String({ examples: [20190131] })),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          Type: Type.Optional(
            Type.Union(
              [
                Type.Literal('commercial-invoice'),
                Type.Literal('credit-note'),
                Type.Literal('amending-invoice'),
                Type.Literal('self-billing'),
                Type.Literal('credit-self-billing'),
                Type.Literal('down-payment-invoice'),
                Type.Literal('informations-invoice'),
              ],
              { examples: ['commercial-invoice'] },
            ),
          ),
          VAT: Type.Optional(Type.Number({ examples: [19.5] })),
        }),
      ]),
    ),
    tbValidator(
      'form',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        BeforeVAT: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        DueDate: Type.Optional(Type.String({ examples: [20190130] })),
        File: Type.Optional(Type.String()),
        InclVAT: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        InvoiceDate: Type.Optional(Type.String({ examples: ['20200202'] })),
        Number: Type.Optional(Type.String({ examples: ['036459879874'] })),
        PaymentDate: Type.Optional(Type.String({ examples: [20190131] })),
        Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
        Type: Type.Optional(
          Type.Union(
            [
              Type.Literal('commercial-invoice'),
              Type.Literal('credit-note'),
              Type.Literal('amending-invoice'),
              Type.Literal('self-billing'),
              Type.Literal('credit-self-billing'),
              Type.Literal('down-payment-invoice'),
              Type.Literal('informations-invoice'),
            ],
            { examples: ['commercial-invoice'] },
          ),
        ),
        VAT: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/legal-entity',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/loan',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/loan',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/loan',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Amount: Type.Optional(Type.Number({ examples: [1000] })),
        Category: Type.Optional(
          Type.Union(
            [
              Type.Literal('debt spreading'),
              Type.Literal('bank loan'),
              Type.Literal('current account'),
              Type.Literal('overdraft agreement'),
              Type.Literal('leasing'),
              Type.Literal('obligation'),
            ],
            { examples: ['debt spreading'] },
          ),
        ),
        Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
        Designation: Type.Optional(Type.String({ examples: ['emprunt entreprise'] })),
        DueAmount: Type.Optional(Type.Number({ examples: [1000.6] })),
        End: Type.Optional(Type.String({ examples: ['20190101'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        MonthsNumber: Type.Optional(Type.Number({ examples: [12] })),
        Rate: Type.Optional(Type.Number({ examples: [2.5] })),
        Start: Type.Optional(Type.String({ examples: ['20180630'] })),
        TotalCost: Type.Optional(Type.Number({ examples: [10200] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/messages',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        id: Type.String({ examples: ['P18784'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Text: Type.Optional(Type.String({ examples: ['*welcom*'] })),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        MessageDate: Type.Optional(Type.String({ examples: ['20190202'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/messages',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Level: Type.Optional(
          Type.Union([Type.Literal('confidential'), Type.Literal('regular')], {
            examples: ['confidential'],
          }),
        ),
        MessageDate: Type.Optional(Type.String({ examples: ['20160203'] })),
        Notify: Type.Optional(
          Type.Object({
            How: Type.Optional(
              Type.Union([Type.Literal('std'), Type.Literal('mail'), Type.Literal('sms')], {
                examples: ['sms'],
              }),
            ),
            MemberIds: Type.Optional(
              Type.Array(Type.String({ examples: [['PJOFJAFJAOJ', 'PJFJAPJF']] })),
            ),
          }),
        ),
        Text: Type.Optional(Type.String({ examples: ['<p> hello world </p>'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/messages/:messageId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        messageId: Type.String({ examples: ['TJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/messages/:messageId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        messageId: Type.String({ examples: ['TJOFJAFA8Y'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Level: Type.Optional(
          Type.Union([Type.Literal('confidential'), Type.Literal('regular')], {
            examples: ['confidential'],
          }),
        ),
        MessageDate: Type.Optional(Type.String({ examples: ['20160203'] })),
        Notify: Type.Optional(
          Type.Object({
            How: Type.Optional(
              Type.Union([Type.Literal('std'), Type.Literal('mail'), Type.Literal('sms')], {
                examples: ['sms'],
              }),
            ),
            MemberIds: Type.Optional(
              Type.Array(Type.String({ examples: [['PJOFJAFJAOJ', 'PJFJAPJF']] })),
            ),
          }),
        ),
        Text: Type.Optional(Type.String({ examples: ['<p> hello world </p>'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/nominative-social-declarations',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Date: Type.Optional(Type.String({ examples: ['20160321, null'] })),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/other-taxes',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Date: Type.Optional(Type.String({ examples: ['20160321, null'] })),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/other-taxes',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          Amount: Type.Optional(Type.Number({ examples: [132.63] })),
          DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
          DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
          Reference: Type.Optional(Type.String({ examples: ['décla CFE'] })),
        }),
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Amount: Type.Optional(Type.Number({ examples: [132.63] })),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
          File: Type.Optional(
            Type.Object({
              Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
              Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
            }),
          ),
          Reference: Type.Optional(Type.String({ examples: ['décla CFE'] })),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
        }),
      ]),
    ),
    tbValidator(
      'form',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
        File: Type.Optional(Type.String()),
        Reference: Type.Optional(Type.String({ examples: ['décla CFE'] })),
        Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/passwords',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        id: Type.String({ examples: ['P18784'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/passwords',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Comment: Type.Optional(Type.String({ examples: ['mon compte google'] })),
        Designation: Type.Optional(Type.String({ examples: ['compte google'] })),
        Ident: Type.Optional(Type.String({ examples: ['test'] })),
        Link: Type.Optional(Type.String({ examples: ['www.google.fr'] })),
        Password: Type.Optional(Type.String({ examples: ['azerty'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        passwordId: Type.String({ examples: ['TJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        passwordId: Type.String({ examples: ['TJOFJAFA8Y'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/passwords/:passwordId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        passwordId: Type.String({ examples: ['TJOFJAFA8Y'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Comment: Type.Optional(Type.String({ examples: ['mon compte google'] })),
        Designation: Type.Optional(Type.String({ examples: ['compte google'] })),
        Ident: Type.Optional(Type.String({ examples: ['test'] })),
        Link: Type.Optional(Type.String({ examples: ['www.google.fr'] })),
        Password: Type.Optional(Type.String({ examples: ['azerty'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/payrolls',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Date: Type.Optional(Type.String({ examples: ['20160321, null'] })),
        Begin: Type.Optional(Type.String({ examples: ['20160321,null'] })),
        End: Type.Optional(Type.String({ examples: ['20160321,null'] })),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payrolls',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
          DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
          EmployeeContributions: Type.Optional(Type.Number({ examples: [1352.63] })),
          EmployerContributions: Type.Optional(Type.Number({ examples: [132.63] })),
          End: Type.Optional(Type.String({ examples: ['20160831'] })),
          NetAmount: Type.Optional(Type.Number({ examples: [1005.63] })),
          TotalGrossAmount: Type.Optional(Type.Number({ examples: [1548.63] })),
        }),
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          EmployeeContributions: Type.Optional(Type.Number({ examples: [1352.63] })),
          EmployerContributions: Type.Optional(Type.Number({ examples: [132.63] })),
          End: Type.Optional(Type.String({ examples: ['20160831'] })),
          File: Type.Optional(
            Type.Object({
              Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
              Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
            }),
          ),
          NetAmount: Type.Optional(Type.Number({ examples: [1005.63] })),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          TotalGrossAmount: Type.Optional(Type.Number({ examples: [1548.63] })),
        }),
      ]),
    ),
    tbValidator(
      'form',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        EmployeeContributions: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        EmployerContributions: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        End: Type.Optional(Type.String({ examples: ['20160831'] })),
        File: Type.Optional(Type.String()),
        NetAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
        TotalGrossAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payrolls/:payrollId/nominative-social-declaration',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        payrollId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({ DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })) }),
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          File: Type.Optional(
            Type.Object({
              Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
              Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
            }),
          ),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
        }),
      ]),
    ),
    tbValidator(
      'form',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        File: Type.Optional(Type.String()),
        Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/payrolls/:payrollId/nominative-social-declaration',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        payrollId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/payslips',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Date: Type.Optional(Type.String({ examples: ['20160321, null'] })),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/payslips',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
          DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
          EmployeeContributions: Type.Optional(Type.Number({ examples: [2000.5] })),
          EmployerContributions: Type.Optional(Type.Number({ examples: [400.5] })),
          End: Type.Optional(Type.String({ examples: ['20160831'] })),
          FixedGrossAmount: Type.Optional(Type.Number({ examples: [1352.63] })),
          NetAmount: Type.Optional(Type.Number({ examples: [1005.63] })),
          TotalGrossAmount: Type.Optional(Type.Number({ examples: [1548.63] })),
          Vacation: Type.Optional(Type.Number({ examples: [20.5] })),
          VariableGrossAmount: Type.Optional(Type.Number({ examples: [132.63] })),
        }),
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          EmployeeContributions: Type.Optional(Type.Number({ examples: [2000.5] })),
          EmployerContributions: Type.Optional(Type.Number({ examples: [400.5] })),
          End: Type.Optional(Type.String({ examples: ['20160831'] })),
          File: Type.Optional(
            Type.Object({
              Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
              Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
            }),
          ),
          FixedGrossAmount: Type.Optional(Type.Number({ examples: [1352.63] })),
          NetAmount: Type.Optional(Type.Number({ examples: [1005.63] })),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          TotalGrossAmount: Type.Optional(Type.Number({ examples: [1548.63] })),
          Vacation: Type.Optional(Type.Number({ examples: [20.5] })),
          VariableGrossAmount: Type.Optional(Type.Number({ examples: [132.63] })),
        }),
      ]),
    ),
    tbValidator(
      'form',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        EmployeeContributions: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        EmployerContributions: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        End: Type.Optional(Type.String({ examples: ['20160831'] })),
        File: Type.Optional(Type.String()),
        FixedGrossAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        NetAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
        TotalGrossAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Vacation: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        VariableGrossAmount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/portfolio/:portfolioId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        portfolioId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/professional-vehicle',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/professional-vehicle',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Brand: Type.Optional(Type.String({ examples: ['Renault'] })),
        Comment: Type.Optional(Type.String({ examples: ['Peugeot Lyon'] })),
        CompanyTax: Type.Optional(Type.Boolean({ examples: [true] })),
        DateIn: Type.Optional(Type.String({ examples: ['20201802'] })),
        DateOut: Type.Optional(Type.String({ examples: ['20201802'] })),
        Designation: Type.Optional(Type.String({ examples: ['peugeot siège'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(Type.Array(Type.String(), { examples: [['paris', 'clio']] })),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        Model: Type.Optional(Type.String({ examples: ['Clio'] })),
        RegistrationDate: Type.Optional(Type.String({ examples: ['20181231'] })),
        RegistrationNumber: Type.Optional(Type.String({ examples: ['AA001AA'] })),
        Type: Type.Optional(Type.String({ examples: ['car'] })),
        Value: Type.Optional(Type.Number({ examples: [1500.23] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/provider',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/provider',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/provider',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
        Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
        End: Type.Optional(Type.String({ examples: ['20190101'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        ProviderNumber: Type.Optional(Type.String({ examples: ['13587449420F'] })),
        Start: Type.Optional(Type.String({ examples: ['20180630'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/required-documents',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        requireddocumentid: Type.String({ examples: ['T156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        File: Type.Optional(
          Type.Object({
            Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
            Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
          }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        File: Type.Optional(Type.String()),
        Name: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        requireddocumentid: Type.String({ examples: ['T156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Status: Type.Optional(
          Type.Union([Type.Literal('waiting'), Type.Literal('ended'), Type.Literal('validated')], {
            examples: ['waiting'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/required-documents/:requireddocumentid/documents/:documentId',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        requireddocumentid: Type.String({ examples: ['T156HUFHA476'] }),
        documentId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/sections',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-contracts',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Date: Type.Optional(Type.String({ examples: ['20160321, null'] })),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/social-contracts',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          ContractDate: Type.Optional(Type.String({ examples: ['20190202'] })),
          ContractDuration: Type.Optional(Type.String({ examples: ['6 mois'] })),
          ContractualChange: Type.Optional(Type.String({ examples: ['augmentation'] })),
          DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
          Position: Type.Optional(Type.String({ examples: ['cadre'] })),
          WageDevelopments: Type.Optional(Type.Number({ examples: [1548.63] })),
        }),
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          ContractDate: Type.Optional(Type.String({ examples: ['20190202'] })),
          ContractDuration: Type.Optional(Type.String({ examples: ['6 mois'] })),
          ContractualChange: Type.Optional(Type.String({ examples: ['augmentation'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          File: Type.Optional(
            Type.Object({
              Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
              Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
            }),
          ),
          Position: Type.Optional(Type.String({ examples: ['cadre'] })),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
          WageDevelopments: Type.Optional(Type.Number({ examples: [1548.63] })),
        }),
      ]),
    ),
    tbValidator(
      'form',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        ContractDate: Type.Optional(Type.String({ examples: ['20190202'] })),
        ContractDuration: Type.Optional(Type.String({ examples: ['6 mois'] })),
        ContractualChange: Type.Optional(Type.String({ examples: ['augmentation'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        File: Type.Optional(Type.String()),
        Position: Type.Optional(Type.String({ examples: ['cadre'] })),
        Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
        WageDevelopments: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-declarations',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Date: Type.Optional(Type.String({ examples: ['20160321, null'] })),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/social-declarations',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          Amount: Type.Optional(Type.Number({ examples: [132.63] })),
          DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
          DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
        }),
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Amount: Type.Optional(Type.Number({ examples: [132.63] })),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
          File: Type.Optional(
            Type.Object({
              Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
              Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
            }),
          ),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
        }),
      ]),
    ),
    tbValidator(
      'form',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Amount: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        DeclarationDate: Type.Optional(Type.String({ examples: ['20160801'] })),
        File: Type.Optional(Type.String()),
        Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/social-regimes',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/social-regimes',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/social-regimes',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
        Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
        End: Type.Optional(Type.String({ examples: ['20190101'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        Periodicity: Type.Optional(
          Type.Union(
            [
              Type.Literal('monthly'),
              Type.Literal('quarterly'),
              Type.Literal('half-yearly'),
              Type.Literal('annual'),
              Type.Literal('null'),
            ],
            { examples: ['monthly'] },
          ),
        ),
        Start: Type.Optional(Type.String({ examples: ['20180630'] })),
        Type: Type.Optional(
          Type.Union([Type.Literal('mandatory'), Type.Literal('optional'), Type.Literal('null')], {
            examples: ['mandatory'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/sum-invoices',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Number: Type.Optional(Type.String({ examples: [23585] })),
        InclVat: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        BeforeVAT: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        DueDate: Type.Optional(Type.String({ examples: ['20201231'] })),
        PaymentDate: Type.Optional(Type.String({ examples: ['20201201,null'] })),
        InvoiceDate: Type.Optional(Type.String({ examples: ['20201201,null'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/tax-contract',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/folders/:id/tax-contract',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        ArchivalDate: Type.Optional(Type.String({ examples: ['20160203'] })),
        Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
        Designation: Type.Optional(Type.String({ examples: ['taxes foncières'] })),
        End: Type.Optional(Type.String({ examples: ['20190101'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        Start: Type.Optional(Type.String({ examples: ['20180630'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/vat-declarations',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        Date: Type.Optional(Type.String({ examples: ['20160321, null'] })),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/vat-declarations',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
          CollectedVAT: Type.Optional(Type.Number({ examples: [1548.63] })),
          CreditVAT: Type.Optional(Type.Number({ examples: [400.5] })),
          DeductibleVAT: Type.Optional(Type.Number({ examples: [20.5] })),
          DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })),
          End: Type.Optional(Type.String({ examples: ['20160831'] })),
          ExemptTurnover: Type.Optional(Type.Number({ examples: [132.63] })),
          Number: Type.Optional(Type.String({ examples: ['153126'] })),
          PayableVAT: Type.Optional(Type.Number({ examples: [2000.5] })),
          TaxableTurnover: Type.Optional(Type.Number({ examples: [1352.63] })),
        }),
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          CollectedVAT: Type.Optional(Type.Number({ examples: [1548.63] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          CreditVAT: Type.Optional(Type.Number({ examples: [400.5] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          DeductibleVAT: Type.Optional(Type.Number({ examples: [20.5] })),
          End: Type.Optional(Type.String({ examples: ['20160831'] })),
          ExemptTurnover: Type.Optional(Type.Number({ examples: [132.63] })),
          File: Type.Optional(
            Type.Object({
              Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
              Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
            }),
          ),
          Number: Type.Optional(Type.String({ examples: ['153126'] })),
          PayableVAT: Type.Optional(Type.Number({ examples: [2000.5] })),
          TaxableTurnover: Type.Optional(Type.Number({ examples: [1352.63] })),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
        }),
      ]),
    ),
    tbValidator(
      'form',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Begin: Type.Optional(Type.String({ examples: ['20160801'] })),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        CollectedVAT: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        CreditVAT: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        DeductibleVAT: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        End: Type.Optional(Type.String({ examples: ['20160831'] })),
        ExemptTurnover: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        File: Type.Optional(Type.String()),
        Number: Type.Optional(Type.String({ examples: ['153126'] })),
        PayableVAT: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        TaxableTurnover: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/folders/:id/:documentClass',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        documentClass: Type.String({ examples: ['birthCertificate'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/folders/:id/:documentClass',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFKJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        documentClass: Type.String({ examples: ['birthCertificate'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({ DocumentId: Type.Optional(Type.String({ examples: ['PBUFBAUBF1531'] })) }),
        Type.Object({
          Accounting: Type.Optional(
            Type.Object({
              AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
              Workbook: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('customer'),
                    Type.Literal('provider'),
                    Type.Literal('bank'),
                    Type.Literal('cashWoucher'),
                    Type.Literal('fiscal'),
                    Type.Literal('insurance'),
                    Type.Literal('social'),
                    Type.Literal('other'),
                    Type.Literal('permanent'),
                  ],
                  { examples: ['fiscal'] },
                ),
              ),
              YearMonth: Type.Optional(Type.String({ examples: [201902] })),
            }),
          ),
          Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
          Code: Type.Optional(Type.String({ examples: ['COD'] })),
          Comment: Type.Optional(Type.String({ examples: ['my document'] })),
          Date: Type.Optional(Type.String({ examples: ['20161203'] })),
          File: Type.Optional(
            Type.Object({
              Content64Encoded: Type.Optional(Type.String({ examples: ['gjgjJ9FJA829H9HA18B'] })),
              Name: Type.Optional(Type.String({ examples: ['MonDocument.pdf'] })),
            }),
          ),
          Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
        }),
      ]),
    ),
    tbValidator(
      'form',
      Type.Object({
        Accounting: Type.Optional(
          Type.Object({
            AccountedOn: Type.Optional(Type.String({ examples: ['20181202'] })),
            Workbook: Type.Optional(
              Type.Union(
                [
                  Type.Literal('customer'),
                  Type.Literal('provider'),
                  Type.Literal('bank'),
                  Type.Literal('cashWoucher'),
                  Type.Literal('fiscal'),
                  Type.Literal('insurance'),
                  Type.Literal('social'),
                  Type.Literal('other'),
                  Type.Literal('permanent'),
                ],
                { examples: ['fiscal'] },
              ),
            ),
            YearMonth: Type.Optional(Type.String({ examples: [201902] })),
          }),
        ),
        Author: Type.Optional(Type.String({ examples: ['Antoine Dupond'] })),
        Code: Type.Optional(Type.String({ examples: ['COD'] })),
        Comment: Type.Optional(Type.String({ examples: ['my document'] })),
        Date: Type.Optional(Type.String({ examples: ['20161203'] })),
        File: Type.Optional(Type.String()),
        Title: Type.Optional(Type.String({ examples: ['Facture décembre'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/folders/:id/:documentClass',
    tbValidator(
      'param',
      Type.Object({
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        id: Type.String({ examples: ['PJOFJAFA8Y'] }),
        documentClass: Type.String({ examples: ['birthCertificate'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/banks',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/banks',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T1987HGFA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
        ContractReference: Type.Optional(Type.String({ examples: ['13587449420F'] })),
        Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
        End: Type.Optional(Type.String({ examples: ['20190101'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        Start: Type.Optional(Type.String({ examples: ['20180630'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/banks/all',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contracts',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contractual-relationships',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/contractual-relationships/all',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/customers',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/customers',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T1987HGFA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
        CustomerNumber: Type.Optional(Type.String({ examples: ['13587449420F'] })),
        Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
        End: Type.Optional(Type.String({ examples: ['20190101'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        PortfolioId: Type.Optional(Type.String({ examples: ['T1OJFOAZ7449420F'] })),
        Start: Type.Optional(Type.String({ examples: ['20180630'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/customers/all',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/insurances',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/insurances',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T1987HGFA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
        CustomerNumber: Type.Optional(Type.String({ examples: ['13587449420F'] })),
        Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
        End: Type.Optional(Type.String({ examples: ['20190101'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        PolicyNumber: Type.Optional(Type.String({ examples: ['1358'] })),
        Start: Type.Optional(Type.String({ examples: ['20180630'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/insurances/all',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/loans',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/loans',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T1987HGFA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Amount: Type.Optional(Type.Number({ examples: [1000] })),
        Category: Type.Optional(
          Type.Union(
            [
              Type.Literal('debt spreading'),
              Type.Literal('bank loan'),
              Type.Literal('current account'),
              Type.Literal('overdraft agreement'),
              Type.Literal('leasing'),
              Type.Literal('obligation'),
            ],
            { examples: ['debt spreading'] },
          ),
        ),
        Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
        Designation: Type.Optional(Type.String({ examples: ['emprunt entreprise'] })),
        DueAmount: Type.Optional(Type.Number({ examples: [1000.6] })),
        End: Type.Optional(Type.String({ examples: ['20190101'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        MonthsNumber: Type.Optional(Type.Number({ examples: [12] })),
        Rate: Type.Optional(Type.Number({ examples: [2.5] })),
        Start: Type.Optional(Type.String({ examples: ['20180630'] })),
        TotalCost: Type.Optional(Type.Number({ examples: [10200] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/loans/all',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/providers',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/providers',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
        Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
        End: Type.Optional(Type.String({ examples: ['20190101'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        ProviderNumber: Type.Optional(Type.String({ examples: ['13587449420F'] })),
        Start: Type.Optional(Type.String({ examples: ['20180630'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/providers/all',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/social-regimes',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/legal-entities/:id/social-regimes',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P1987HGFA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
        Designation: Type.Optional(Type.String({ examples: ['client pièces détachées'] })),
        End: Type.Optional(Type.String({ examples: ['20190101'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        Periodicity: Type.Optional(
          Type.Union(
            [
              Type.Literal('monthly'),
              Type.Literal('quarterly'),
              Type.Literal('half-yearly'),
              Type.Literal('annual'),
              Type.Literal('null'),
            ],
            { examples: ['monthly'] },
          ),
        ),
        Start: Type.Optional(Type.String({ examples: ['20180630'] })),
        Type: Type.Optional(
          Type.Union([Type.Literal('mandatory'), Type.Literal('optional'), Type.Literal('null')], {
            examples: ['mandatory'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/legal-entities/:id/social-regimes/all',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/loans',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/loans/all',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/call-for-document',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator('json', CallForDocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/call-for-document',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator('json', ModifyCollectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/employees',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P15HBGUFA76'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/employees',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P198JFUAFA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
        Comment: Type.Optional(Type.String({ examples: ['pieces company'] })),
        ContractType: Type.Optional(Type.String({ examples: ['01'] })),
        EmployeeNumber: Type.Optional(Type.String({ examples: ['13587FAZCD420F'] })),
        End: Type.Optional(Type.String({ examples: ['20190101'] })),
        Function: Type.Optional(Type.String({ examples: ['commercial'] })),
        Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
        Keywords: Type.Optional(
          Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
        ),
        Level: Type.Optional(
          Type.Union(
            [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
            { examples: ['confidential'] },
          ),
        ),
        PostalMail: Type.Optional(Type.Boolean({ examples: [true] })),
        SSNumber: Type.Optional(Type.String({ examples: ['1542012365985215'] })),
        Start: Type.Optional(Type.String({ examples: ['20180630'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/employees/all',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P15HBGUFA76'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/exchange',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/follow-ups',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646IFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator('json', GuestInSpaceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/guest-in-space',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator('json', ModifyInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:id/invitation',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/invitation',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ClientManagement: Type.Optional(
          Type.Union([Type.Literal('no'), Type.Literal('manager'), Type.Literal('adn')]),
        ),
        EmployeeAccess: Type.Optional(Type.Boolean({ examples: [true] })),
        Folders: Type.Optional(
          Type.Array(
            Type.Object({
              Id: Type.Optional(Type.String({ examples: ['PK8481482'] })),
              Right: Type.Optional(
                Type.Union([Type.Literal('read'), Type.Literal('write')], { examples: ['read'] }),
              ),
            }),
          ),
        ),
        GroupIds: Type.Optional(Type.Array(Type.String({ examples: [['PJFIA84', 'PHAJHFJHA']] }))),
        IsAdmin: Type.Optional(Type.Boolean({ examples: [true] })),
        Player: Type.Optional(
          Type.Union(
            [
              Type.Literal('guest'),
              Type.Literal('owner'),
              Type.Literal('manager'),
              Type.Literal('assistant'),
              Type.Literal('collaborator'),
            ],
            { examples: ['guest'] },
          ),
        ),
        PlayerEnd: Type.Optional(Type.String({ examples: ['20190601'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/spaces/:spaceId/persons/:id/invitation',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:id/invitation',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        ClientManagement: Type.Optional(
          Type.Union([Type.Literal('no'), Type.Literal('manager'), Type.Literal('adn')]),
        ),
        EmployeeAccess: Type.Optional(Type.Boolean({ examples: [true] })),
        Folders: Type.Optional(
          Type.Array(
            Type.Object({
              Id: Type.Optional(Type.String({ examples: ['PK8481482'] })),
              Right: Type.Optional(
                Type.Union([Type.Literal('read'), Type.Literal('write')], { examples: ['read'] }),
              ),
            }),
          ),
        ),
        GroupIds: Type.Optional(Type.Array(Type.String({ examples: [['PJFIA84', 'PHAJHFJHA']] }))),
        IsAdmin: Type.Optional(Type.Boolean({ examples: [true] })),
        Player: Type.Optional(
          Type.Union(
            [
              Type.Literal('guest'),
              Type.Literal('owner'),
              Type.Literal('manager'),
              Type.Literal('assistant'),
              Type.Literal('collaborator'),
            ],
            { examples: ['guest'] },
          ),
        ),
        PlayerEnd: Type.Optional(Type.String({ examples: ['20190601'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spaces/:spaceId/persons/:id/invitation/:invitationId/send',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['P198NFNIAJFAA46'] }),
        invitationId: Type.String({ examples: ['P156HUFHA476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        Contact: Type.Optional(Type.String({ examples: ['Dupond'] })),
        Message: Type.Optional(
          Type.String({ examples: ["<p> Bienvenue dans l'espace de l'envtreprise SOCIETE </p>"] }),
        ),
        Signature: Type.Optional(Type.String({ examples: ['cordialement'] })),
        Subject: Type.Optional(Type.String({ examples: ['invitation sur le coffre'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/persons/:memberId/folders/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T15646476'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        memberId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/spaces/:spaceId/persons/:memberId/folders/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ examples: ['T18784'] }),
        spaceId: Type.String({ examples: ['P156HUFHA476'] }),
        memberId: Type.String({ examples: ['P156HUFHA476'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Intersect([
        Type.Object({
          Right: Type.Optional(
            Type.Union([Type.Literal('write'), Type.Literal('read'), Type.Literal('none')], {
              examples: ['write'],
            }),
          ),
        }),
        Type.Object({
          About: Type.Optional(Type.String({ examples: ['<b> Mon premier dossier </b>'] })),
          Home: Type.Optional(Type.Boolean({ examples: ['yes'] })),
          Keywords: Type.Optional(
            Type.Array(Type.String(), { examples: [['paris', 'comptabilité']] }),
          ),
          Level: Type.Optional(
            Type.Union(
              [Type.Literal('confidential'), Type.Literal('regular'), Type.Literal('public')],
              { examples: ['confidential'] },
            ),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/providers',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    tbValidator('query', Type.Object({ WithContractingPartner: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/providers/all',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    tbValidator('query', Type.Object({ WithContractingPartner: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/search',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    tbValidator(
      'query',
      Type.Object({
        Query: Type.Optional(Type.String({ examples: ['durand'] })),
        Range: Type.Optional(Type.String({ examples: ['10-19'] })),
        QueryContext: Type.Optional(
          Type.Object({
            Class: Type.Optional(
              Type.Union(
                [Type.Literal('Folder'), Type.Literal('Document'), Type.Literal('Message')],
                { examples: ['Folder'] },
              ),
            ),
            Filters: Type.Optional(
              Type.Object({
                DocumentClass: Type.Optional(Type.String({ examples: ['payslip'] })),
                ExcludedFolders: Type.Optional(Type.Array(Type.String())),
                IncludedFolders: Type.Optional(
                  Type.Array(Type.String({ examples: [['POJFA9492']] })),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/social-regimes',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    tbValidator('query', Type.Object({ WithContractingPartner: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/social-regimes/all',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    tbValidator('query', Type.Object({ WithContractingPartner: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spaces/:spaceId/spaces-invoicings',
    tbValidator('param', Type.Object({ spaceId: Type.String({ examples: ['P156HUFHA476'] }) })),
    tbValidator(
      'query',
      Type.Object({ Date: Type.Optional(Type.String({ examples: ['20160321,null'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
