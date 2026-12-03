import { t, type UnwrapSchema } from 'elysia'

export const StaffModel = {
  getStaffQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getStaffSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postStaffSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postStaffSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Staff name' })),
    birthName: t.Optional(t.String({ description: 'Staff birth name' })),
    gender: t.Optional(t.String({ description: 'Staff gender' })),
    dateOfBirthFrom: t.Optional(t.Date({ description: 'Minimal date the staff was born' })),
    dateOfBirthTo: t.Optional(t.Date({ description: 'Maximal date the staff was born' })),
    placeOfBirth: t.Optional(t.String({ description: 'Place the staff was born' })),
    dateOfDeathFrom: t.Optional(t.Date({ description: 'Minimal date the staff died' })),
    dateOfDeathTo: t.Optional(t.Date({ description: 'Maximal date the staff died' })),
    placeOfDeath: t.Optional(t.String({ description: 'Place the staff died' })),
    artDepartment: t.Optional(
      t.BooleanString({ description: 'Whether this person should be from art department' }),
    ),
    artDirector: t.Optional(
      t.BooleanString({ description: 'Whether this person should be an art director' }),
    ),
    productionDesigner: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a production designer' }),
    ),
    cameraAndElectricalDepartment: t.Optional(
      t.BooleanString({
        description: 'Whether this person should be from camera and electrical department',
      }),
    ),
    cinematographer: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a cinematographer' }),
    ),
    castingDepartment: t.Optional(
      t.BooleanString({ description: 'Whether this person should be from casting department' }),
    ),
    costumeDepartment: t.Optional(
      t.BooleanString({ description: 'Whether this person should be from costume department' }),
    ),
    costumeDesigner: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a custume designer' }),
    ),
    director: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a director' }),
    ),
    assistantOrSecondUnitDirector: t.Optional(
      t.BooleanString({
        description: 'Whether this person should be an assistant or secound unit director director',
      }),
    ),
    exhibitAndAttractionStaff: t.Optional(
      t.BooleanString({
        description: 'Whether this person should be an exhibit and attraction staff',
      }),
    ),
    filmEditor: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a film editor' }),
    ),
    linguist: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a linguist' }),
    ),
    locationStaff: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a location staff' }),
    ),
    makeupStaff: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a make-up staff' }),
    ),
    musicDepartment: t.Optional(
      t.BooleanString({ description: 'Whether this person should be from music department' }),
    ),
    composer: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a composer' }),
    ),
    personalAssistant: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a personal assistant' }),
    ),
    producer: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a producer' }),
    ),
    productionAssociate: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a production associate' }),
    ),
    productionStaff: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a production staff' }),
    ),
    publicationStaff: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a publication staff' }),
    ),
    scienceConsultant: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a science consultant' }),
    ),
    soundDepartment: t.Optional(
      t.BooleanString({ description: 'Whether this person should be from sound department' }),
    ),
    specialAndVisualEffectsStaff: t.Optional(
      t.BooleanString({
        description: 'Whether this person should be a special and visual effects staff',
      }),
    ),
    author: t.Optional(t.BooleanString({ description: 'Whether this person should be an author' })),
    audioAuthor: t.Optional(
      t.BooleanString({ description: 'Whether this person should be an audio author' }),
    ),
    calendarArtist: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a calendar artist' }),
    ),
    comicArtist: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a comic artist' }),
    ),
    comicAuthor: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a comic author' }),
    ),
    comicColorArtist: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a comic color artist' }),
    ),
    comicInteriorArtist: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a comic interior artist' }),
    ),
    comicInkArtist: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a comic ink artist' }),
    ),
    comicPencilArtist: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a comic pencil artist' }),
    ),
    comicLetterArtist: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a comic letter artist' }),
    ),
    comicStripArtist: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a comic strip artist' }),
    ),
    gameArtist: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a game artist' }),
    ),
    gameAuthor: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a game author' }),
    ),
    novelArtist: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a novel artist' }),
    ),
    novelAuthor: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a novel author' }),
    ),
    referenceArtist: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a reference artist' }),
    ),
    referenceAuthor: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a reference author' }),
    ),
    publicationArtist: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a publication artist' }),
    ),
    publicationDesigner: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a publication designer' }),
    ),
    publicationEditor: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a publication editor' }),
    ),
    publicityArtist: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a publicity artist' }),
    ),
    cbsDigitalStaff: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a part of CBS digital staff' }),
    ),
    ilmProductionStaff: t.Optional(
      t.BooleanString({
        description: 'Whether this person should be a part of ILM production staff',
      }),
    ),
    specialFeaturesStaff: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a special features artist' }),
    ),
    storyEditor: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a story editor' }),
    ),
    studioExecutive: t.Optional(
      t.BooleanString({ description: 'Whether this person should be a studio executive' }),
    ),
    stuntDepartment: t.Optional(
      t.BooleanString({ description: 'Whether this person should be from stunt department' }),
    ),
    transportationDepartment: t.Optional(
      t.BooleanString({
        description: 'Whether this person should be from transportation department',
      }),
    ),
    videoGameProductionStaff: t.Optional(
      t.BooleanString({ description: 'Whether this person is video game production staff' }),
    ),
    writer: t.Optional(t.BooleanString({ description: 'Whether this person should be a writer' })),
  }),
} as const

export type StaffModel = { [k in keyof typeof StaffModel]: UnwrapSchema<(typeof StaffModel)[k]> }
