import { t, type UnwrapSchema } from 'elysia'

export const HubModel = {
  getHubBusinessGroupsByIdMenusParams: t.Object({ Id: t.String({ example: 'P156HUFHA476' }) }),
  getHubBusinessGroupsByIdMenusResponse200: t.Object({
    Menus: t.Optional(
      t.Array(
        t.Object({
          Class: t.Optional(t.String({ example: 'Customer' })),
          Id: t.Optional(t.String({ example: '/F/Piozhgzihgiahgoi' })),
          Name: t.Optional(t.String({ example: 'My Folder' })),
        }),
      ),
    ),
    SpaceId: t.Optional(t.String({ example: 'PFHIAH4684' })),
    SpaceName: t.Optional(t.String({ example: 'Mon entreprise' })),
  }),
  postHubDocumentsBody: t.Object({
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
    AddContractAllowed: t.Optional(t.Boolean({ example: true })),
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    File: t.Object({
      Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
      Name: t.Optional(t.String({ example: 'Mon Document' })),
    }),
    Title: t.String({ example: 'Facture décembre' }),
  }),
  postHubDocumentsResponse201: t.Object({ Id: t.Optional(t.String({ example: 'T1234' })) }),
  getHubMenusResponse200: t.Object({
    Menus: t.Optional(
      t.Array(
        t.Object({
          Class: t.Optional(t.String({ example: 'Customer' })),
          Id: t.Optional(t.String({ example: '/F/Piozhgzihgiahgoi' })),
          Name: t.Optional(t.String({ example: 'My Folder' })),
        }),
      ),
    ),
    SpaceId: t.Optional(t.String({ example: 'PFHIAH4684' })),
    SpaceName: t.Optional(t.String({ example: 'Mon entreprise' })),
  }),
  getHubMenusAllResponse200: t.Object({
    BusinessGroup: t.Optional(
      t.Object({
        Id: t.Optional(t.String({ example: 'Piozhgzihgiahgoi' })),
        Name: t.Optional(t.String({ example: 'My BusinessGroup' })),
      }),
    ),
    Menus: t.Optional(
      t.Array(
        t.Object({
          Class: t.Optional(t.String({ example: 'Customer' })),
          Id: t.Optional(t.String({ example: '/F/Piozhgzihgiahgoi' })),
          Name: t.Optional(t.String({ example: 'My Folder' })),
        }),
      ),
    ),
    SpaceId: t.Optional(t.String({ example: 'PFHIAH4684' })),
    SpaceName: t.Optional(t.String({ example: 'Mon entreprise' })),
  }),
  postHubPayslipsBody: t.Object({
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
    AddContractAllowed: t.Optional(t.Boolean({ example: true })),
    Author: t.Optional(t.String({ example: 'Antoine Dupond' })),
    Comment: t.Optional(t.String({ example: 'my document' })),
    Date: t.Optional(t.String({ example: '20161203' })),
    File: t.Object({
      Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
      Name: t.Optional(t.String({ example: 'Mon Document' })),
    }),
    Title: t.String({ example: 'Facture décembre' }),
  }),
  postHubPayslipsResponse201: t.Object({ Id: t.Optional(t.String({ example: 'T1234' })) }),
  postHubSpacesBySpaceIdDocumentsParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postHubSpacesBySpaceIdDocumentsBody: t.Object({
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
    File: t.Object({
      Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
      Name: t.Optional(t.String({ example: 'Mon Document' })),
    }),
    Title: t.String({ example: 'Facture décembre' }),
  }),
  postHubSpacesBySpaceIdDocumentsResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
  getHubSpacesBySpaceIdMenusParams: t.Object({ spaceId: t.String({ example: 'P156HUFHA476' }) }),
  getHubSpacesBySpaceIdMenusResponse200: t.Object({
    Folders: t.Optional(
      t.Array(
        t.Object({
          Id: t.Optional(t.String({ example: 'PIHDOIAH81' })),
          Name: t.Optional(t.String({ example: 'My Folder' })),
        }),
      ),
    ),
    Workbooks: t.Optional(t.Array(t.String({ example: 'customer' }))),
  }),
  postHubSpacesBySpaceIdPayslipsParams: t.Object({
    spaceId: t.String({ example: 'P156HUFHA476' }),
  }),
  postHubSpacesBySpaceIdPayslipsBody: t.Object({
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
    File: t.Object({
      Content64Encoded: t.Optional(t.String({ example: 'gjgjJ9FJA829H9HA18B' })),
      Name: t.Optional(t.String({ example: 'Mon Document' })),
    }),
    Title: t.String({ example: 'Facture décembre' }),
  }),
  postHubSpacesBySpaceIdPayslipsResponse201: t.Object({
    Id: t.Optional(t.String({ example: 'T1234' })),
  }),
} as const

export type HubModel = { [k in keyof typeof HubModel]: UnwrapSchema<(typeof HubModel)[k]> }
