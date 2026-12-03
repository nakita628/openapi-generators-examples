import { t, type UnwrapSchema } from 'elysia'

export const ProfileModel = {
  getProfileQuery: t.Object({ Contract: t.Optional(t.String({ example: 'member' })) }),
  getProfileResponse200: t.Object({
    Birth: t.Optional(
      t.Object({
        City: t.Optional(t.String({ example: 'Créteil' })),
        Country: t.Optional(t.String({ example: 'FR' })),
        Date: t.Optional(t.String({ example: '19800101' })),
        ZipCode: t.Optional(t.String({ example: '94000' })),
      }),
    ),
    BirthName: t.Optional(t.String({ example: 'Dupond' })),
    FirstName: t.Optional(t.String({ example: 'Paule' })),
    Name: t.Optional(t.String({ example: 'Durand' })),
    PrivateSpaceId: t.Optional(t.String({ example: 'PFJAOJHFA' })),
    Sex: t.Optional(t.UnionEnum(['male', 'female'], { default: undefined })),
    Status: t.Optional(
      t.UnionEnum(['validated', 'not validated'], { example: 'Person', default: undefined }),
    ),
  }),
  postProfileBody: t.Object({
    Birth: t.Optional(
      t.Object({
        City: t.Optional(t.String({ example: 'Créteil' })),
        Country: t.Optional(t.String({ example: 'FR' })),
        Date: t.Optional(t.String({ example: '19800101' })),
        ZipCode: t.Optional(t.String({ example: '94000' })),
      }),
    ),
    BirthName: t.Optional(t.String({ example: 'Dupond' })),
    Email: t.Optional(t.String({ example: 'paule@durand.fr' })),
    FirstName: t.Optional(t.String({ example: 'Paule' })),
    IDFile: t.Optional(
      t.Object({
        Content64Encoded: t.Optional(t.String({ example: 'PIHFPAH20FBIA=' })),
        Name: t.Optional(t.String({ example: 'id.png' })),
      }),
    ),
    Name: t.Optional(t.String({ example: 'Durand' })),
    Sex: t.Optional(t.UnionEnum(['male', 'female'], { default: undefined })),
  }),
  patchProfileBody: t.Object({
    Birth: t.Optional(
      t.Object({
        City: t.Optional(t.String({ example: 'Créteil' })),
        Country: t.Optional(t.String({ example: 'FR' })),
        Date: t.Optional(t.String({ example: '19800101' })),
        ZipCode: t.Optional(t.String({ example: '94000' })),
      }),
    ),
    BirthName: t.Optional(t.String({ example: 'Dupond' })),
    Email: t.Optional(t.String({ example: 'paule@durand.fr' })),
    FirstName: t.Optional(t.String({ example: 'Paule' })),
    IDFile: t.Optional(
      t.Object({
        Content64Encoded: t.Optional(t.String({ example: 'PIHFPAH20FBIA=' })),
        Name: t.Optional(t.String({ example: 'id.png' })),
      }),
    ),
    Name: t.Optional(t.String({ example: 'Durand' })),
    Sex: t.Optional(t.UnionEnum(['male', 'female'], { default: undefined })),
  }),
  patchProfileEmailBody: t.Union([
    t.Object({ Email: t.Optional(t.String({ example: 'paule@durand.fr' })) }),
    t.Object({
      Email: t.Optional(t.String({ example: 'paule@durand.fr' })),
      EmailCode: t.Optional(t.String({ example: '1256' })),
      SMSCode: t.Optional(t.String({ example: 'FAHF' })),
    }),
  ]),
  getProfileIdFileQuery: t.Object({ Contract: t.Optional(t.String({ example: 'member' })) }),
  getProfileIdFileResponse200: t.Object({
    Birth: t.Optional(
      t.Object({
        City: t.Optional(t.String({ example: 'Créteil' })),
        Country: t.Optional(t.String({ example: 'FR' })),
        Date: t.Optional(t.String({ example: '19800101' })),
        ZipCode: t.Optional(t.String({ example: '94000' })),
      }),
    ),
    BirthName: t.Optional(t.String({ example: 'Dupond' })),
    FirstName: t.Optional(t.String({ example: 'Paule' })),
    IDFile: t.Optional(
      t.Object({ Content64Encoded: t.Optional(t.String({ example: 'PKDJFAJAFA' })) }),
    ),
    Name: t.Optional(t.String({ example: 'Durand' })),
    PrivateSpaceId: t.Optional(t.String({ example: 'PFJAOJHFA' })),
    Sex: t.Optional(t.UnionEnum(['male', 'female'], { default: undefined })),
    Status: t.Optional(
      t.UnionEnum(['validated', 'not validated'], { example: 'Person', default: undefined }),
    ),
  }),
  patchProfileMobileBody: t.Union([
    t.Object({ Mobile: t.Optional(t.String({ example: 33606060606 })) }),
    t.Object({
      Mobile: t.Optional(t.String({ example: 33606060606 })),
      Password: t.Optional(t.String({ example: 'azerty' })),
      SMSCode: t.Optional(t.String({ example: 'FAHF' })),
    }),
  ]),
} as const

export type ProfileModel = {
  [k in keyof typeof ProfileModel]: UnwrapSchema<(typeof ProfileModel)[k]>
}
