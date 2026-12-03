import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AnimalHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Animal unique ID' }),
  name: Schema.String.annotate({ description: 'Animal name' }),
}).annotate({ description: 'Header animal, embedded in other objects' })

export type AnimalHeader = Schema.Schema.Type<typeof AnimalHeaderSchema>

export const AnimalBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Animal unique ID' }),
  name: Schema.String.annotate({ description: 'Animal name' }),
  earthAnimal: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an earth animal" }),
  ),
  earthInsect: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an earth insect" }),
  ),
  avian: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's an avian" })),
  canine: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a canine" })),
  feline: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a feline" })),
}).annotate({ description: 'Base animal, returned in search results' })

export type AnimalBase = Schema.Schema.Type<typeof AnimalBaseSchema>

export const AnimalFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Animal unique ID' }),
  name: Schema.String.annotate({ description: 'Animal name' }),
  earthAnimal: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an earth animal" }),
  ),
  earthInsect: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an earth insect" }),
  ),
  avian: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's an avian" })),
  canine: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a canine" })),
  feline: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a feline" })),
}).annotate({ description: 'Full animal, returned when queried using UID' })

export type AnimalFull = Schema.Schema.Type<typeof AnimalFullSchema>

export const ResponsePageSchema = Schema.Struct({
  pageNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Zero-based page number' }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Page size' }),
  ),
  numberOfElements: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Number of elements in page' }),
  ),
  totalElements: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Total elements found' }),
  ),
  totalPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Total pages found' }),
  ),
  firstPage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether it is the first page' }),
  ),
  lastPage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether it is the last page' }),
  ),
}).annotate({ description: 'Object describing response page' })

export type ResponsePage = Schema.Schema.Type<typeof ResponsePageSchema>

export const ResponseSortDirectionSchema = Schema.Literals(['ASC', 'DESC']).annotate({
  description: 'Sort direction',
})

export type ResponseSortDirection = Schema.Schema.Type<typeof ResponseSortDirectionSchema>

export const ResponseSortClauseSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Field name results are sorted by' }),
  direction: ResponseSortDirectionSchema,
  clauseOrder: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Order in which this clause was applied',
  }),
}).annotate({ description: 'Single response sort clause' })

export type ResponseSortClause = Schema.Schema.Type<typeof ResponseSortClauseSchema>

export const ResponseSortSchema = Schema.Struct({
  clauses: Schema.optionalKey(
    Schema.Array(ResponseSortClauseSchema).annotate({ description: 'List of response sort rules' }),
  ),
}).annotate({ description: 'Response sort' })

export type ResponseSort = Schema.Schema.Type<typeof ResponseSortSchema>

export const AnimalBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  animals: Schema.optionalKey(
    Schema.Array(AnimalBaseSchema).annotate({
      description: 'List of animals matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for animals search' })

export type AnimalBaseResponse = Schema.Schema.Type<typeof AnimalBaseResponseSchema>

export const AnimalFullResponseSchema = Schema.Struct({
  animal: Schema.optionalKey(AnimalFullSchema),
}).annotate({ description: 'Response object for single animal query' })

export type AnimalFullResponse = Schema.Schema.Type<typeof AnimalFullResponseSchema>

export const AstronomicalObjectHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: "Astronomical object's unique ID" }),
  name: Schema.String.annotate({ description: 'Astronomical object name' }),
}).annotate({ description: 'Header astronomical object, embedded in other objects' })

export type AstronomicalObjectHeader = Schema.Schema.Type<typeof AstronomicalObjectHeaderSchema>

export const AstronomicalObjectTypeSchema = Schema.Literals([
  'PLANET',
  'D_CLASS_PLANET',
  'H_CLASS_PLANET',
  'GAS_GIANT_PLANET',
  'K_CLASS_PLANET',
  'L_CLASS_PLANET',
  'M_CLASS_PLANET',
  'Y_CLASS_PLANET',
  'ROGUE_PLANET',
  'ARTIFICIAL_PLANET',
  'ASTEROID',
  'ASTEROIDAL_MOON',
  'ASTEROID_BELT',
  'CLUSTER',
  'COMET',
  'CONSTELLATION',
  'GALAXY',
  'MOON',
  'M_CLASS_MOON',
  'NEBULA',
  'PLANETOID',
  'D_CLASS_PLANETOID',
  'QUASAR',
  'STAR',
  'STAR_SYSTEM',
  'SECTOR',
  'REGION',
]).annotate({ description: 'Astronomical object type' })

export type AstronomicalObjectType = Schema.Schema.Type<typeof AstronomicalObjectTypeSchema>

export const AstronomicalObjectBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: "Astronomical object's unique ID" }),
  name: Schema.String.annotate({ description: 'Astronomical object name' }),
  astronomicalObjectType: AstronomicalObjectTypeSchema,
  location: Schema.optionalKey(AstronomicalObjectHeaderSchema),
}).annotate({ description: 'Base astronomical object, returned in search results' })

export type AstronomicalObjectBase = Schema.Schema.Type<typeof AstronomicalObjectBaseSchema>

export const AstronomicalObjectFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: "Astronomical object's unique ID" }),
  name: Schema.String.annotate({ description: 'Astronomical object name' }),
  astronomicalObjectType: AstronomicalObjectTypeSchema,
  location: Schema.optionalKey(AstronomicalObjectBaseSchema),
  astronomicalObjects: Schema.optionalKey(
    Schema.Array(AstronomicalObjectBaseSchema).annotate({
      description:
        'Astronomical objects located in this astronomical object, like planets in a star system',
    }),
  ),
}).annotate({ description: 'Full astronomical object, returned when queried using UID' })

export type AstronomicalObjectFull = Schema.Schema.Type<typeof AstronomicalObjectFullSchema>

export const AstronomicalObjectBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  astronomicalObjects: Schema.optionalKey(
    Schema.Array(AstronomicalObjectBaseSchema).annotate({
      description: 'List of astronomical objects matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for astronomical objects search' })

export type AstronomicalObjectBaseResponse = Schema.Schema.Type<
  typeof AstronomicalObjectBaseResponseSchema
>

export const AstronomicalObjectFullResponseSchema = Schema.Struct({
  astronomicalObject: Schema.optionalKey(AstronomicalObjectFullSchema),
}).annotate({ description: 'Response object for single astronomical object query' })

export type AstronomicalObjectFullResponse = Schema.Schema.Type<
  typeof AstronomicalObjectFullResponseSchema
>

export const BloodTypeSchema = Schema.Literals(['B_NEGATIVE', 'O_NEGATIVE', 'T_NEGATIVE']).annotate(
  { description: 'Blood type' },
)

export type BloodType = Schema.Schema.Type<typeof BloodTypeSchema>

export const BookHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Book unique ID' }),
  title: Schema.String.annotate({ description: 'Book title' }),
}).annotate({ description: 'Header book, embedded in other objects' })

export type BookHeader = Schema.Schema.Type<typeof BookHeaderSchema>

export const BookBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Book unique ID' }),
  title: Schema.String.annotate({ description: 'Book title' }),
  publishedYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Year the book was published' }),
  ),
  publishedMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Month the book was published' }),
  ),
  publishedDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Day the book was published' }),
  ),
  numberOfPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of pages' }),
  ),
  stardateFrom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Starting stardate of book story' }),
  ),
  stardateTo: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Ending stardate of book story' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Starting year of book story' }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Ending year of book story' }),
  ),
  novel: Schema.Boolean.annotate({ description: "Whether it's a novel" }),
  referenceBook: Schema.Boolean.annotate({ description: "Whether it's a reference book" }),
  biographyBook: Schema.Boolean.annotate({ description: "Whether it's a biography book" }),
  rolePlayingBook: Schema.Boolean.annotate({ description: "Whether it's a role playing book" }),
  eBook: Schema.Boolean.annotate({ description: "Whether it's an eBook" }),
  anthology: Schema.Boolean.annotate({ description: "Whether it's an anthology" }),
  novelization: Schema.Boolean.annotate({ description: "Whether it's a novelization" }),
  audiobook: Schema.Boolean.annotate({
    description:
      "Whether it's an audiobook, or has been release as an audiobook in addition to other form",
  }),
  audiobookAbridged: Schema.Boolean.annotate({
    description: "If it's an audiobook, whether it's been abridged",
  }),
  audiobookPublishedYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year the audiobook was published',
    }),
  ),
  audiobookPublishedMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month the audiobook was published',
    }),
  ),
  audiobookPublishedDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Day the audiobook was published',
    }),
  ),
  audiobookRunTime: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Audiobook run time, in minutes' }),
  ),
  productionNumber: Schema.optionalKey(
    Schema.String.annotate({ description: "Book's production number" }),
  ),
}).annotate({ description: 'Base book, returned in search results' })

export type BookBase = Schema.Schema.Type<typeof BookBaseSchema>

export const BookSeriesBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Book series unique ID' }),
  title: Schema.String.annotate({ description: 'Book series title' }),
  publishedYearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year from which the book series was published',
    }),
  ),
  publishedMonthFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month from which the book series was published',
    }),
  ),
  publishedYearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year to which the book series was published',
    }),
  ),
  publishedMonthTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month to which the book series was published',
    }),
  ),
  numberOfBooks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of pages' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Starting year of book series stories',
    }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Ending year of book series stories',
    }),
  ),
  miniseries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a miniseries" }),
  ),
  eBookSeries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a e-book series" }),
  ),
}).annotate({ description: 'Base book series, returned in search results' })

export type BookSeriesBase = Schema.Schema.Type<typeof BookSeriesBaseSchema>

export const GenderSchema = Schema.Literals(['F', 'M']).annotate({ description: 'Gender' })

export type Gender = Schema.Schema.Type<typeof GenderSchema>

export const StaffBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Staff unique ID' }),
  name: Schema.String.annotate({ description: 'Staff name' }),
  birthName: Schema.optionalKey(Schema.String.annotate({ description: 'Staff birth name' })),
  gender: Schema.optionalKey(GenderSchema),
  dateOfBirth: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date the staff was born' }),
  ),
  placeOfBirth: Schema.optionalKey(
    Schema.String.annotate({ description: 'Place the staff was born' }),
  ),
  dateOfDeath: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date the staff died' }),
  ),
  placeOfDeath: Schema.optionalKey(Schema.String.annotate({ description: 'Place the staff died' })),
  artDepartment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person if from art department' }),
  ),
  artDirector: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is an art director' }),
  ),
  productionDesigner: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a production designer' }),
  ),
  cameraAndElectricalDepartment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this person is from camera and electrical department',
    }),
  ),
  cinematographer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a cinematographer' }),
  ),
  castingDepartment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is from casting department' }),
  ),
  costumeDepartment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is from costume department' }),
  ),
  costumeDesigner: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a custume designer' }),
  ),
  director: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a director' }),
  ),
  assistantOrSecondUnitDirector: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this person is an assistant or secound unit director director',
    }),
  ),
  exhibitAndAttractionStaff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this person is an exhibit and tttraction staff',
    }),
  ),
  filmEditor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a film editor' }),
  ),
  linguist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a linguist' }),
  ),
  locationStaff: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a location staff' }),
  ),
  makeupStaff: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a make-up staff' }),
  ),
  musicDepartment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is from music department' }),
  ),
  composer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a composer' }),
  ),
  personalAssistant: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a personal assistant' }),
  ),
  producer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a producer' }),
  ),
  productionAssociate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a production associate' }),
  ),
  productionStaff: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a production staff' }),
  ),
  publicationStaff: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a publication staff' }),
  ),
  scienceConsultant: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a science consultant' }),
  ),
  soundDepartment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is from sound department' }),
  ),
  specialAndVisualEffectsStaff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this person is a special and visual effects staff',
    }),
  ),
  author: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is an author' }),
  ),
  audioAuthor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is an audio author' }),
  ),
  calendarArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a calendar artist' }),
  ),
  comicArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a comic artist' }),
  ),
  comicAuthor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a comic author' }),
  ),
  comicColorArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a comic color artist' }),
  ),
  comicInteriorArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a comic interior artist' }),
  ),
  comicInkArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a comic ink artist' }),
  ),
  comicPencilArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a comic pencil artist' }),
  ),
  comicLetterArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a comic letter artist' }),
  ),
  comicStripArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a comic strip artist' }),
  ),
  gameArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a game artist' }),
  ),
  gameAuthor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a game author' }),
  ),
  novelArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a novel artist' }),
  ),
  novelAuthor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a novel author' }),
  ),
  referenceArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a reference artist' }),
  ),
  referenceAuthor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a reference author' }),
  ),
  publicationArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a publication artist' }),
  ),
  publicationDesigner: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a publication designer' }),
  ),
  publicationEditor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a publication editor' }),
  ),
  publicityArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a publication artist' }),
  ),
  cbsDigitalStaff: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a part of CBS digital staff' }),
  ),
  ilmProductionStaff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this person is a part of ILM production staff',
    }),
  ),
  specialFeaturesStaff: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a special features artist' }),
  ),
  storyEditor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a story editor' }),
  ),
  studioExecutive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a studio executive' }),
  ),
  stuntDepartment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is from stunt department' }),
  ),
  transportationDepartment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this person is from transportation department',
    }),
  ),
  videoGameProductionStaff: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is video game production staff' }),
  ),
  writer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a writer' }),
  ),
}).annotate({ description: 'Base staff, returned in search results' })

export type StaffBase = Schema.Schema.Type<typeof StaffBaseSchema>

export const CompanyBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Company unique ID' }),
  name: Schema.String.annotate({ description: 'Company name' }),
  broadcaster: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a broadcaster" }),
  ),
  collectibleCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a collectible company" }),
  ),
  conglomerate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a conglomerate" }),
  ),
  digitalVisualEffectsCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a digital visual effects company" }),
  ),
  distributor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a distributor" }),
  ),
  gameCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a game company" }),
  ),
  filmEquipmentCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a film equipment company" }),
  ),
  makeUpEffectsStudio: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a make-up effects studio" }),
  ),
  mattePaintingCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a matte painting company" }),
  ),
  modelAndMiniatureEffectsCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a model and miniature effects company" }),
  ),
  postProductionCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a post-production company" }),
  ),
  productionCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a production company" }),
  ),
  propCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a prop company" }),
  ),
  recordLabel: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a record label" }),
  ),
  specialEffectsCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a special effects company" }),
  ),
  tvAndFilmProductionCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a TV and film production company" }),
  ),
  videoGameCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a video game company" }),
  ),
}).annotate({ description: 'Base company, returned in search results' })

export type CompanyBase = Schema.Schema.Type<typeof CompanyBaseSchema>

export const MaritalStatusSchema = Schema.Literals([
  'SINGLE',
  'ENGAGED',
  'MARRIED',
  'DIVORCED',
  'REMARRIED',
  'SEPARATED',
  'WIDOWED',
  'CAPTAINS_WOMAN',
]).annotate({ description: 'Marital status' })

export type MaritalStatus = Schema.Schema.Type<typeof MaritalStatusSchema>

export const CharacterBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Character unique ID' }),
  name: Schema.String.annotate({ description: 'Character name' }),
  gender: Schema.optionalKey(GenderSchema),
  yearOfBirth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Year the character was born' }),
  ),
  monthOfBirth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Month the character was born' }),
  ),
  dayOfBirth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Day the character was born' }),
  ),
  placeOfBirth: Schema.optionalKey(Schema.String.annotate({ description: 'Place of birth' })),
  yearOfDeath: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Year the character died' }),
  ),
  monthOfDeath: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Month the character died' }),
  ),
  dayOfDeath: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Day the character died' }),
  ),
  placeOfDeath: Schema.optionalKey(Schema.String.annotate({ description: 'Place of death' })),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Height in centimeters' }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Weight in kilograms' }),
  ),
  deceased: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this character is deceased' }),
  ),
  bloodType: Schema.optionalKey(BloodTypeSchema),
  maritalStatus: Schema.optionalKey(MaritalStatusSchema),
  serialNumber: Schema.optionalKey(Schema.String.annotate({ description: 'Serial number' })),
  hologramActivationDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hologram activation date' }),
  ),
  hologramStatus: Schema.optionalKey(Schema.String.annotate({ description: 'Hologram status' })),
  hologramDateStatus: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hologram date status' }),
  ),
  hologram: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this character is a hologram' }),
  ),
  fictionalCharacter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this character is a fictional character (from universe point of view)',
    }),
  ),
  mirror: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this character is from mirror universe' }),
  ),
  alternateReality: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this character is from alternate reality' }),
  ),
}).annotate({ description: 'Base character, returned in search results' })

export type CharacterBase = Schema.Schema.Type<typeof CharacterBaseSchema>

export const ReferenceTypeSchema = Schema.Literals(['ASIN', 'ISBN']).annotate({
  description: 'Reference type',
})

export type ReferenceType = Schema.Schema.Type<typeof ReferenceTypeSchema>

export const ReferenceSchema = Schema.Struct({
  uid: Schema.optionalKey(Schema.String.annotate({ description: 'Reference unique ID' })),
  referenceType: Schema.optionalKey(ReferenceTypeSchema),
  referenceNumber: Schema.optionalKey(Schema.String.annotate({ description: 'Reference number' })),
}).annotate({ description: 'Reference of book, comics, video release, etc.' })

export type Reference = Schema.Schema.Type<typeof ReferenceSchema>

export const BookCollectionBaseSchema = Schema.Struct({
  uid: Schema.optionalKey(Schema.String.annotate({ description: 'Book collection unique ID' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Book collection title' })),
  publishedYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year the book collection was published',
    }),
  ),
  publishedMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month the book collection was published',
    }),
  ),
  publishedDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Day the book collection was published',
    }),
  ),
  numberOfPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of pages' }),
  ),
  stardateFrom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Starting stardate of book collection stories' }),
  ),
  stardateTo: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Ending stardate of book collection stories' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Starting year of book collection stories',
    }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Ending year of book collection stories',
    }),
  ),
}).annotate({ description: 'Base book collection, returned in search results' })

export type BookCollectionBase = Schema.Schema.Type<typeof BookCollectionBaseSchema>

export const BookFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Book unique ID' }),
  title: Schema.String.annotate({ description: 'Book title' }),
  publishedYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Year the book was published' }),
  ),
  publishedMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Month the book was published' }),
  ),
  publishedDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Day the book was published' }),
  ),
  numberOfPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of pages' }),
  ),
  stardateFrom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Starting stardate of book story' }),
  ),
  stardateTo: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Ending stardate of book story' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Starting year of book story' }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Ending year of book story' }),
  ),
  novel: Schema.Boolean.annotate({ description: "Whether it's a novel" }),
  referenceBook: Schema.Boolean.annotate({ description: "Whether it's a reference book" }),
  biographyBook: Schema.Boolean.annotate({ description: "Whether it's a biography book" }),
  rolePlayingBook: Schema.Boolean.annotate({ description: "Whether it's a role playing book" }),
  eBook: Schema.Boolean.annotate({ description: "Whether it's an e-book" }),
  anthology: Schema.Boolean.annotate({ description: "Whether it's an anthology" }),
  novelization: Schema.Boolean.annotate({ description: "Whether it's a novelization" }),
  audiobook: Schema.Boolean.annotate({
    description:
      "Whether it's an audiobook, or has been release as an audiobook in addition to other form",
  }),
  audiobookAbridged: Schema.Boolean.annotate({
    description: "If it's an audiobook, whether it's been abridged",
  }),
  audiobookPublishedYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year the audiobook was published',
    }),
  ),
  audiobookPublishedMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month the audiobook was published',
    }),
  ),
  audiobookPublishedDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Day the audiobook was published',
    }),
  ),
  audiobookRunTime: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Audiobook run time, in minutes' }),
  ),
  productionNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Book production number' }),
  ),
  bookSeries: Schema.optionalKey(
    Schema.Array(BookSeriesBaseSchema).annotate({
      description: 'Book series this book is included in',
    }),
  ),
  authors: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({ description: 'Authors of the book' }),
  ),
  artists: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({ description: 'Artists involved in the book' }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({ description: 'Editors involved in the book' }),
  ),
  audiobookNarrators: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({ description: 'Audiobook narrators' }),
  ),
  publishers: Schema.optionalKey(
    Schema.Array(CompanyBaseSchema).annotate({ description: 'Book publishers' }),
  ),
  audiobookPublishers: Schema.optionalKey(
    Schema.Array(CompanyBaseSchema).annotate({ description: 'Audiobook publishers' }),
  ),
  characters: Schema.optionalKey(
    Schema.Array(CharacterBaseSchema).annotate({ description: 'Characters appearing the book' }),
  ),
  references: Schema.optionalKey(
    Schema.Array(ReferenceSchema).annotate({ description: 'References' }),
  ),
  audiobookReferences: Schema.optionalKey(
    Schema.Array(ReferenceSchema).annotate({ description: 'Audiobook references' }),
  ),
  bookCollections: Schema.optionalKey(
    Schema.Array(BookCollectionBaseSchema).annotate({
      description: 'Book collections this book is included in',
    }),
  ),
}).annotate({ description: 'Full book, returned when queried using UID' })

export type BookFull = Schema.Schema.Type<typeof BookFullSchema>

export const BookBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  books: Schema.optionalKey(
    Schema.Array(BookBaseSchema).annotate({ description: 'List of books matching given criteria' }),
  ),
}).annotate({ description: 'Response object for books search' })

export type BookBaseResponse = Schema.Schema.Type<typeof BookBaseResponseSchema>

export const BookFullResponseSchema = Schema.Struct({
  book: Schema.optionalKey(BookFullSchema),
}).annotate({ description: 'Response object for single book query' })

export type BookFullResponse = Schema.Schema.Type<typeof BookFullResponseSchema>

export const BookCollectionHeaderSchema = Schema.Struct({
  uid: Schema.optionalKey(Schema.String.annotate({ description: 'Book collection unique ID' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Book collection title' })),
}).annotate({ description: 'Header book collection, embedded in other objects' })

export type BookCollectionHeader = Schema.Schema.Type<typeof BookCollectionHeaderSchema>

export const BookCollectionFullSchema = Schema.Struct({
  uid: Schema.optionalKey(Schema.String.annotate({ description: 'Book collection unique ID' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Book collection title' })),
  publishedYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year the book collection was published',
    }),
  ),
  publishedMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month the book collection was published',
    }),
  ),
  publishedDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Day the book collection was published',
    }),
  ),
  numberOfPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of pages' }),
  ),
  stardateFrom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Starting stardate of book collection stories' }),
  ),
  stardateTo: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Ending stardate of book collection stories' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Starting year of book collection stories',
    }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Ending year of book collection stories',
    }),
  ),
  bookSeries: Schema.optionalKey(
    Schema.Array(BookSeriesBaseSchema).annotate({
      description: 'Book series this book collection is included in',
    }),
  ),
  authors: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({ description: 'Authors of the book collection' }),
  ),
  artists: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({
      description: 'Artists involved in the book collection',
    }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({
      description: 'Editors involved in the book collection',
    }),
  ),
  publishers: Schema.optionalKey(
    Schema.Array(CompanyBaseSchema).annotate({ description: 'Book collection publishers' }),
  ),
  characters: Schema.optionalKey(
    Schema.Array(CharacterBaseSchema).annotate({
      description: 'Characters appearing in the book collection',
    }),
  ),
  references: Schema.optionalKey(
    Schema.Array(ReferenceSchema).annotate({ description: 'References' }),
  ),
  books: Schema.optionalKey(
    Schema.Array(BookBaseSchema).annotate({
      description: 'Books included in this book collection',
    }),
  ),
}).annotate({ description: 'Full book collection, returned when queried using UID' })

export type BookCollectionFull = Schema.Schema.Type<typeof BookCollectionFullSchema>

export const BookCollectionBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  bookCollections: Schema.optionalKey(
    Schema.Array(BookCollectionBaseSchema).annotate({
      description: 'List of book collections matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for book collections search' })

export type BookCollectionBaseResponse = Schema.Schema.Type<typeof BookCollectionBaseResponseSchema>

export const BookCollectionFullResponseSchema = Schema.Struct({
  bookCollection: Schema.optionalKey(BookCollectionFullSchema),
}).annotate({ description: 'Response object for single book collection query' })

export type BookCollectionFullResponse = Schema.Schema.Type<typeof BookCollectionFullResponseSchema>

export const BookSeriesHeaderSchema = Schema.Struct({
  uid: Schema.optionalKey(Schema.String.annotate({ description: 'Book series unique ID' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Book series title' })),
}).annotate({ description: 'Header book series, embedded in other objects' })

export type BookSeriesHeader = Schema.Schema.Type<typeof BookSeriesHeaderSchema>

export const BookSeriesFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Book series unique ID' }),
  title: Schema.String.annotate({ description: 'Book series title' }),
  publishedYearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year from which the book series was published',
    }),
  ),
  publishedMonthFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month from which the book series was published',
    }),
  ),
  publishedYearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year to which the book series was published',
    }),
  ),
  publishedMonthTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month to which the book series was published',
    }),
  ),
  numberOfBooks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of books in book series' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Starting year of book series stories',
    }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Ending year of book series stories',
    }),
  ),
  miniseries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a miniseries" }),
  ),
  eBookSeries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a e-book series" }),
  ),
  parentSeries: Schema.optionalKey(
    Schema.Array(BookSeriesBaseSchema).annotate({
      description: 'Book series this book series is included in',
    }),
  ),
  childSeries: Schema.optionalKey(
    Schema.Array(BookSeriesBaseSchema).annotate({
      description: 'Child book series included in this book series',
    }),
  ),
  publishers: Schema.optionalKey(
    Schema.Array(CompanyBaseSchema).annotate({
      description: 'Companies that published this book series',
    }),
  ),
  books: Schema.optionalKey(
    Schema.Array(BookBaseSchema).annotate({ description: 'Books included in this book series' }),
  ),
}).annotate({ description: 'Full book series, returned when queried using UID' })

export type BookSeriesFull = Schema.Schema.Type<typeof BookSeriesFullSchema>

export const BookSeriesBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  bookSeries: Schema.optionalKey(
    Schema.Array(BookSeriesBaseSchema).annotate({
      description: 'List of book series matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for book series search' })

export type BookSeriesBaseResponse = Schema.Schema.Type<typeof BookSeriesBaseResponseSchema>

export const BookSeriesFullResponseSchema = Schema.Struct({
  bookSeries: Schema.optionalKey(BookSeriesFullSchema),
}).annotate({ description: 'Response object for single book series query' })

export type BookSeriesFullResponse = Schema.Schema.Type<typeof BookSeriesFullResponseSchema>

export const CharacterHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Character unique ID' }),
  name: Schema.String.annotate({ description: 'Character name' }),
}).annotate({ description: 'Header character, embedded in other objects' })

export type CharacterHeader = Schema.Schema.Type<typeof CharacterHeaderSchema>

export const PerformerBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Performer unique ID' }),
  name: Schema.String.annotate({ description: 'Performer name' }),
  birthName: Schema.optionalKey(Schema.String.annotate({ description: 'Performer birth name' })),
  gender: Schema.optionalKey(GenderSchema),
  dateOfBirth: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date the performer was born' }),
  ),
  placeOfBirth: Schema.optionalKey(
    Schema.String.annotate({ description: 'Place the performer was born' }),
  ),
  dateOfDeath: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date the performer died' }),
  ),
  placeOfDeath: Schema.optionalKey(
    Schema.String.annotate({ description: 'Place the performer died' }),
  ),
  animalPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an animal performer" }),
  ),
  disPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether it's a performer that appeared in Star Trek: Discovery",
    }),
  ),
  ds9Performer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether it's a performer that appeared in Star Trek: Deep Space Nine",
    }),
  ),
  entPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether it's a performer that appeared in Star Trek: Enterprise",
    }),
  ),
  filmPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether it's a performer that appeared in a Star Trek movie",
    }),
  ),
  standInPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a stand-in performer" }),
  ),
  stuntPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a stunt performer" }),
  ),
  tasPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether it's a performer that appeared in Star Trek: The Animated Series",
    }),
  ),
  tngPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether it's a performer that appeared in Star Trek: The Next Generation",
    }),
  ),
  tosPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether it's a performer that appeared in Star Trek: The Original Series",
    }),
  ),
  videoGamePerformer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a video game performer" }),
  ),
  voicePerformer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a voice performer" }),
  ),
  voyPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether it's a performer that appeared in Star Trek: Voyager",
    }),
  ),
}).annotate({ description: 'Base performer, returned in search results' })

export type PerformerBase = Schema.Schema.Type<typeof PerformerBaseSchema>

export const SeriesHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Series unique ID' }),
  title: Schema.String.annotate({ description: 'Series title' }),
}).annotate({ description: 'Header series, embedded in other objects' })

export type SeriesHeader = Schema.Schema.Type<typeof SeriesHeaderSchema>

export const SeasonHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Season unique ID' }),
  title: Schema.String.annotate({ description: 'Season title' }),
}).annotate({ description: 'Header season, embedded in other objects' })

export type SeasonHeader = Schema.Schema.Type<typeof SeasonHeaderSchema>

export const EpisodeBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Episode unique ID' }),
  title: Schema.String.annotate({ description: 'Episode title' }),
  titleGerman: Schema.optionalKey(
    Schema.String.annotate({ description: 'Episode title in German' }),
  ),
  titleItalian: Schema.optionalKey(
    Schema.String.annotate({ description: 'Episode title in Italian' }),
  ),
  titleJapanese: Schema.optionalKey(
    Schema.String.annotate({ description: 'Episode title in Japanese' }),
  ),
  series: Schema.optionalKey(SeriesHeaderSchema),
  season: Schema.optionalKey(SeasonHeaderSchema),
  seasonNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Season number' }),
  ),
  episodeNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Episode number in season' }),
  ),
  productionSerialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Production serial number' }),
  ),
  featureLength: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a feature length episode" }),
  ),
  stardateFrom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Starting stardate of episode story' }),
  ),
  stardateTo: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Ending stardate of episode story' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Starting year of episode story' }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Ending year of episode story' }),
  ),
  usAirDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date the episode was first aired in the United States' }),
  ),
  finalScriptDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date the episode script was completed' }),
  ),
}).annotate({ description: 'Base episode, returned in search results' })

export type EpisodeBase = Schema.Schema.Type<typeof EpisodeBaseSchema>

export const StaffHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Staff unique ID' }),
  name: Schema.String.annotate({ description: 'Staff name' }),
}).annotate({ description: 'Header staff, embedded in other objects' })

export type StaffHeader = Schema.Schema.Type<typeof StaffHeaderSchema>

export const MovieBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Movie unique ID' }),
  title: Schema.String.annotate({ description: 'Movie title' }),
  mainDirector: Schema.optionalKey(StaffHeaderSchema),
  titleBulgarian: Schema.optionalKey(
    Schema.String.annotate({ description: 'Movie title in Bulgarian' }),
  ),
  titleCatalan: Schema.optionalKey(
    Schema.String.annotate({ description: 'Movie title in Catalan' }),
  ),
  titleChineseTraditional: Schema.optionalKey(
    Schema.String.annotate({ description: 'Movie title in Chinese traditional' }),
  ),
  titleGerman: Schema.optionalKey(Schema.String.annotate({ description: 'Movie title in German' })),
  titleItalian: Schema.optionalKey(
    Schema.String.annotate({ description: 'Movie title in Italian' }),
  ),
  titleJapanese: Schema.optionalKey(
    Schema.String.annotate({ description: 'Movie title in Japanese' }),
  ),
  titlePolish: Schema.optionalKey(Schema.String.annotate({ description: 'Movie title in Polish' })),
  titleRussian: Schema.optionalKey(
    Schema.String.annotate({ description: 'Movie title in Russian' }),
  ),
  titleSerbian: Schema.optionalKey(
    Schema.String.annotate({ description: 'Movie title in Serbian' }),
  ),
  titleSpanish: Schema.optionalKey(
    Schema.String.annotate({ description: 'Movie title in Spanish' }),
  ),
  stardateFrom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Starting stardate of movie story' }),
  ),
  stardateTo: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Ending stardate of movie story' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Starting year of movie story' }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Ending year of movie story' }),
  ),
  usReleaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date the movie was first released in the United States' }),
  ),
}).annotate({ description: 'Base movie, returned in search results' })

export type MovieBase = Schema.Schema.Type<typeof MovieBaseSchema>

export const CharacterSpeciesSchema = Schema.Struct({
  uid: Schema.optionalKey(Schema.String.annotate({ description: 'Entity unique ID' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Species name' })),
  numerator: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Numerator' }),
  ),
  denominator: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Denominator' }),
  ),
}).annotate({ description: 'Species a character belongs to' })

export type CharacterSpecies = Schema.Schema.Type<typeof CharacterSpeciesSchema>

export const CharacterRelationSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Relation type' })),
  source: Schema.optionalKey(CharacterHeaderSchema),
  target: Schema.optionalKey(CharacterHeaderSchema),
}).annotate({ description: 'Relation between characters' })

export type CharacterRelation = Schema.Schema.Type<typeof CharacterRelationSchema>

export const TitleBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Title unique ID' }),
  name: Schema.String.annotate({ description: 'Title name' }),
  militaryRank: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a military rank" }),
  ),
  fleetRank: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a fleet rank" }),
  ),
  religiousTitle: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a religious title" }),
  ),
  position: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a position" })),
  mirror: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this title is from mirror universe' }),
  ),
}).annotate({ description: 'Base title, returned in search results' })

export type TitleBase = Schema.Schema.Type<typeof TitleBaseSchema>

export const OccupationBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Occupation unique ID' }),
  name: Schema.String.annotate({ description: 'Occupation name' }),
  legalOccupation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a legal occupation" }),
  ),
  medicalOccupation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a medical occupation" }),
  ),
  scientificOccupation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a scientific occupation" }),
  ),
}).annotate({ description: 'Base occupations, returned in search results' })

export type OccupationBase = Schema.Schema.Type<typeof OccupationBaseSchema>

export const OrganizationBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Organization unique ID' }),
  name: Schema.String.annotate({ description: 'Organization name' }),
  government: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a government" }),
  ),
  intergovernmentalOrganization: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an intergovernmental organization" }),
  ),
  researchOrganization: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a research organization" }),
  ),
  sportOrganization: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a sport organization" }),
  ),
  medicalOrganization: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a medical organization" }),
  ),
  militaryOrganization: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a military organization" }),
  ),
  militaryUnit: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a military unit" }),
  ),
  governmentAgency: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a government agency" }),
  ),
  lawEnforcementAgency: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a law enforcement agency" }),
  ),
  prisonOrPenalColony: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a prison or penal colony" }),
  ),
  mirror: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this organization is from mirror universe' }),
  ),
  alternateReality: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this location is from alternate reality' }),
  ),
}).annotate({ description: 'Base organization, returned in search results' })

export type OrganizationBase = Schema.Schema.Type<typeof OrganizationBaseSchema>

export const CharacterFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Character unique ID' }),
  name: Schema.String.annotate({ description: 'Character name' }),
  gender: Schema.optionalKey(GenderSchema),
  yearOfBirth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Year the character was born' }),
  ),
  monthOfBirth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Month the character was born' }),
  ),
  dayOfBirth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Day the character was born' }),
  ),
  placeOfBirth: Schema.optionalKey(Schema.String.annotate({ description: 'Place of birth' })),
  yearOfDeath: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Year the character died' }),
  ),
  monthOfDeath: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Month the character died' }),
  ),
  dayOfDeath: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Day the character died' }),
  ),
  placeOfDeath: Schema.optionalKey(Schema.String.annotate({ description: 'Place of death' })),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Height in centimeters' }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Weight in kilograms' }),
  ),
  deceased: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this character is deceased' }),
  ),
  bloodType: Schema.optionalKey(BloodTypeSchema),
  maritalStatus: Schema.optionalKey(MaritalStatusSchema),
  serialNumber: Schema.optionalKey(Schema.String.annotate({ description: 'Serial number' })),
  hologramActivationDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hologram activation date' }),
  ),
  hologramStatus: Schema.optionalKey(Schema.String.annotate({ description: 'Hologram status' })),
  hologramDateStatus: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hologram date status' }),
  ),
  hologram: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this character is a hologram' }),
  ),
  fictionalCharacter: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this character is a fictional character (from universe point of view)',
    }),
  ),
  mirror: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this character is from mirror universe' }),
  ),
  alternateReality: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this character is from alternate reality' }),
  ),
  performers: Schema.optionalKey(
    Schema.Array(PerformerBaseSchema).annotate({
      description: 'Performers who played this character',
    }),
  ),
  episodes: Schema.optionalKey(
    Schema.Array(EpisodeBaseSchema).annotate({
      description: 'Episodes in which this character appeared',
    }),
  ),
  movies: Schema.optionalKey(
    Schema.Array(MovieBaseSchema).annotate({
      description: 'Movies in which this character appeared',
    }),
  ),
  characterSpecies: Schema.optionalKey(
    Schema.Array(CharacterSpeciesSchema).annotate({
      description: 'Species this character belongs to',
    }),
  ),
  characterRelations: Schema.optionalKey(
    Schema.Array(CharacterRelationSchema).annotate({
      description: 'Relations with other characters',
    }),
  ),
  titles: Schema.optionalKey(
    Schema.Array(TitleBaseSchema).annotate({ description: 'Titles this character holds' }),
  ),
  occupations: Schema.optionalKey(
    Schema.Array(OccupationBaseSchema).annotate({ description: 'Occupations of this character' }),
  ),
  organizations: Schema.optionalKey(
    Schema.Array(OrganizationBaseSchema).annotate({
      description: 'Organizations this character has affiliation with',
    }),
  ),
}).annotate({ description: 'Full character, returned when queried using UID' })

export type CharacterFull = Schema.Schema.Type<typeof CharacterFullSchema>

export const CharacterBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  characters: Schema.optionalKey(
    Schema.Array(CharacterBaseSchema).annotate({
      description: 'List of characters matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for characters search' })

export type CharacterBaseResponse = Schema.Schema.Type<typeof CharacterBaseResponseSchema>

export const CharacterFullResponseSchema = Schema.Struct({
  character: Schema.optionalKey(CharacterFullSchema),
}).annotate({ description: 'Response object for single character query' })

export type CharacterFullResponse = Schema.Schema.Type<typeof CharacterFullResponseSchema>

export const ComicsHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Comics unique ID' }),
  title: Schema.String.annotate({ description: 'Comics title' }),
}).annotate({ description: 'Header comics, embedded in other objects' })

export type ComicsHeader = Schema.Schema.Type<typeof ComicsHeaderSchema>

export const ComicsBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Comics unique ID' }),
  title: Schema.String.annotate({ description: 'Comics title' }),
  publishedYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Year the comics was published' }),
  ),
  publishedMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Month the comics was published' }),
  ),
  publishedDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Day the comics was published' }),
  ),
  coverYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cover publication year' }),
  ),
  coverMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cover publication month' }),
  ),
  coverDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cover publication day' }),
  ),
  numberOfPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of pages' }),
  ),
  stardateFrom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Starting stardate of comic story' }),
  ),
  stardateTo: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Ending stardate of comic story' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Starting year of comic story' }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Ending year of comic story' }),
  ),
  photonovel: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a photonovel" }),
  ),
  adaptation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an adaptation of an episode or a movie" }),
  ),
}).annotate({ description: 'Base comics, returned in search results' })

export type ComicsBase = Schema.Schema.Type<typeof ComicsBaseSchema>

export const ComicSeriesBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Comic series unique ID' }),
  title: Schema.String.annotate({ description: 'Comic series title' }),
  publishedYearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year from which the comic series was published',
    }),
  ),
  publishedMonthFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month from which the comic series was published',
    }),
  ),
  publishedDayFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Day from which the comic series was published',
    }),
  ),
  publishedYearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year to which the comic series was published',
    }),
  ),
  publishedMonthTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month to which the comic series was published',
    }),
  ),
  publishedDayTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Day to which the comic series was published',
    }),
  ),
  numberOfIssues: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of issues' }),
  ),
  stardateFrom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Starting stardate of comic series stories' }),
  ),
  stardateTo: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Ending stardate of comic series stories' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Starting year of comic series stories',
    }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Ending year of comic series stories',
    }),
  ),
  miniseries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a miniseries" }),
  ),
  photonovelSeries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a photonovel series" }),
  ),
}).annotate({ description: 'Base comic series, returned in search results' })

export type ComicSeriesBase = Schema.Schema.Type<typeof ComicSeriesBaseSchema>

export const ComicCollectionBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Comic collection unique ID' }),
  title: Schema.String.annotate({ description: 'Comic collection title' }),
  publishedYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year the comic collection was published',
    }),
  ),
  publishedMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month the comic collection was published',
    }),
  ),
  publishedDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Day the comic collection was published',
    }),
  ),
  coverYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cover publication year' }),
  ),
  coverMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cover publication month' }),
  ),
  coverDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cover publication day' }),
  ),
  numberOfPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of pages' }),
  ),
  stardateFrom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Starting stardate of comic collection stories' }),
  ),
  stardateTo: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Ending stardate of comic collection stories' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Starting year of comic collection stories',
    }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Ending year of comic collection stories',
    }),
  ),
  photonovel: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a photonovel collection" }),
  ),
}).annotate({ description: 'Base comic collection, returned in search results' })

export type ComicCollectionBase = Schema.Schema.Type<typeof ComicCollectionBaseSchema>

export const ComicsFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Comics unique ID' }),
  title: Schema.String.annotate({ description: 'Comics title' }),
  publishedYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Year the comics was published' }),
  ),
  publishedMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Month the comics was published' }),
  ),
  publishedDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Day the comics was published' }),
  ),
  coverYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cover publication year' }),
  ),
  coverMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cover publication month' }),
  ),
  coverDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cover publication day' }),
  ),
  numberOfPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of pages' }),
  ),
  stardateFrom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Starting stardate of comic story' }),
  ),
  stardateTo: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Ending stardate of comic story' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Starting year of comic  story' }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Ending year of comic story' }),
  ),
  photonovel: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a photonovel" }),
  ),
  adaptation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an adaptation of an episode or a movie" }),
  ),
  comicSeries: Schema.optionalKey(
    Schema.Array(ComicSeriesBaseSchema).annotate({
      description: 'Comic series this comics is included in',
    }),
  ),
  writers: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({ description: 'Writers involved in the comics' }),
  ),
  artists: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({ description: 'Artists involved in the comics' }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({ description: 'Editors involved in the comics' }),
  ),
  staff: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({ description: 'Other staff involved in the comics' }),
  ),
  publishers: Schema.optionalKey(
    Schema.Array(CompanyBaseSchema).annotate({ description: 'Comics publishers' }),
  ),
  characters: Schema.optionalKey(
    Schema.Array(CharacterBaseSchema).annotate({
      description: 'Characters appearing in the comics',
    }),
  ),
  references: Schema.optionalKey(
    Schema.Array(ReferenceSchema).annotate({ description: 'References' }),
  ),
  comicCollections: Schema.optionalKey(
    Schema.Array(ComicCollectionBaseSchema).annotate({
      description: 'Comic collections this comics is included in',
    }),
  ),
}).annotate({ description: 'Full comics, returned when queried using UID' })

export type ComicsFull = Schema.Schema.Type<typeof ComicsFullSchema>

export const ComicsBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  comics: Schema.optionalKey(
    Schema.Array(ComicsBaseSchema).annotate({
      description: 'List of comics matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for comics search' })

export type ComicsBaseResponse = Schema.Schema.Type<typeof ComicsBaseResponseSchema>

export const ComicsFullResponseSchema = Schema.Struct({
  comics: Schema.optionalKey(ComicsFullSchema),
}).annotate({ description: 'Response object for single comics query' })

export type ComicsFullResponse = Schema.Schema.Type<typeof ComicsFullResponseSchema>

export const ComicCollectionHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Comic collection unique ID' }),
  title: Schema.String.annotate({ description: 'Comic collection title' }),
}).annotate({ description: 'Header comic collection, embedded in other objects' })

export type ComicCollectionHeader = Schema.Schema.Type<typeof ComicCollectionHeaderSchema>

export const ComicCollectionFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Comic collection unique ID' }),
  title: Schema.String.annotate({ description: 'Comic collection title' }),
  publishedYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year the comic collection was published',
    }),
  ),
  publishedMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month the comic collection was published',
    }),
  ),
  publishedDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Day the comic collection was published',
    }),
  ),
  coverYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cover publication year' }),
  ),
  coverMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cover publication month' }),
  ),
  coverDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cover publication day' }),
  ),
  numberOfPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of pages' }),
  ),
  stardateFrom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Starting stardate of comic collection stories' }),
  ),
  stardateTo: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Ending stardate of comic collection stories' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Starting year of comic collection stories',
    }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Ending year of comic collection stories',
    }),
  ),
  photonovel: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a photonovel collection" }),
  ),
  comicSeries: Schema.optionalKey(
    Schema.Array(ComicSeriesBaseSchema).annotate({
      description: 'Comic series this comic collection is included in',
    }),
  ),
  writers: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({
      description: 'Writers involved in the comic collection',
    }),
  ),
  artists: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({
      description: 'Artists involved in the comic collection',
    }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({
      description: 'Editors involved in the comic collection',
    }),
  ),
  staff: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({
      description: 'Other staff involved in the comic collection',
    }),
  ),
  publishers: Schema.optionalKey(
    Schema.Array(CompanyBaseSchema).annotate({ description: 'Comic collection publishers' }),
  ),
  characters: Schema.optionalKey(
    Schema.Array(CharacterBaseSchema).annotate({
      description: 'Characters appearing in the comic collection',
    }),
  ),
  references: Schema.optionalKey(
    Schema.Array(ReferenceSchema).annotate({ description: 'References' }),
  ),
  comics: Schema.optionalKey(
    Schema.Array(ComicsBaseSchema).annotate({
      description: 'Comics included in this comic collection',
    }),
  ),
}).annotate({ description: 'Full comic collection, returned when queried using UID' })

export type ComicCollectionFull = Schema.Schema.Type<typeof ComicCollectionFullSchema>

export const ComicCollectionBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  comicCollections: Schema.optionalKey(
    Schema.Array(ComicCollectionBaseSchema).annotate({
      description: 'List of comic collections matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for comic collections search' })

export type ComicCollectionBaseResponse = Schema.Schema.Type<
  typeof ComicCollectionBaseResponseSchema
>

export const ComicCollectionFullResponseSchema = Schema.Struct({
  comicCollection: Schema.optionalKey(ComicCollectionFullSchema),
}).annotate({ description: 'Response object for single comic collection query' })

export type ComicCollectionFullResponse = Schema.Schema.Type<
  typeof ComicCollectionFullResponseSchema
>

export const ComicSeriesHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Comic series unique ID' }),
  title: Schema.String.annotate({ description: 'Comic series title' }),
}).annotate({ description: 'Header book series, embedded in other objects' })

export type ComicSeriesHeader = Schema.Schema.Type<typeof ComicSeriesHeaderSchema>

export const ComicSeriesFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Comic series unique ID' }),
  title: Schema.String.annotate({ description: 'Comic series title' }),
  publishedYearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year from which the comic series was published',
    }),
  ),
  publishedMonthFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month from which the comic series was published',
    }),
  ),
  publishedDayFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Day from which the comic series was published',
    }),
  ),
  publishedYearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year to which the comic series was published',
    }),
  ),
  publishedMonthTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month to which the comic series was published',
    }),
  ),
  publishedDayTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Day to which the comic series was published',
    }),
  ),
  numberOfIssues: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of issues' }),
  ),
  stardateFrom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Starting stardate of comic series stories' }),
  ),
  stardateTo: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Ending stardate of comic series stories' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Starting year of comic series stories',
    }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Ending year of comic series stories',
    }),
  ),
  miniseries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a miniseries" }),
  ),
  photonovelSeries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a photonovel series" }),
  ),
  parentSeries: Schema.optionalKey(
    Schema.Array(ComicSeriesBaseSchema).annotate({
      description: 'Comic series this comic series is included in',
    }),
  ),
  childSeries: Schema.optionalKey(
    Schema.Array(ComicSeriesBaseSchema).annotate({
      description: 'Child comic series included in this comic series',
    }),
  ),
  publishers: Schema.optionalKey(
    Schema.Array(CompanyBaseSchema).annotate({
      description: 'Companies that published this comic series',
    }),
  ),
  comics: Schema.optionalKey(
    Schema.Array(ComicsBaseSchema).annotate({
      description: 'Comics included in this comic series',
    }),
  ),
}).annotate({ description: 'Full comic series, returned when queried using UID' })

export type ComicSeriesFull = Schema.Schema.Type<typeof ComicSeriesFullSchema>

export const ComicSeriesBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  comicSeries: Schema.optionalKey(
    Schema.Array(ComicSeriesBaseSchema).annotate({
      description: 'List of comic series matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for comic series search' })

export type ComicSeriesBaseResponse = Schema.Schema.Type<typeof ComicSeriesBaseResponseSchema>

export const ComicSeriesFullResponseSchema = Schema.Struct({
  comicSeries: Schema.optionalKey(ComicSeriesFullSchema),
}).annotate({ description: 'Response object for single comic series query' })

export type ComicSeriesFullResponse = Schema.Schema.Type<typeof ComicSeriesFullResponseSchema>

export const ComicStripHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Comic strip unique ID' }),
  title: Schema.String.annotate({ description: 'Comic strip title' }),
}).annotate({ description: 'Header comic strip, embedded in other objects' })

export type ComicStripHeader = Schema.Schema.Type<typeof ComicStripHeaderSchema>

export const ComicStripBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Comic strip unique ID' }),
  title: Schema.String.annotate({ description: 'Comic strip title' }),
  periodical: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Title of the periodical the comic strip was published in',
    }),
  ),
  publishedYearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year from which the comic strip was published',
    }),
  ),
  publishedMonthFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month from which the comic strip was published',
    }),
  ),
  publishedDayFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Day from which the comic strip was published',
    }),
  ),
  publishedYearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year to which the comic strip was published',
    }),
  ),
  publishedMonthTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month to which the comic strip was published',
    }),
  ),
  publishedDayTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Day to which the comic strip was published',
    }),
  ),
  numberOfPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of pages' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Starting year of comic strip story',
    }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Ending year of comic strip story',
    }),
  ),
}).annotate({ description: 'Base comic strip, returned in search results' })

export type ComicStripBase = Schema.Schema.Type<typeof ComicStripBaseSchema>

export const ComicStripFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Comic strip unique ID' }),
  title: Schema.String.annotate({ description: 'Comic strip title' }),
  periodical: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Title of the periodical the comic strip was published in',
    }),
  ),
  publishedYearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year from which the comic strip was published',
    }),
  ),
  publishedMonthFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month from which the comic strip was published',
    }),
  ),
  publishedDayFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Day from which the comic strip was published',
    }),
  ),
  publishedYearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year to which the comic strip was published',
    }),
  ),
  publishedMonthTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month to which the comic strip was published',
    }),
  ),
  publishedDayTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Day to which the comic strip was published',
    }),
  ),
  numberOfPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of pages' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Starting year of comic strip stories',
    }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Ending year of comic strip stories',
    }),
  ),
  comicSeries: Schema.optionalKey(
    Schema.Array(ComicSeriesBaseSchema).annotate({
      description: 'Comic series this comic strip is included in',
    }),
  ),
  writers: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({ description: 'Writers involved in the comic strip' }),
  ),
  artists: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({ description: 'Artists involved in the comic strip' }),
  ),
  characters: Schema.optionalKey(
    Schema.Array(CharacterBaseSchema).annotate({
      description: 'Characters appearing in the comic strip',
    }),
  ),
}).annotate({ description: 'Full comic strip, returned when queried using UID' })

export type ComicStripFull = Schema.Schema.Type<typeof ComicStripFullSchema>

export const ComicStripBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  comicStrips: Schema.optionalKey(
    Schema.Array(ComicStripBaseSchema).annotate({
      description: 'List of comic strips matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for comic strip search' })

export type ComicStripBaseResponse = Schema.Schema.Type<typeof ComicStripBaseResponseSchema>

export const ComicStripFullResponseSchema = Schema.Struct({
  comicStrip: Schema.optionalKey(ComicStripFullSchema),
}).annotate({ description: 'Response object for single comic strip query' })

export type ComicStripFullResponse = Schema.Schema.Type<typeof ComicStripFullResponseSchema>

export const CompanyFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Company unique ID' }),
  name: Schema.String.annotate({ description: 'Company name' }),
  broadcaster: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a broadcaster" }),
  ),
  collectibleCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a collectible company" }),
  ),
  conglomerate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a conglomerate" }),
  ),
  digitalVisualEffectsCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a digital visual effects company" }),
  ),
  distributor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a distributor" }),
  ),
  gameCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a game company" }),
  ),
  filmEquipmentCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a film equipment company" }),
  ),
  makeUpEffectsStudio: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a make-up effects studio" }),
  ),
  mattePaintingCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a matte painting company" }),
  ),
  modelAndMiniatureEffectsCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a model and miniature effects company" }),
  ),
  postProductionCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a post-production company" }),
  ),
  productionCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a production company" }),
  ),
  propCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a prop company" }),
  ),
  recordLabel: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a record label" }),
  ),
  specialEffectsCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a special effects company" }),
  ),
  tvAndFilmProductionCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a TV and film production company" }),
  ),
  videoGameCompany: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a video game company" }),
  ),
}).annotate({ description: 'Full company, returned when queried using UID' })

export type CompanyFull = Schema.Schema.Type<typeof CompanyFullSchema>

export const CompanyHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Company unique ID' }),
  name: Schema.String.annotate({ description: 'Company title' }),
}).annotate({ description: 'Header company, embedded in other objects' })

export type CompanyHeader = Schema.Schema.Type<typeof CompanyHeaderSchema>

export const CompanyBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  companies: Schema.optionalKey(
    Schema.Array(CompanyBaseSchema).annotate({
      description: 'List of companies matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for companies search' })

export type CompanyBaseResponse = Schema.Schema.Type<typeof CompanyBaseResponseSchema>

export const CompanyFullResponseSchema = Schema.Struct({
  company: Schema.optionalKey(CompanyFullSchema),
}).annotate({ description: 'Response object for single company query' })

export type CompanyFullResponse = Schema.Schema.Type<typeof CompanyFullResponseSchema>

export const ConflictBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Conflict unique ID' }),
  name: Schema.String.annotate({ description: 'Conflict name' }),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Starting year of the conflict' }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Ending year of the conflict' }),
  ),
  earthConflict: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether it was an Earth conflict' }),
  ),
  federationWar: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this conflict is part of war involving Federation',
    }),
  ),
  klingonWar: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this conflict is part of war involving the Klingons',
    }),
  ),
  dominionWarBattle: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this conflict is a Dominion war battle' }),
  ),
  alternateReality: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this conflict is from alternate reality' }),
  ),
}).annotate({ description: 'Base conflict, returned in search results' })

export type ConflictBase = Schema.Schema.Type<typeof ConflictBaseSchema>

export const LocationBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Location unique ID' }),
  name: Schema.String.annotate({ description: 'Location name' }),
  earthlyLocation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an earthly location" }),
  ),
  fictionalLocation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a fictional location" }),
  ),
  religiousLocation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a religious location" }),
  ),
  geographicalLocation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a geographical location" }),
  ),
  bodyOfWater: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a body of water" }),
  ),
  country: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a country" })),
  subnationalEntity: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a subnational entity" }),
  ),
  settlement: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a settlement" }),
  ),
  usSettlement: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a US settlement" }),
  ),
  bajoranSettlement: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a Bajoran settlement" }),
  ),
  colony: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a colony" })),
  landform: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a landform" })),
  landmark: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a landmark" })),
  road: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a road" })),
  structure: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a structure" }),
  ),
  shipyard: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a shipyard" })),
  buildingInterior: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a building interior" }),
  ),
  establishment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a establishment" }),
  ),
  medicalEstablishment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a medical establishment" }),
  ),
  ds9Establishment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a DS9 establishment" }),
  ),
  school: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a school" })),
  mirror: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this location is from mirror universe' }),
  ),
  alternateReality: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this location is from alternate reality' }),
  ),
}).annotate({ description: 'Base location, returned in search results' })

export type LocationBase = Schema.Schema.Type<typeof LocationBaseSchema>

export const ConflictFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Conflict unique ID' }),
  name: Schema.String.annotate({ description: 'Conflict name' }),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Starting year of the conflict' }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Ending year of the conflict' }),
  ),
  earthConflict: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether it is an Earth conflict' }),
  ),
  federationWar: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this conflict is a part of war involving Federation',
    }),
  ),
  klingonWar: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this conflict is a part of war involving the Klingons',
    }),
  ),
  dominionWarBattle: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this conflict is a Dominion war battle' }),
  ),
  alternateReality: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this conflict is from alternate reality' }),
  ),
  locations: Schema.optionalKey(
    Schema.Array(LocationBaseSchema).annotate({
      description: 'Locations this conflict occurred at',
    }),
  ),
  firstSideBelligerents: Schema.optionalKey(
    Schema.Array(OrganizationBaseSchema).annotate({
      description: 'Organization involved in conflict on first side',
    }),
  ),
  firstSideCommanders: Schema.optionalKey(
    Schema.Array(CharacterBaseSchema).annotate({
      description: 'Commanders involved in conflict on first side',
    }),
  ),
  secondSideBelligerents: Schema.optionalKey(
    Schema.Array(OrganizationBaseSchema).annotate({
      description: 'Organization involved in conflict on second side',
    }),
  ),
  secondSideCommanders: Schema.optionalKey(
    Schema.Array(CharacterBaseSchema).annotate({
      description: 'Commanders involved in conflict on second side',
    }),
  ),
}).annotate({ description: 'Base conflict, returned in search results' })

export type ConflictFull = Schema.Schema.Type<typeof ConflictFullSchema>

export const ConflictHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Conflict unique ID' }),
  name: Schema.String.annotate({ description: 'Conflict name' }),
}).annotate({ description: 'Header conflict, embedded in other objects' })

export type ConflictHeader = Schema.Schema.Type<typeof ConflictHeaderSchema>

export const ConflictBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  conflicts: Schema.optionalKey(
    Schema.Array(ConflictBaseSchema).annotate({
      description: 'List of conflicts matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for conflicts search' })

export type ConflictBaseResponse = Schema.Schema.Type<typeof ConflictBaseResponseSchema>

export const ConflictFullResponseSchema = Schema.Struct({
  conflict: Schema.optionalKey(ConflictFullSchema),
}).annotate({ description: 'Response object for single conflict query' })

export type ConflictFullResponse = Schema.Schema.Type<typeof ConflictFullResponseSchema>

export const ContentLanguageSchema = Schema.Struct({
  uid: Schema.optionalKey(Schema.String.annotate({ description: 'Language unique ID' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Language name' })),
  iso6391Code: Schema.optionalKey(Schema.String.annotate({ description: 'ISO 639-1 code' })),
}).annotate({ description: 'Rating of video release, etc.' })

export type ContentLanguage = Schema.Schema.Type<typeof ContentLanguageSchema>

export const ContentRatingSystemSchema = Schema.Literals([
  'BBFC',
  'OFLC',
  'OFLCNZ',
  'DJCTQ',
  'MDA',
  'MPAA',
  'CHVRS',
  'RCQ',
  'IFCO',
  'FSK',
  'NICAM',
  'MCCYP',
  'EIRIN',
  'HK',
  'CBFC',
  'NMHH',
  'VRC',
  'RSAC',
  'ESRB',
  'ELSPA',
  'PEGI',
  'USK',
  'SELL',
  'ADESE',
  'GSRR',
  'ITUNES',
]).annotate({ description: 'Content rating system' })

export type ContentRatingSystem = Schema.Schema.Type<typeof ContentRatingSystemSchema>

export const ContentRatingSchema = Schema.Struct({
  uid: Schema.optionalKey(Schema.String.annotate({ description: 'Rating unique ID' })),
  contentRatingSystem: Schema.optionalKey(ContentRatingSystemSchema),
  rating: Schema.optionalKey(
    Schema.String.annotate({ description: 'Rating within specified content rating system' }),
  ),
}).annotate({ description: 'Rating of video release, etc.' })

export type ContentRating = Schema.Schema.Type<typeof ContentRatingSchema>

export const CountrySchema = Schema.Struct({
  uid: Schema.optionalKey(Schema.String.annotate({ description: 'Country unique ID' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Country name' })),
  iso31661Alpha2Code: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISO 3166-1 alpha-2 code' }),
  ),
}).annotate({ description: 'Real-world country' })

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const ElementHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Element unique ID' }),
  name: Schema.String.annotate({ description: 'Element name' }),
}).annotate({ description: 'Header element, embedded in other objects' })

export type ElementHeader = Schema.Schema.Type<typeof ElementHeaderSchema>

export const ElementBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Element unique ID' }),
  name: Schema.String.annotate({ description: 'Element name' }),
  symbol: Schema.optionalKey(Schema.String.annotate({ description: 'Element symbol' })),
  atomicNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Element atomic number' }),
  ),
  atomicWeight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Element atomic weight' }),
  ),
  transuranium: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a transuranium" }),
  ),
  gammaSeries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether it belongs to Gamma series' }),
  ),
  hypersonicSeries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether it belongs to Hypersonic series' }),
  ),
  megaSeries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether it belongs to Mega series' }),
  ),
  omegaSeries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether it belongs to Omega series' }),
  ),
  transonicSeries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether it belongs to Transonic series' }),
  ),
  worldSeries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether it belongs to World series' }),
  ),
}).annotate({ description: 'Base element, returned in search results' })

export type ElementBase = Schema.Schema.Type<typeof ElementBaseSchema>

export const ElementFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Element unique ID' }),
  name: Schema.String.annotate({ description: 'Element name' }),
  symbol: Schema.optionalKey(Schema.String.annotate({ description: 'Element symbol' })),
  atomicNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Element atomic number' }),
  ),
  atomicWeight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Element atomic weight' }),
  ),
  transuranium: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a transuranium" }),
  ),
  gammaSeries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether it belongs to Gamma series' }),
  ),
  hypersonicSeries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether it belongs to Hypersonic series' }),
  ),
  megaSeries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether it belongs to Mega series' }),
  ),
  omegaSeries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether it belongs to Omega series' }),
  ),
  transonicSeries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether it belongs to Transonic series' }),
  ),
  worldSeries: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether it belongs to World series' }),
  ),
}).annotate({ description: 'Full element, returned when queried using UID' })

export type ElementFull = Schema.Schema.Type<typeof ElementFullSchema>

export const ElementBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  elements: Schema.optionalKey(
    Schema.Array(ElementBaseSchema).annotate({
      description: 'List of elements matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for elements search' })

export type ElementBaseResponse = Schema.Schema.Type<typeof ElementBaseResponseSchema>

export const ElementFullResponseSchema = Schema.Struct({
  element: Schema.optionalKey(ElementFullSchema),
}).annotate({ description: 'Response object for single element query' })

export type ElementFullResponse = Schema.Schema.Type<typeof ElementFullResponseSchema>

export const EpisodeHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Episode unique ID' }),
  title: Schema.String.annotate({ description: 'Episode title' }),
}).annotate({ description: 'Header episode, embedded in other objects' })

export type EpisodeHeader = Schema.Schema.Type<typeof EpisodeHeaderSchema>

export const SeriesBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Series unique ID' }),
  title: Schema.String.annotate({ description: 'Series title' }),
  abbreviation: Schema.String.annotate({ description: 'Series abbreviation' }),
  productionStartYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year the series production started',
    }),
  ),
  productionEndYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year the series production ended',
    }),
  ),
  originalRunStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date the series originally ran from' }),
  ),
  originalRunEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date the series originally ran to' }),
  ),
  seasonsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of seasons' }),
  ),
  episodesCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of episodes' }),
  ),
  featureLengthEpisodesCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of feature length episodes',
    }),
  ),
  productionCompany: Schema.optionalKey(CompanyHeaderSchema),
  originalBroadcaster: Schema.optionalKey(CompanyHeaderSchema),
}).annotate({ description: 'Base series, returned in search results' })

export type SeriesBase = Schema.Schema.Type<typeof SeriesBaseSchema>

export const SeasonBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Season unique ID' }),
  title: Schema.String.annotate({ description: 'Season title' }),
  series: Schema.optionalKey(SeriesHeaderSchema),
  seasonNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Season number in series' }),
  ),
  numberOfEpisodes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of episodes in this season',
    }),
  ),
}).annotate({ description: 'Base season, returned in search results' })

export type SeasonBase = Schema.Schema.Type<typeof SeasonBaseSchema>

export const EpisodeFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Episode unique ID' }),
  title: Schema.String.annotate({ description: 'Episode title' }),
  titleGerman: Schema.optionalKey(
    Schema.String.annotate({ description: 'Episode title in German' }),
  ),
  titleItalian: Schema.optionalKey(
    Schema.String.annotate({ description: 'Episode title in Italian' }),
  ),
  titleJapanese: Schema.optionalKey(
    Schema.String.annotate({ description: 'Episode title in Japanese' }),
  ),
  series: Schema.optionalKey(SeriesBaseSchema),
  season: Schema.optionalKey(SeasonBaseSchema),
  seasonNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Season number' }),
  ),
  episodeNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Episode number in season' }),
  ),
  productionSerialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Production serial number' }),
  ),
  featureLength: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a feature length episode" }),
  ),
  stardateFrom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Starting stardate of episode story' }),
  ),
  stardateTo: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Ending stardate of episode story' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Starting year of episode story' }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Ending year of episode story' }),
  ),
  usAirDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date the episode was first aired in the United States' }),
  ),
  finalScriptDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date the episode script was completed' }),
  ),
  writers: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({ description: 'Writers involved in the episode' }),
  ),
  teleplayAuthors: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({
      description: 'Teleplay authors involved in the episode',
    }),
  ),
  storyAuthors: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({
      description: 'Story authors involved in the episode',
    }),
  ),
  directors: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({
      description: 'Directors authors involved in the episode',
    }),
  ),
  performers: Schema.optionalKey(
    Schema.Array(PerformerBaseSchema).annotate({
      description: 'Performers appearing in the episode',
    }),
  ),
  stuntPerformers: Schema.optionalKey(
    Schema.Array(PerformerBaseSchema).annotate({
      description: 'Stunt performers appearing in the episode',
    }),
  ),
  standInPerformers: Schema.optionalKey(
    Schema.Array(PerformerBaseSchema).annotate({
      description: 'Stand-in performers appearing in the episode',
    }),
  ),
  characters: Schema.optionalKey(
    Schema.Array(CharacterBaseSchema).annotate({
      description: 'Characters appearing in the episode',
    }),
  ),
}).annotate({ description: 'Full episode, returned when queried using UID' })

export type EpisodeFull = Schema.Schema.Type<typeof EpisodeFullSchema>

export const EpisodeBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  episodes: Schema.optionalKey(
    Schema.Array(EpisodeBaseSchema).annotate({
      description: 'List of episodes matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for episodes search' })

export type EpisodeBaseResponse = Schema.Schema.Type<typeof EpisodeBaseResponseSchema>

export const EpisodeFullResponseSchema = Schema.Struct({
  episode: Schema.optionalKey(EpisodeFullSchema),
}).annotate({ description: 'Response object for single episode query' })

export type EpisodeFullResponse = Schema.Schema.Type<typeof EpisodeFullResponseSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String.annotate({ description: 'Error code' })),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Error message' })),
}).annotate({ description: 'Error object' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const FoodHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Food unique ID' }),
  name: Schema.String.annotate({ description: 'Food name' }),
}).annotate({ description: 'Header food, embedded in other objects' })

export type FoodHeader = Schema.Schema.Type<typeof FoodHeaderSchema>

export const FoodBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Food unique ID' }),
  name: Schema.String.annotate({ description: 'Food name' }),
  earthlyOrigin: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's of earthly origin" }),
  ),
  dessert: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a dessert" })),
  fruit: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a fruit" })),
  herbOrSpice: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a herb or a spice" }),
  ),
  sauce: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a sauce" })),
  soup: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a soup" })),
  beverage: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a beverage" })),
  alcoholicBeverage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an alcoholic beverage" }),
  ),
  juice: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a juice" })),
  tea: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a tea" })),
}).annotate({ description: 'Base food, returned in search results' })

export type FoodBase = Schema.Schema.Type<typeof FoodBaseSchema>

export const FoodFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Food unique ID' }),
  name: Schema.String.annotate({ description: 'Food name' }),
  earthlyOrigin: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's of earthly origin" }),
  ),
  dessert: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a dessert" })),
  fruit: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a fruit" })),
  herbOrSpice: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an herb or a spice" }),
  ),
  sauce: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a sauce" })),
  soup: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a soup" })),
  beverage: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a beverage" })),
  alcoholicBeverage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an alcoholic beverage" }),
  ),
  juice: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a juice" })),
  tea: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a tea" })),
}).annotate({ description: 'Full food, returned when queried using UID' })

export type FoodFull = Schema.Schema.Type<typeof FoodFullSchema>

export const FoodBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  foods: Schema.optionalKey(
    Schema.Array(FoodBaseSchema).annotate({ description: 'List of foods matching given criteria' }),
  ),
}).annotate({ description: 'Response object for foods search' })

export type FoodBaseResponse = Schema.Schema.Type<typeof FoodBaseResponseSchema>

export const FoodFullResponseSchema = Schema.Struct({
  food: Schema.optionalKey(FoodFullSchema),
}).annotate({ description: 'Response object for single food query' })

export type FoodFullResponse = Schema.Schema.Type<typeof FoodFullResponseSchema>

export const GenreSchema = Schema.Struct({
  uid: Schema.optionalKey(Schema.String.annotate({ description: 'Genre unique ID' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Genre name' })),
}).annotate({ description: 'Genre of video games' })

export type Genre = Schema.Schema.Type<typeof GenreSchema>

export const LiteratureHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Literature unique ID' }),
  title: Schema.String.annotate({ description: 'Literature title' }),
}).annotate({ description: 'Header literature, embedded in other objects' })

export type LiteratureHeader = Schema.Schema.Type<typeof LiteratureHeaderSchema>

export const LiteratureBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Literature unique ID' }),
  title: Schema.String.annotate({ description: 'Literature title' }),
  earthlyOrigin: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's of earthly origin" }),
  ),
  shakespeareanWork: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a Shakespearean work" }),
  ),
  report: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a report" })),
  scientificLiterature: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a scientific literature" }),
  ),
  technicalManual: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a technical manual" }),
  ),
  religiousLiterature: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a religious literature" }),
  ),
}).annotate({ description: 'Base literature, returned in search results' })

export type LiteratureBase = Schema.Schema.Type<typeof LiteratureBaseSchema>

export const LiteratureFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Literature unique ID' }),
  title: Schema.String.annotate({ description: 'Literature title' }),
  earthlyOrigin: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's of earthly origin" }),
  ),
  shakespeareanWork: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a Shakespearean work" }),
  ),
  report: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a report" })),
  scientificLiterature: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a scientific literature" }),
  ),
  technicalManual: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a technical manual" }),
  ),
  religiousLiterature: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a religious literature" }),
  ),
}).annotate({ description: 'Full literature, returned when queried using UID' })

export type LiteratureFull = Schema.Schema.Type<typeof LiteratureFullSchema>

export const LiteratureBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  literature: Schema.optionalKey(
    Schema.Array(LiteratureBaseSchema).annotate({
      description: 'List of literature matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for literature search' })

export type LiteratureBaseResponse = Schema.Schema.Type<typeof LiteratureBaseResponseSchema>

export const LiteratureFullResponseSchema = Schema.Struct({
  literature: Schema.optionalKey(LiteratureFullSchema),
}).annotate({ description: 'Response object for single literature query' })

export type LiteratureFullResponse = Schema.Schema.Type<typeof LiteratureFullResponseSchema>

export const LocationHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Location unique ID' }),
  name: Schema.String.annotate({ description: 'Location name' }),
}).annotate({ description: 'Header location, embedded in other objects' })

export type LocationHeader = Schema.Schema.Type<typeof LocationHeaderSchema>

export const LocationFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Location unique ID' }),
  name: Schema.String.annotate({ description: 'Location name' }),
  earthlyLocation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an earthly location" }),
  ),
  fictionalLocation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a fictional location" }),
  ),
  religiousLocation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a religious location" }),
  ),
  geographicalLocation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a geographical location" }),
  ),
  bodyOfWater: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a body of water" }),
  ),
  country: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a country" })),
  subnationalEntity: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a subnational entity" }),
  ),
  settlement: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a settlement" }),
  ),
  usSettlement: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a US settlement" }),
  ),
  bajoranSettlement: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a Bajoran settlement" }),
  ),
  colony: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a colony" })),
  landform: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a landform" })),
  landmark: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a landmark" })),
  road: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a road" })),
  structure: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a structure" }),
  ),
  shipyard: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a shipyard" })),
  buildingInterior: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a building interior" }),
  ),
  establishment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a establishment" }),
  ),
  medicalEstablishment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a medical establishment" }),
  ),
  ds9Establishment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a DS9 establishment" }),
  ),
  school: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a school" })),
  mirror: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this location is from mirror universe' }),
  ),
  alternateReality: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this location is from alternate reality' }),
  ),
}).annotate({ description: 'Full location, returned when queried using UID' })

export type LocationFull = Schema.Schema.Type<typeof LocationFullSchema>

export const LocationBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  locations: Schema.optionalKey(
    Schema.Array(LocationBaseSchema).annotate({
      description: 'List of locations matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for locations search' })

export type LocationBaseResponse = Schema.Schema.Type<typeof LocationBaseResponseSchema>

export const LocationFullResponseSchema = Schema.Struct({
  location: Schema.optionalKey(LocationFullSchema),
}).annotate({ description: 'Response object for single location query' })

export type LocationFullResponse = Schema.Schema.Type<typeof LocationFullResponseSchema>

export const MagazineHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Magazine unique ID' }),
  title: Schema.String.annotate({ description: 'Magazine title' }),
}).annotate({ description: 'Header magazine, embedded in other objects' })

export type MagazineHeader = Schema.Schema.Type<typeof MagazineHeaderSchema>

export const MagazineBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Magazine unique ID' }),
  title: Schema.String.annotate({ description: 'Magazine title' }),
  publishedYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year the magazine was published',
    }),
  ),
  publishedMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month the magazine was published',
    }),
  ),
  publishedDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Day the magazine was published' }),
  ),
  coverYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cover publication year' }),
  ),
  coverMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cover publication month' }),
  ),
  coverDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cover publication day' }),
  ),
  numberOfPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of pages' }),
  ),
  issueNumber: Schema.optionalKey(Schema.String.annotate({ description: 'Magazine issue number' })),
}).annotate({ description: 'Base magazine, returned in search results' })

export type MagazineBase = Schema.Schema.Type<typeof MagazineBaseSchema>

export const MagazineSeriesBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Magazine series unique ID' }),
  title: Schema.String.annotate({ description: 'Magazine series title' }),
  publishedYearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year from which the magazine series was published',
    }),
  ),
  publishedMonthFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month from which the magazine series was published',
    }),
  ),
  publishedYearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year to which the magazine series was published',
    }),
  ),
  publishedMonthTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month to which the magazine series was published',
    }),
  ),
  numberOfIssues: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of issues' }),
  ),
}).annotate({ description: 'Base magazine series, returned in search results' })

export type MagazineSeriesBase = Schema.Schema.Type<typeof MagazineSeriesBaseSchema>

export const MagazineFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Magazine unique ID' }),
  title: Schema.String.annotate({ description: 'Magazine title' }),
  publishedYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year the magazine was published',
    }),
  ),
  publishedMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month the magazine was published',
    }),
  ),
  publishedDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Day the magazine was published' }),
  ),
  coverYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cover publication year' }),
  ),
  coverMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cover publication month' }),
  ),
  coverDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cover publication day' }),
  ),
  numberOfPages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of pages' }),
  ),
  issueNumber: Schema.optionalKey(Schema.String.annotate({ description: 'Magazine issue number' })),
  magazineSeries: Schema.optionalKey(
    Schema.Array(MagazineSeriesBaseSchema).annotate({
      description: 'Magazine series this magazine is included in',
    }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({ description: 'Editors involved in the magazine' }),
  ),
  publishers: Schema.optionalKey(
    Schema.Array(CompanyBaseSchema).annotate({ description: 'Magazine publishers' }),
  ),
}).annotate({ description: 'Full magazine, returned when queried using UID' })

export type MagazineFull = Schema.Schema.Type<typeof MagazineFullSchema>

export const MagazineBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  magazines: Schema.optionalKey(
    Schema.Array(MagazineBaseSchema).annotate({
      description: 'List of magazines matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for magazine search' })

export type MagazineBaseResponse = Schema.Schema.Type<typeof MagazineBaseResponseSchema>

export const MagazineFullResponseSchema = Schema.Struct({
  magazine: Schema.optionalKey(MagazineFullSchema),
}).annotate({ description: 'Response object for single magazine query' })

export type MagazineFullResponse = Schema.Schema.Type<typeof MagazineFullResponseSchema>

export const MagazineSeriesHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Magazine series unique ID' }),
  title: Schema.String.annotate({ description: 'Magazine series title' }),
}).annotate({ description: 'Header book series, embedded in other objects' })

export type MagazineSeriesHeader = Schema.Schema.Type<typeof MagazineSeriesHeaderSchema>

export const MagazineSeriesFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Magazine series unique ID' }),
  title: Schema.String.annotate({ description: 'Magazine series title' }),
  publishedYearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year from which the magazine series was published',
    }),
  ),
  publishedMonthFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month from which the magazine series was published',
    }),
  ),
  publishedYearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year to which the magazine series was published',
    }),
  ),
  publishedMonthTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Month to which the magazine series was published',
    }),
  ),
  numberOfIssues: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of issues' }),
  ),
  publishers: Schema.optionalKey(
    Schema.Array(CompanyBaseSchema).annotate({
      description: 'Companies that published this magazine series',
    }),
  ),
  editors: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({
      description: 'Editors involved in the magazine series',
    }),
  ),
  magazines: Schema.optionalKey(
    Schema.Array(MagazineBaseSchema).annotate({
      description: 'Magazines included in this magazine series',
    }),
  ),
}).annotate({ description: 'Full magazine series, returned when queried using UID' })

export type MagazineSeriesFull = Schema.Schema.Type<typeof MagazineSeriesFullSchema>

export const MagazineSeriesBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  magazineSeries: Schema.optionalKey(
    Schema.Array(MagazineSeriesBaseSchema).annotate({
      description: 'List of magazine series matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for magazine series search' })

export type MagazineSeriesBaseResponse = Schema.Schema.Type<typeof MagazineSeriesBaseResponseSchema>

export const MagazineSeriesFullResponseSchema = Schema.Struct({
  magazineSeries: Schema.optionalKey(MagazineSeriesFullSchema),
}).annotate({ description: 'Response object for single magazine series query' })

export type MagazineSeriesFullResponse = Schema.Schema.Type<typeof MagazineSeriesFullResponseSchema>

export const MaterialHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Material unique ID' }),
  name: Schema.String.annotate({ description: 'Material name' }),
}).annotate({ description: 'Header material, embedded in other objects' })

export type MaterialHeader = Schema.Schema.Type<typeof MaterialHeaderSchema>

export const MaterialBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Material unique ID' }),
  name: Schema.String.annotate({ description: 'Material name' }),
  chemicalCompound: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a chemical compound" }),
  ),
  biochemicalCompound: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a biochemical compound" }),
  ),
  drug: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a drug" })),
  poisonousSubstance: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a poisonous substance" }),
  ),
  explosive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an explosive" }),
  ),
  gemstone: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a gemstone" })),
  alloyOrComposite: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an alloy or a composite" }),
  ),
  fuel: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a fuel" })),
  mineral: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a mineral" })),
  preciousMaterial: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a precious material" }),
  ),
}).annotate({ description: 'Base material, returned in search results' })

export type MaterialBase = Schema.Schema.Type<typeof MaterialBaseSchema>

export const MaterialFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Material unique ID' }),
  name: Schema.String.annotate({ description: 'Material name' }),
  chemicalCompound: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a chemical compound" }),
  ),
  biochemicalCompound: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a biochemical compound" }),
  ),
  drug: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a drug" })),
  poisonousSubstance: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a poisonous substance" }),
  ),
  explosive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an explosive" }),
  ),
  gemstone: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a gemstone" })),
  alloyOrComposite: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an alloy or a composite" }),
  ),
  fuel: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a fuel" })),
  mineral: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a mineral" })),
  preciousMaterial: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a precious material" }),
  ),
}).annotate({ description: 'Full material, returned when queried using UID' })

export type MaterialFull = Schema.Schema.Type<typeof MaterialFullSchema>

export const MaterialBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  materials: Schema.optionalKey(
    Schema.Array(MaterialBaseSchema).annotate({
      description: 'List of materials matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for materials search' })

export type MaterialBaseResponse = Schema.Schema.Type<typeof MaterialBaseResponseSchema>

export const MaterialFullResponseSchema = Schema.Struct({
  material: Schema.optionalKey(MaterialFullSchema),
}).annotate({ description: 'Response object for single material query' })

export type MaterialFullResponse = Schema.Schema.Type<typeof MaterialFullResponseSchema>

export const MedicalConditionHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Medical condition unique ID' }),
  name: Schema.String.annotate({ description: 'Medical condition name' }),
}).annotate({ description: 'Header medical condition, embedded in other objects' })

export type MedicalConditionHeader = Schema.Schema.Type<typeof MedicalConditionHeaderSchema>

export const MedicalConditionBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Medical condition unique ID' }),
  name: Schema.String.annotate({ description: 'Medical condition name' }),
  psychologicalCondition: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a psychological condition" }),
  ),
}).annotate({ description: 'Base medical condition, returned in search results' })

export type MedicalConditionBase = Schema.Schema.Type<typeof MedicalConditionBaseSchema>

export const MedicalConditionFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Medical condition unique ID' }),
  name: Schema.String.annotate({ description: 'Medical condition name' }),
  psychologicalCondition: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a psychological condition" }),
  ),
}).annotate({ description: 'Full medical condition, returned when queried using UID' })

export type MedicalConditionFull = Schema.Schema.Type<typeof MedicalConditionFullSchema>

export const MedicalConditionBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  medicalConditions: Schema.optionalKey(
    Schema.Array(MedicalConditionBaseSchema).annotate({
      description: 'List of medical conditions matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for medical conditions search' })

export type MedicalConditionBaseResponse = Schema.Schema.Type<
  typeof MedicalConditionBaseResponseSchema
>

export const MedicalConditionFullResponseSchema = Schema.Struct({
  medicalCondition: Schema.optionalKey(MedicalConditionFullSchema),
}).annotate({ description: 'Response object for single medical condition query' })

export type MedicalConditionFullResponse = Schema.Schema.Type<
  typeof MedicalConditionFullResponseSchema
>

export const MovieHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Movie unique ID' }),
  title: Schema.String.annotate({ description: 'Movie title' }),
}).annotate({ description: 'Header movie, embedded in other objects' })

export type MovieHeader = Schema.Schema.Type<typeof MovieHeaderSchema>

export const MovieFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Movie unique ID' }),
  title: Schema.String.annotate({ description: 'Movie title' }),
  mainDirector: Schema.optionalKey(StaffBaseSchema),
  titleBulgarian: Schema.optionalKey(
    Schema.String.annotate({ description: 'Movie title in Bulgarian' }),
  ),
  titleCatalan: Schema.optionalKey(
    Schema.String.annotate({ description: 'Movie title in Catalan' }),
  ),
  titleChineseTraditional: Schema.optionalKey(
    Schema.String.annotate({ description: 'Movie title in Chinese traditional' }),
  ),
  titleGerman: Schema.optionalKey(Schema.String.annotate({ description: 'Movie title in German' })),
  titleItalian: Schema.optionalKey(
    Schema.String.annotate({ description: 'Movie title in Italian' }),
  ),
  titleJapanese: Schema.optionalKey(
    Schema.String.annotate({ description: 'Movie title in Japanese' }),
  ),
  titlePolish: Schema.optionalKey(Schema.String.annotate({ description: 'Movie title in Polish' })),
  titleRussian: Schema.optionalKey(
    Schema.String.annotate({ description: 'Movie title in Russian' }),
  ),
  titleSerbian: Schema.optionalKey(
    Schema.String.annotate({ description: 'Movie title in Serbian' }),
  ),
  titleSpanish: Schema.optionalKey(
    Schema.String.annotate({ description: 'Movie title in Spanish' }),
  ),
  stardateFrom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Starting stardate of movie story' }),
  ),
  stardateTo: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Ending stardate of movie story' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Starting year of movie story' }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Ending year of movie story' }),
  ),
  usReleaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date the movie was first released in the United States' }),
  ),
  writers: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({ description: 'Writers involved in the movie' }),
  ),
  screenplayAuthors: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({
      description: 'Screenplay authors involved in the movie',
    }),
  ),
  storyAuthors: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({
      description: 'Story authors authors involved in the movie',
    }),
  ),
  directors: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({
      description: 'Directors authors involved in the movie',
    }),
  ),
  producers: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({
      description: 'Producers authors involved in the movie',
    }),
  ),
  staff: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({ description: 'Other staff involved in the movie' }),
  ),
  performers: Schema.optionalKey(
    Schema.Array(PerformerBaseSchema).annotate({
      description: 'Performers appearing in the movie',
    }),
  ),
  stuntPerformers: Schema.optionalKey(
    Schema.Array(PerformerBaseSchema).annotate({
      description: 'Stunt performers appearing in the movie',
    }),
  ),
  standInPerformers: Schema.optionalKey(
    Schema.Array(PerformerBaseSchema).annotate({
      description: 'Stand-in performers appearing in the movie',
    }),
  ),
  characters: Schema.optionalKey(
    Schema.Array(CharacterBaseSchema).annotate({
      description: 'Characters appearing in the movie',
    }),
  ),
}).annotate({ description: 'Full movie, returned when queried using UID' })

export type MovieFull = Schema.Schema.Type<typeof MovieFullSchema>

export const MovieBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  movies: Schema.optionalKey(
    Schema.Array(MovieBaseSchema).annotate({
      description: 'List of movies matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for movies search' })

export type MovieBaseResponse = Schema.Schema.Type<typeof MovieBaseResponseSchema>

export const MovieFullResponseSchema = Schema.Struct({
  movie: Schema.optionalKey(MovieFullSchema),
}).annotate({ description: 'Response object for single movie query' })

export type MovieFullResponse = Schema.Schema.Type<typeof MovieFullResponseSchema>

export const OccupationHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Occupation unique ID' }),
  name: Schema.String.annotate({ description: 'Occupation name' }),
}).annotate({ description: 'Header occupation, embedded in other objects' })

export type OccupationHeader = Schema.Schema.Type<typeof OccupationHeaderSchema>

export const OccupationFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Occupation unique ID' }),
  name: Schema.String.annotate({ description: 'Occupation name' }),
  legalOccupation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a legal occupation" }),
  ),
  medicalOccupation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a medical occupation" }),
  ),
  scientificOccupation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a scientific occupation" }),
  ),
  characters: Schema.optionalKey(
    Schema.Array(CharacterBaseSchema).annotate({ description: 'Characters with this occupation' }),
  ),
}).annotate({ description: 'Full occupation, returned when queried using UID' })

export type OccupationFull = Schema.Schema.Type<typeof OccupationFullSchema>

export const OccupationBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  occupations: Schema.optionalKey(
    Schema.Array(OccupationBaseSchema).annotate({
      description: 'List of occupations matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for occupations search' })

export type OccupationBaseResponse = Schema.Schema.Type<typeof OccupationBaseResponseSchema>

export const OccupationFullResponseSchema = Schema.Struct({
  occupation: Schema.optionalKey(OccupationFullSchema),
}).annotate({ description: 'Response object for single occupation query' })

export type OccupationFullResponse = Schema.Schema.Type<typeof OccupationFullResponseSchema>

export const OrganizationHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Organization unique ID' }),
  name: Schema.String.annotate({ description: 'Organization name' }),
}).annotate({ description: 'Header organization, embedded in other objects' })

export type OrganizationHeader = Schema.Schema.Type<typeof OrganizationHeaderSchema>

export const OrganizationFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Organization unique ID' }),
  name: Schema.String.annotate({ description: 'Organization name' }),
  government: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a government" }),
  ),
  intergovernmentalOrganization: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an intergovernmental organization" }),
  ),
  researchOrganization: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a research organization" }),
  ),
  sportOrganization: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a sport organization" }),
  ),
  medicalOrganization: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a medical organization" }),
  ),
  militaryOrganization: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a military organization" }),
  ),
  militaryUnit: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a military unit" }),
  ),
  governmentAgency: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a government agency" }),
  ),
  lawEnforcementAgency: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a law enforcement agency" }),
  ),
  prisonOrPenalColony: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a prison or penal colony" }),
  ),
  mirror: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this organization is from mirror universe' }),
  ),
  alternateReality: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this organization is from alternate reality' }),
  ),
  characters: Schema.optionalKey(
    Schema.Array(CharacterBaseSchema).annotate({
      description: 'Characters belonging to this organization',
    }),
  ),
}).annotate({ description: 'Full organization, returned when queried using UID' })

export type OrganizationFull = Schema.Schema.Type<typeof OrganizationFullSchema>

export const OrganizationBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  organizations: Schema.optionalKey(
    Schema.Array(OrganizationBaseSchema).annotate({
      description: 'List of organizations matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for organizations search' })

export type OrganizationBaseResponse = Schema.Schema.Type<typeof OrganizationBaseResponseSchema>

export const OrganizationFullResponseSchema = Schema.Struct({
  organization: Schema.optionalKey(OrganizationFullSchema),
}).annotate({ description: 'Response object for single organization query' })

export type OrganizationFullResponse = Schema.Schema.Type<typeof OrganizationFullResponseSchema>

export const PerformerHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Performer unique ID' }),
  name: Schema.String.annotate({ description: 'Performer name' }),
}).annotate({ description: 'Header performer, embedded in other objects' })

export type PerformerHeader = Schema.Schema.Type<typeof PerformerHeaderSchema>

export const PerformerFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Performer unique ID' }),
  name: Schema.String.annotate({ description: 'Performer name' }),
  birthName: Schema.optionalKey(Schema.String.annotate({ description: 'Performer birth name' })),
  gender: Schema.optionalKey(GenderSchema),
  dateOfBirth: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date the performer was born' }),
  ),
  placeOfBirth: Schema.optionalKey(
    Schema.String.annotate({ description: 'Place the performer was born' }),
  ),
  dateOfDeath: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date the performer died' }),
  ),
  placeOfDeath: Schema.optionalKey(
    Schema.String.annotate({ description: 'Place the performer died' }),
  ),
  animalPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an animal performer" }),
  ),
  disPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether it's a performer that appeared in Star Trek: Discovery",
    }),
  ),
  ds9Performer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether it's a performer that appeared in Star Trek: Deep Space Nine",
    }),
  ),
  entPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether it's a performer that appeared in Star Trek: Enterprise",
    }),
  ),
  filmPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether it's a performer that appeared in a Star Trek movie",
    }),
  ),
  standInPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a stand-in performer" }),
  ),
  stuntPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a stunt performer" }),
  ),
  tasPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether it's a performer that appeared in Star Trek: The Animated Series",
    }),
  ),
  tngPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether it's a performer that appeared in Star Trek: The Next Generation",
    }),
  ),
  tosPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether it's a performer that appeared in Star Trek: The Original Series",
    }),
  ),
  videoGamePerformer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a video game performer" }),
  ),
  voicePerformer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a voice performer" }),
  ),
  voyPerformer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether it's a performer that appeared in Star Trek: Voyager",
    }),
  ),
  episodesPerformances: Schema.optionalKey(
    Schema.Array(EpisodeBaseSchema).annotate({
      description: 'Episodes in which this person appeared as a performer',
    }),
  ),
  episodesStuntPerformances: Schema.optionalKey(
    Schema.Array(EpisodeBaseSchema).annotate({
      description: 'Episodes in which this person appeared as a stunt performer',
    }),
  ),
  episodesStandInPerformances: Schema.optionalKey(
    Schema.Array(EpisodeBaseSchema).annotate({
      description: 'Episodes in which this person appeared as a stand-in performer',
    }),
  ),
  moviesPerformances: Schema.optionalKey(
    Schema.Array(MovieBaseSchema).annotate({
      description: 'Movies in which this person appeared as a performer',
    }),
  ),
  moviesStuntPerformances: Schema.optionalKey(
    Schema.Array(MovieBaseSchema).annotate({
      description: 'Movies in which this person appeared as a stunt performer',
    }),
  ),
  moviesStandInPerformances: Schema.optionalKey(
    Schema.Array(MovieBaseSchema).annotate({
      description: 'Movies in which this person appeared as a stand-in performer',
    }),
  ),
  characters: Schema.optionalKey(
    Schema.Array(CharacterBaseSchema).annotate({
      description: 'Characters played by this performer',
    }),
  ),
}).annotate({ description: 'Full performer, returned when queried using UID' })

export type PerformerFull = Schema.Schema.Type<typeof PerformerFullSchema>

export const PerformerBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  performers: Schema.optionalKey(
    Schema.Array(PerformerBaseSchema).annotate({
      description: 'List of performers matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for performers search' })

export type PerformerBaseResponse = Schema.Schema.Type<typeof PerformerBaseResponseSchema>

export const PerformerFullResponseSchema = Schema.Struct({
  performer: Schema.optionalKey(PerformerFullSchema),
}).annotate({ description: 'Response object for single performer query' })

export type PerformerFullResponse = Schema.Schema.Type<typeof PerformerFullResponseSchema>

export const PlatformSchema = Schema.Struct({
  uid: Schema.optionalKey(Schema.String.annotate({ description: 'Platform unique ID' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Platform name' })),
}).annotate({ description: 'Platform of video games' })

export type Platform = Schema.Schema.Type<typeof PlatformSchema>

export const ProductionRunUnitSchema = Schema.Literals(['BOX', 'SET']).annotate({
  description: 'Production run unit',
})

export type ProductionRunUnit = Schema.Schema.Type<typeof ProductionRunUnitSchema>

export const SeasonFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Season unique ID' }),
  title: Schema.String.annotate({ description: 'Season title' }),
  series: Schema.optionalKey(SeriesBaseSchema),
  seasonNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Season number in series' }),
  ),
  numberOfEpisodes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of episodes in this season',
    }),
  ),
  episodes: Schema.optionalKey(
    Schema.Array(EpisodeBaseSchema).annotate({ description: 'Episodes in this season' }),
  ),
}).annotate({ description: 'Full location, returned when queried using UID' })

export type SeasonFull = Schema.Schema.Type<typeof SeasonFullSchema>

export const SeasonBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  seasons: Schema.optionalKey(
    Schema.Array(SeasonBaseSchema).annotate({
      description: 'List of seasons matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for seasons search' })

export type SeasonBaseResponse = Schema.Schema.Type<typeof SeasonBaseResponseSchema>

export const SeasonFullResponseSchema = Schema.Struct({
  season: Schema.optionalKey(SeasonFullSchema),
}).annotate({ description: 'Response object for single season query' })

export type SeasonFullResponse = Schema.Schema.Type<typeof SeasonFullResponseSchema>

export const SeriesFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Series unique ID' }),
  title: Schema.String.annotate({ description: 'Series title' }),
  abbreviation: Schema.String.annotate({ description: 'Series abbreviation' }),
  productionStartYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year the series production started',
    }),
  ),
  productionEndYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Year the series production ended',
    }),
  ),
  originalRunStartDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date the series originally ran from' }),
  ),
  originalRunEndDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date the series originally ran to' }),
  ),
  seasonsCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of seasons' }),
  ),
  episodesCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of episodes' }),
  ),
  featureLengthEpisodesCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of feature length episodes',
    }),
  ),
  productionCompany: Schema.optionalKey(CompanyBaseSchema),
  originalBroadcaster: Schema.optionalKey(CompanyBaseSchema),
  episodes: Schema.optionalKey(
    Schema.Array(EpisodeBaseSchema).annotate({ description: 'Episodes in the series' }),
  ),
  seasons: Schema.optionalKey(
    Schema.Array(SeasonBaseSchema).annotate({ description: 'Seasons in the series' }),
  ),
}).annotate({ description: 'Full series, returned when queried using UID' })

export type SeriesFull = Schema.Schema.Type<typeof SeriesFullSchema>

export const SeriesBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  series: Schema.optionalKey(
    Schema.Array(SeriesBaseSchema).annotate({
      description: 'List of series matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for series search' })

export type SeriesBaseResponse = Schema.Schema.Type<typeof SeriesBaseResponseSchema>

export const SeriesFullResponseSchema = Schema.Struct({
  series: Schema.optionalKey(SeriesFullSchema),
}).annotate({ description: 'Response object for single series query' })

export type SeriesFullResponse = Schema.Schema.Type<typeof SeriesFullResponseSchema>

export const SoundtrackHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Soundtrack unique ID' }),
  title: Schema.String.annotate({ description: 'Soundtrack title' }),
}).annotate({ description: 'Header soundtrack, embedded in other objects' })

export type SoundtrackHeader = Schema.Schema.Type<typeof SoundtrackHeaderSchema>

export const SoundtrackBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Soundtrack unique ID' }),
  title: Schema.String.annotate({ description: 'Soundtrack title' }),
  releaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Release date' }),
  ),
  length: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Length, in seconds' }),
  ),
}).annotate({ description: 'Base soundtrack, returned in search results' })

export type SoundtrackBase = Schema.Schema.Type<typeof SoundtrackBaseSchema>

export const SoundtrackFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Soundtrack unique ID' }),
  title: Schema.String.annotate({ description: 'Soundtrack title' }),
  releaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Release date' }),
  ),
  length: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Length, in seconds' }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(CompanyBaseSchema).annotate({
      description: 'Labels this soundtrack was relesed by',
    }),
  ),
  composers: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({ description: 'Composers' }),
  ),
  contributors: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({
      description: 'Other musicians that contributed to this soundtrack',
    }),
  ),
  orchestrators: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({ description: 'Orchestrators' }),
  ),
  references: Schema.optionalKey(
    Schema.Array(ReferenceSchema).annotate({ description: 'References' }),
  ),
}).annotate({ description: 'Full soundtrack, returned when queried using UID' })

export type SoundtrackFull = Schema.Schema.Type<typeof SoundtrackFullSchema>

export const SoundtrackBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  soundtracks: Schema.optionalKey(
    Schema.Array(SoundtrackBaseSchema).annotate({
      description: 'List of soundtracks matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for soundtracks search' })

export type SoundtrackBaseResponse = Schema.Schema.Type<typeof SoundtrackBaseResponseSchema>

export const SoundtrackFullResponseSchema = Schema.Struct({
  soundtrack: Schema.optionalKey(SoundtrackFullSchema),
}).annotate({ description: 'Response object for single soundtrack query' })

export type SoundtrackFullResponse = Schema.Schema.Type<typeof SoundtrackFullResponseSchema>

export const SpacecraftHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Spacecraft unique ID' }),
  name: Schema.String.annotate({ description: 'Spacecraft name' }),
}).annotate({ description: 'Header spacecraft, embedded in other objects' })

export type SpacecraftHeader = Schema.Schema.Type<typeof SpacecraftHeaderSchema>

export const SpacecraftClassHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Spacecraft class unique ID' }),
  name: Schema.String.annotate({ description: 'Spacecraft class name' }),
}).annotate({ description: 'Header spacecraft class, embedded in other objects' })

export type SpacecraftClassHeader = Schema.Schema.Type<typeof SpacecraftClassHeaderSchema>

export const SpacecraftBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Spacecraft unique ID' }),
  name: Schema.String.annotate({ description: 'Spacecraft name' }),
  registry: Schema.optionalKey(Schema.String.annotate({ description: 'Spacecraft registry' })),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Status of a spacecraft (in prime reality, if spacecraft was in more than one realities)',
    }),
  ),
  dateStatus: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date the spacecraft status was last known' }),
  ),
  spacecraftClass: Schema.optionalKey(SpacecraftClassHeaderSchema),
  owner: Schema.optionalKey(OrganizationHeaderSchema),
  operator: Schema.optionalKey(OrganizationHeaderSchema),
}).annotate({ description: 'Base spacecraft, returned in search results' })

export type SpacecraftBase = Schema.Schema.Type<typeof SpacecraftBaseSchema>

export const SpeciesHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Species unique ID' }),
  name: Schema.String.annotate({ description: 'Species name' }),
}).annotate({ description: 'Header species, embedded in other objects' })

export type SpeciesHeader = Schema.Schema.Type<typeof SpeciesHeaderSchema>

export const SpacecraftClassBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Spacecraft class unique ID' }),
  name: Schema.String.annotate({ description: 'Spacecraft class name' }),
  numberOfDecks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of decks' }),
  ),
  warpCapable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a warp-capable spacecraft class" }),
  ),
  alternateReality: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this spacecraft class is from alternate reality',
    }),
  ),
  activeFrom: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Starting period when this spacecraft class was in use',
    }),
  ),
  activeTo: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ending period when this spacecraft class was in use' }),
  ),
  species: Schema.optionalKey(SpeciesHeaderSchema),
  owner: Schema.optionalKey(OrganizationHeaderSchema),
  operator: Schema.optionalKey(OrganizationHeaderSchema),
  affiliation: Schema.optionalKey(OrganizationHeaderSchema),
}).annotate({ description: 'Base spacecraft class, returned in search results' })

export type SpacecraftClassBase = Schema.Schema.Type<typeof SpacecraftClassBaseSchema>

export const SpacecraftTypeSchema = Schema.Struct({
  uid: Schema.optionalKey(Schema.String.annotate({ description: 'Spacecraft type unique ID' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Spacecraft type name' })),
}).annotate({ description: 'Rating of video release, etc.' })

export type SpacecraftType = Schema.Schema.Type<typeof SpacecraftTypeSchema>

export const SpacecraftFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Spacecraft unique ID' }),
  name: Schema.String.annotate({ description: 'Spacecraft name' }),
  registry: Schema.optionalKey(Schema.String.annotate({ description: 'Spacecraft registry' })),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Status of a spacecraft (in prime reality, if spacecraft was in more than one realities)',
    }),
  ),
  dateStatus: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date the spacecraft status was last known' }),
  ),
  spacecraftClass: Schema.optionalKey(SpacecraftClassBaseSchema),
  owner: Schema.optionalKey(OrganizationBaseSchema),
  operator: Schema.optionalKey(OrganizationBaseSchema),
  spacecraftTypes: Schema.optionalKey(
    Schema.Array(SpacecraftTypeSchema).annotate({ description: 'Spacecraft types' }),
  ),
}).annotate({ description: 'Full spacecraft, returned when queried using UID' })

export type SpacecraftFull = Schema.Schema.Type<typeof SpacecraftFullSchema>

export const SpacecraftBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  spacecrafts: Schema.optionalKey(
    Schema.Array(SpacecraftBaseSchema).annotate({
      description: 'List of spacecrafts matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for spacecrafts search' })

export type SpacecraftBaseResponse = Schema.Schema.Type<typeof SpacecraftBaseResponseSchema>

export const SpacecraftFullResponseSchema = Schema.Struct({
  spacecraft: Schema.optionalKey(SpacecraftFullSchema),
}).annotate({ description: 'Response object for single spacecraft query' })

export type SpacecraftFullResponse = Schema.Schema.Type<typeof SpacecraftFullResponseSchema>

export const SpacecraftClassFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Spacecraft class unique ID' }),
  name: Schema.String.annotate({ description: 'Spacecraft class name' }),
  numberOfDecks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of decks' }),
  ),
  warpCapable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a warp-capable spacecraft class" }),
  ),
  alternateReality: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this spacecraft class is from alternate reality',
    }),
  ),
  activeFrom: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Starting period when this spacecraft class was in use',
    }),
  ),
  activeTo: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ending period when this spacecraft class was in use' }),
  ),
  species: Schema.optionalKey(SpeciesHeaderSchema),
  owner: Schema.optionalKey(OrganizationBaseSchema),
  operator: Schema.optionalKey(OrganizationBaseSchema),
  affiliation: Schema.optionalKey(OrganizationBaseSchema),
  spacecraftTypes: Schema.optionalKey(
    Schema.Array(SpacecraftTypeSchema).annotate({ description: 'Spacecraft types' }),
  ),
  spacecrafts: Schema.optionalKey(
    Schema.Array(SpacecraftBaseSchema).annotate({ description: 'Spacecrafts' }),
  ),
}).annotate({ description: 'Full spacecraft class, returned when queried using UID' })

export type SpacecraftClassFull = Schema.Schema.Type<typeof SpacecraftClassFullSchema>

export const SpacecraftClassBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  spacecraftClasses: Schema.optionalKey(
    Schema.Array(SpacecraftClassBaseSchema).annotate({
      description: 'List of spacecraft classes matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for spacecraft classes search' })

export type SpacecraftClassBaseResponse = Schema.Schema.Type<
  typeof SpacecraftClassBaseResponseSchema
>

export const SpacecraftClassFullResponseSchema = Schema.Struct({
  spacecraftClass: Schema.optionalKey(SpacecraftClassFullSchema),
}).annotate({ description: 'Response object for single spacecraft class query' })

export type SpacecraftClassFullResponse = Schema.Schema.Type<
  typeof SpacecraftClassFullResponseSchema
>

export const SpeciesBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Species unique ID' }),
  name: Schema.String.annotate({ description: 'Species name' }),
  homeworld: Schema.optionalKey(AstronomicalObjectHeaderSchema),
  quadrant: Schema.optionalKey(AstronomicalObjectHeaderSchema),
  extinctSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an extinct species" }),
  ),
  warpCapableSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a warp-capable species" }),
  ),
  extraGalacticSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an extra-galactic species" }),
  ),
  humanoidSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a humanoid species" }),
  ),
  reptilianSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a reptilian species" }),
  ),
  nonCorporealSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a non-corporeal species" }),
  ),
  shapeshiftingSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a shapeshifting species" }),
  ),
  spaceborneSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a spaceborne species" }),
  ),
  telepathicSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a telepathic species" }),
  ),
  transDimensionalSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a trans-dimensional species" }),
  ),
  unnamedSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a unnamed species" }),
  ),
  alternateReality: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this species is from alternate reality' }),
  ),
}).annotate({ description: 'Base species, returned in search results' })

export type SpeciesBase = Schema.Schema.Type<typeof SpeciesBaseSchema>

export const SpeciesFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Species unique ID' }),
  name: Schema.String.annotate({ description: 'Species name' }),
  homeworld: Schema.optionalKey(AstronomicalObjectBaseSchema),
  quadrant: Schema.optionalKey(AstronomicalObjectBaseSchema),
  extinctSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an extinct species" }),
  ),
  warpCapableSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a warp-capable species" }),
  ),
  extraGalacticSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's an extra-galactic species" }),
  ),
  humanoidSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a humanoid species" }),
  ),
  reptilianSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a reptilian species" }),
  ),
  nonCorporealSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a non-corporeal species" }),
  ),
  shapeshiftingSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a shapeshifting species" }),
  ),
  spaceborneSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a spaceborne species" }),
  ),
  telepathicSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a telepathic species" }),
  ),
  transDimensionalSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a trans-dimensional species" }),
  ),
  unnamedSpecies: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a unnamed species" }),
  ),
  alternateReality: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this species is from alternate reality' }),
  ),
  characters: Schema.optionalKey(
    Schema.Array(CharacterBaseSchema).annotate({
      description: 'Characters belonging to the species',
    }),
  ),
}).annotate({ description: 'Full species, returned when queried using UID' })

export type SpeciesFull = Schema.Schema.Type<typeof SpeciesFullSchema>

export const SpeciesBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  species: Schema.optionalKey(
    Schema.Array(SpeciesBaseSchema).annotate({
      description: 'List of species matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for species search' })

export type SpeciesBaseResponse = Schema.Schema.Type<typeof SpeciesBaseResponseSchema>

export const SpeciesFullResponseSchema = Schema.Struct({
  species: Schema.optionalKey(SpeciesFullSchema),
}).annotate({ description: 'Response object for single species query' })

export type SpeciesFullResponse = Schema.Schema.Type<typeof SpeciesFullResponseSchema>

export const StaffFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Staff unique ID' }),
  name: Schema.String.annotate({ description: 'Staff name' }),
  birthName: Schema.optionalKey(Schema.String.annotate({ description: 'Staff birth name' })),
  gender: Schema.optionalKey(GenderSchema),
  dateOfBirth: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date the staff was born' }),
  ),
  placeOfBirth: Schema.optionalKey(
    Schema.String.annotate({ description: 'Place the staff was born' }),
  ),
  dateOfDeath: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Date the staff died' }),
  ),
  placeOfDeath: Schema.optionalKey(Schema.String.annotate({ description: 'Place the staff died' })),
  artDepartment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is from art department' }),
  ),
  artDirector: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is an art director' }),
  ),
  productionDesigner: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a production designer' }),
  ),
  cameraAndElectricalDepartment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this person is from camera and electrical department',
    }),
  ),
  cinematographer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a cinematographer' }),
  ),
  castingDepartment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is from casting department' }),
  ),
  costumeDepartment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is from costume department' }),
  ),
  costumeDesigner: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a custume designer' }),
  ),
  director: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a director' }),
  ),
  assistantOrSecondUnitDirector: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this person is an assistant or secound unit director director',
    }),
  ),
  exhibitAndAttractionStaff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this person is an exhibit and attraction staff',
    }),
  ),
  filmEditor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a film editor' }),
  ),
  linguist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a linguist' }),
  ),
  locationStaff: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a location staff' }),
  ),
  makeupStaff: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a make-up staff' }),
  ),
  musicDepartment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is from music department' }),
  ),
  composer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a composer' }),
  ),
  personalAssistant: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a personal assistant' }),
  ),
  producer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a producer' }),
  ),
  productionAssociate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a production associate' }),
  ),
  productionStaff: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a production staff' }),
  ),
  publicationStaff: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a publication staff' }),
  ),
  scienceConsultant: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a science consultant' }),
  ),
  soundDepartment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is from sound department' }),
  ),
  specialAndVisualEffectsStaff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this person is a special and visual effects staff',
    }),
  ),
  author: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is an author' }),
  ),
  audioAuthor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is an audio author' }),
  ),
  calendarArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a calendar artist' }),
  ),
  comicArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a comic artist' }),
  ),
  comicAuthor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a comic author' }),
  ),
  comicColorArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a comic color artist' }),
  ),
  comicInteriorArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a comic interior artist' }),
  ),
  comicInkArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a comic ink artist' }),
  ),
  comicPencilArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a comic pencil artist' }),
  ),
  comicLetterArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a comic letter artist' }),
  ),
  comicStripArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a comic strip artist' }),
  ),
  gameArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a game artist' }),
  ),
  gameAuthor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a game author' }),
  ),
  novelArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a novel artist' }),
  ),
  novelAuthor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a novel author' }),
  ),
  referenceArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a reference artist' }),
  ),
  referenceAuthor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a reference author' }),
  ),
  publicationArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a publication artist' }),
  ),
  publicationDesigner: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a publication designer' }),
  ),
  publicationEditor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a publication editor' }),
  ),
  publicityArtist: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a publicity artist' }),
  ),
  cbsDigitalStaff: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a part of CBS digital staff' }),
  ),
  ilmProductionStaff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this person is a part of ILM production staff',
    }),
  ),
  specialFeaturesStaff: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a special features artist' }),
  ),
  storyEditor: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a story editor' }),
  ),
  studioExecutive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a studio executive' }),
  ),
  stuntDepartment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is from stunt department' }),
  ),
  transportationDepartment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this person is from transportation department',
    }),
  ),
  videoGameProductionStaff: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is video game production staff' }),
  ),
  writer: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this person is a writer' }),
  ),
  writtenEpisodes: Schema.optionalKey(
    Schema.Array(EpisodeBaseSchema).annotate({ description: 'Episodes written by this person' }),
  ),
  teleplayAuthoredEpisodes: Schema.optionalKey(
    Schema.Array(EpisodeBaseSchema).annotate({
      description: 'Episodes to which this person has written teleplay',
    }),
  ),
  storyAuthoredEpisodes: Schema.optionalKey(
    Schema.Array(EpisodeBaseSchema).annotate({
      description: 'Episodes to which this person has written story',
    }),
  ),
  directedEpisodes: Schema.optionalKey(
    Schema.Array(EpisodeBaseSchema).annotate({ description: 'Episodes directed by this person' }),
  ),
  episodes: Schema.optionalKey(
    Schema.Array(EpisodeBaseSchema).annotate({
      description: 'Episodes on which this person worked',
    }),
  ),
  writtenMovies: Schema.optionalKey(
    Schema.Array(MovieBaseSchema).annotate({ description: 'Movies written by this person' }),
  ),
  screenplayAuthoredMovies: Schema.optionalKey(
    Schema.Array(MovieBaseSchema).annotate({
      description: 'Movies to which this person has written screenplay',
    }),
  ),
  storyAuthoredMovies: Schema.optionalKey(
    Schema.Array(MovieBaseSchema).annotate({
      description: 'Movies to which this person has written story',
    }),
  ),
  directedMovies: Schema.optionalKey(
    Schema.Array(MovieBaseSchema).annotate({ description: 'Movies directed by this person' }),
  ),
  producedMovies: Schema.optionalKey(
    Schema.Array(MovieBaseSchema).annotate({ description: 'Movies produced by this person' }),
  ),
  movies: Schema.optionalKey(
    Schema.Array(MovieBaseSchema).annotate({ description: 'Movies on which this person worked' }),
  ),
}).annotate({ description: 'Full staff, returned when queried using UID' })

export type StaffFull = Schema.Schema.Type<typeof StaffFullSchema>

export const StaffBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  staff: Schema.optionalKey(
    Schema.Array(StaffBaseSchema).annotate({
      description: 'List of staff matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for staff search' })

export type StaffBaseResponse = Schema.Schema.Type<typeof StaffBaseResponseSchema>

export const StaffFullResponseSchema = Schema.Struct({
  staff: Schema.optionalKey(StaffFullSchema),
}).annotate({ description: 'Response object for single staff query' })

export type StaffFullResponse = Schema.Schema.Type<typeof StaffFullResponseSchema>

export const TechnologyHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Technology unique ID' }),
  name: Schema.String.annotate({ description: 'Technology name' }),
}).annotate({ description: 'Header technology, embedded in other objects' })

export type TechnologyHeader = Schema.Schema.Type<typeof TechnologyHeaderSchema>

export const TechnologyBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Technology unique ID' }),
  name: Schema.String.annotate({ description: 'Technology name' }),
  borgTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a Borg technology" }),
  ),
  borgComponent: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a Borg component" }),
  ),
  communicationsTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a communications technology" }),
  ),
  computerTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a computer technology" }),
  ),
  computerProgramming: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether it's a technology related to computer programming",
    }),
  ),
  subroutine: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a subroutine" }),
  ),
  database: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a database" })),
  energyTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a energy technology" }),
  ),
  fictionalTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a fictional technology" }),
  ),
  holographicTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a holographic technology" }),
  ),
  identificationTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a identification technology" }),
  ),
  lifeSupportTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a life support technology" }),
  ),
  sensorTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a sensor technology" }),
  ),
  shieldTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a shield technology" }),
  ),
  tool: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a tool" })),
  culinaryTool: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a culinary tool" }),
  ),
  engineeringTool: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a engineering tool" }),
  ),
  householdTool: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a household tool" }),
  ),
  medicalEquipment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a medical equipment" }),
  ),
  transporterTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a transporter technology" }),
  ),
}).annotate({ description: 'Base technology, returned in search results' })

export type TechnologyBase = Schema.Schema.Type<typeof TechnologyBaseSchema>

export const TechnologyFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Technology unique ID' }),
  name: Schema.String.annotate({ description: 'Technology name' }),
  borgTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a Borg technology" }),
  ),
  borgComponent: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a Borg component" }),
  ),
  communicationsTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a communications technology" }),
  ),
  computerTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a computer technology" }),
  ),
  computerProgramming: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether it's a technology related to computer programming",
    }),
  ),
  subroutine: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a subroutine" }),
  ),
  database: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a database" })),
  energyTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a energy technology" }),
  ),
  fictionalTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a fictional technology" }),
  ),
  holographicTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a holographic technology" }),
  ),
  identificationTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a identification technology" }),
  ),
  lifeSupportTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a life support technology" }),
  ),
  sensorTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a sensor technology" }),
  ),
  shieldTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a shield technology" }),
  ),
  tool: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a tool" })),
  culinaryTool: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a culinary tool" }),
  ),
  engineeringTool: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a engineering tool" }),
  ),
  householdTool: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a household tool" }),
  ),
  medicalEquipment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a medical equipment" }),
  ),
  transporterTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a transporter technology" }),
  ),
}).annotate({ description: 'Full technology, returned when queried using UID' })

export type TechnologyFull = Schema.Schema.Type<typeof TechnologyFullSchema>

export const TechnologyBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  technology: Schema.optionalKey(
    Schema.Array(TechnologyBaseSchema).annotate({
      description: 'List of technology matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for technology search' })

export type TechnologyBaseResponse = Schema.Schema.Type<typeof TechnologyBaseResponseSchema>

export const TechnologyFullResponseSchema = Schema.Struct({
  technology: Schema.optionalKey(TechnologyFullSchema),
}).annotate({ description: 'Response object for single technology query' })

export type TechnologyFullResponse = Schema.Schema.Type<typeof TechnologyFullResponseSchema>

export const TitleHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Title unique ID' }),
  name: Schema.String.annotate({ description: 'Title name' }),
}).annotate({ description: 'Header title, embedded in other objects' })

export type TitleHeader = Schema.Schema.Type<typeof TitleHeaderSchema>

export const TitleFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Title unique ID' }),
  name: Schema.String.annotate({ description: 'Title name' }),
  militaryRank: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a military rank" }),
  ),
  fleetRank: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a fleet rank" }),
  ),
  religiousTitle: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a religious title" }),
  ),
  position: Schema.optionalKey(Schema.Boolean.annotate({ description: "Whether it's a position" })),
  mirror: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this title is from mirror universe' }),
  ),
  characters: Schema.optionalKey(
    Schema.Array(CharacterBaseSchema).annotate({ description: 'Characters that holds this title' }),
  ),
}).annotate({ description: 'Full title, returned when queried using UID' })

export type TitleFull = Schema.Schema.Type<typeof TitleFullSchema>

export const TitleBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  titles: Schema.optionalKey(
    Schema.Array(TitleBaseSchema).annotate({
      description: 'List of titles matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for titles search' })

export type TitleBaseResponse = Schema.Schema.Type<typeof TitleBaseResponseSchema>

export const TitleFullResponseSchema = Schema.Struct({
  title: Schema.optionalKey(TitleFullSchema),
}).annotate({ description: 'Response object for single title query' })

export type TitleFullResponse = Schema.Schema.Type<typeof TitleFullResponseSchema>

export const TradingCardHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Trading card unique ID' }),
  name: Schema.String.annotate({ description: 'Trading card name' }),
}).annotate({ description: 'Header trading card, embedded in other objects' })

export type TradingCardHeader = Schema.Schema.Type<typeof TradingCardHeaderSchema>

export const TradingCardSetHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Trading card set unique ID' }),
  name: Schema.String.annotate({ description: 'Trading card set name' }),
}).annotate({ description: 'Header trading card set, embedded in other objects' })

export type TradingCardSetHeader = Schema.Schema.Type<typeof TradingCardSetHeaderSchema>

export const TradingCardDeckHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Trading card deck unique ID' }),
  name: Schema.String.annotate({ description: 'Trading card deck name' }),
}).annotate({ description: 'Header trading card deck, embedded in other objects' })

export type TradingCardDeckHeader = Schema.Schema.Type<typeof TradingCardDeckHeaderSchema>

export const TradingCardBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Trading card unique ID' }),
  name: Schema.String.annotate({ description: 'Trading card name' }),
  number: Schema.optionalKey(Schema.String.annotate({ description: 'Trading card number' })),
  releaseYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Release year, if set was releases over multiple years',
    }),
  ),
  productionRun: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Production run, if different from trading card set production run',
    }),
  ),
  tradingCardSet: Schema.optionalKey(TradingCardSetHeaderSchema),
  tradingCardDeck: Schema.optionalKey(TradingCardDeckHeaderSchema),
}).annotate({ description: 'Base trading card, returned in search results' })

export type TradingCardBase = Schema.Schema.Type<typeof TradingCardBaseSchema>

export const TradingCardSetBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Trading card set unique ID' }),
  name: Schema.String.annotate({ description: 'Trading card set name' }),
  releaseYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Release year' }),
  ),
  releaseMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Release month' }),
  ),
  releaseDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Release day' }),
  ),
  cardsPerPack: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cards per deck' }),
  ),
  packsPerBox: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Packs per box' }),
  ),
  boxesPerCase: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Boxes per case' }),
  ),
  productionRun: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Production run' }),
  ),
  productionRunUnit: Schema.optionalKey(ProductionRunUnitSchema),
  cardWidth: Schema.optionalKey(Schema.Number.annotate({ description: 'Card width, in inches' })),
  cardHeight: Schema.optionalKey(Schema.Number.annotate({ description: 'Card height, in inches' })),
}).annotate({ description: 'Base trading card set, returned in search results' })

export type TradingCardSetBase = Schema.Schema.Type<typeof TradingCardSetBaseSchema>

export const TradingCardDeckBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Trading card deck unique ID' }),
  name: Schema.String.annotate({ description: 'Trading card deck name' }),
  frequency: Schema.optionalKey(
    Schema.String.annotate({ description: "Frequency with which this deck occur in it's set" }),
  ),
  tradingCardSet: Schema.optionalKey(TradingCardSetHeaderSchema),
}).annotate({ description: 'Base trading card deck, returned in search results' })

export type TradingCardDeckBase = Schema.Schema.Type<typeof TradingCardDeckBaseSchema>

export const TradingCardFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Trading card unique ID' }),
  name: Schema.String.annotate({ description: 'Trading card name' }),
  tradingCardSet: Schema.optionalKey(TradingCardSetBaseSchema),
  tradingCardDeck: Schema.optionalKey(TradingCardDeckBaseSchema),
  number: Schema.optionalKey(Schema.String.annotate({ description: 'Trading card number' })),
  releaseYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Release year, if set was releases over multiple years',
    }),
  ),
  productionRun: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Production run, if different from trading card set production run',
    }),
  ),
}).annotate({ description: 'Full trading card, returned when queried using UID' })

export type TradingCardFull = Schema.Schema.Type<typeof TradingCardFullSchema>

export const TradingCardBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  tradingCards: Schema.optionalKey(
    Schema.Array(TradingCardBaseSchema).annotate({
      description: 'List of trading cards matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for trading cards search' })

export type TradingCardBaseResponse = Schema.Schema.Type<typeof TradingCardBaseResponseSchema>

export const TradingCardFullResponseSchema = Schema.Struct({
  tradingCard: Schema.optionalKey(TradingCardFullSchema),
}).annotate({ description: 'Response object for single trading card query' })

export type TradingCardFullResponse = Schema.Schema.Type<typeof TradingCardFullResponseSchema>

export const TradingCardDeckFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Trading card deck unique ID' }),
  name: Schema.String.annotate({ description: 'Trading card deck name' }),
  frequency: Schema.optionalKey(
    Schema.String.annotate({ description: "Frequency with which this deck occur in it's set" }),
  ),
  tradingCardSet: Schema.optionalKey(TradingCardSetHeaderSchema),
  tradingCards: Schema.optionalKey(
    Schema.Array(TradingCardBaseSchema).annotate({ description: 'Trading cards in this deck' }),
  ),
}).annotate({ description: 'Full trading card deck, returned when queried using UID' })

export type TradingCardDeckFull = Schema.Schema.Type<typeof TradingCardDeckFullSchema>

export const TradingCardDeckBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  tradingCardDecks: Schema.optionalKey(
    Schema.Array(TradingCardDeckBaseSchema).annotate({
      description: 'List of trading card decks matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for trading card decks search' })

export type TradingCardDeckBaseResponse = Schema.Schema.Type<
  typeof TradingCardDeckBaseResponseSchema
>

export const TradingCardDeckFullResponseSchema = Schema.Struct({
  tradingCardDeck: Schema.optionalKey(TradingCardDeckFullSchema),
}).annotate({ description: 'Response object for single trading card deck query' })

export type TradingCardDeckFullResponse = Schema.Schema.Type<
  typeof TradingCardDeckFullResponseSchema
>

export const TradingCardSetFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Trading card set unique ID' }),
  name: Schema.String.annotate({ description: 'Trading card set name' }),
  releaseYear: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Release year' }),
  ),
  releaseMonth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Release month' }),
  ),
  releaseDay: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Release day' }),
  ),
  cardsPerPack: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Cards per deck' }),
  ),
  packsPerBox: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Packs per box' }),
  ),
  boxesPerCase: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Boxes per case' }),
  ),
  productionRun: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Production run' }),
  ),
  productionRunUnit: Schema.optionalKey(ProductionRunUnitSchema),
  cardWidth: Schema.optionalKey(Schema.Number.annotate({ description: 'Card width, in inches' })),
  cardHeight: Schema.optionalKey(Schema.Number.annotate({ description: 'Card height, in inches' })),
  manufacturers: Schema.optionalKey(
    Schema.Array(CompanyBaseSchema).annotate({ description: 'Manufacturers' }),
  ),
  tradingCardDecks: Schema.optionalKey(
    Schema.Array(TradingCardDeckBaseSchema).annotate({
      description: 'Trading card decks in this set',
    }),
  ),
  tradingCards: Schema.optionalKey(
    Schema.Array(TradingCardBaseSchema).annotate({ description: 'Trading cards in this set' }),
  ),
  countriesOfOrigin: Schema.optionalKey(
    Schema.Array(CountrySchema).annotate({ description: 'Countries of origin' }),
  ),
}).annotate({ description: 'Full trading card set, returned when queried using UID' })

export type TradingCardSetFull = Schema.Schema.Type<typeof TradingCardSetFullSchema>

export const TradingCardSetBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  tradingCardSets: Schema.optionalKey(
    Schema.Array(TradingCardSetBaseSchema).annotate({
      description: 'List of trading card sets matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for trading card sets search' })

export type TradingCardSetBaseResponse = Schema.Schema.Type<typeof TradingCardSetBaseResponseSchema>

export const TradingCardSetFullResponseSchema = Schema.Struct({
  tradingCardSet: Schema.optionalKey(TradingCardSetFullSchema),
}).annotate({ description: 'Response object for single trading card set query' })

export type TradingCardSetFullResponse = Schema.Schema.Type<typeof TradingCardSetFullResponseSchema>

export const VideoGameHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Video game unique ID' }),
  title: Schema.String.annotate({ description: 'Video game title' }),
}).annotate({ description: 'Header video game, embedded in other objects' })

export type VideoGameHeader = Schema.Schema.Type<typeof VideoGameHeaderSchema>

export const VideoGameBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Video game unique ID' }),
  title: Schema.String.annotate({ description: 'Video game title' }),
  releaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Release date' }),
  ),
  stardateFrom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Starting stardate of video game story' }),
  ),
  stardateTo: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Ending stardate of video game story' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Starting year of video game story',
    }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Ending year of video game story',
    }),
  ),
  systemRequirements: Schema.optionalKey(
    Schema.String.annotate({ description: 'System requirements' }),
  ),
}).annotate({ description: 'Base video game, returned in search results' })

export type VideoGameBase = Schema.Schema.Type<typeof VideoGameBaseSchema>

export const VideoGameFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Video game unique ID' }),
  title: Schema.String.annotate({ description: 'Video game title' }),
  releaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Release date' }),
  ),
  stardateFrom: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Starting stardate of video game story' }),
  ),
  stardateTo: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Ending stardate of video game story' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Starting year of video game story',
    }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Ending year of video game story',
    }),
  ),
  systemRequirements: Schema.optionalKey(
    Schema.String.annotate({ description: 'System requirements' }),
  ),
  publishers: Schema.optionalKey(
    Schema.Array(CompanyBaseSchema).annotate({ description: 'Publishers' }),
  ),
  developers: Schema.optionalKey(
    Schema.Array(CompanyBaseSchema).annotate({ description: 'Developers' }),
  ),
  platforms: Schema.optionalKey(
    Schema.Array(PlatformSchema).annotate({ description: 'Platforms' }),
  ),
  genres: Schema.optionalKey(Schema.Array(GenreSchema).annotate({ description: 'Genres' })),
  ratings: Schema.optionalKey(
    Schema.Array(ContentRatingSchema).annotate({ description: 'Ratings' }),
  ),
  references: Schema.optionalKey(
    Schema.Array(ReferenceSchema).annotate({ description: 'References' }),
  ),
}).annotate({ description: 'Full video game, returned when queried using UID' })

export type VideoGameFull = Schema.Schema.Type<typeof VideoGameFullSchema>

export const VideoGameBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  videoGames: Schema.optionalKey(
    Schema.Array(VideoGameBaseSchema).annotate({
      description: 'List of video games matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for video games search' })

export type VideoGameBaseResponse = Schema.Schema.Type<typeof VideoGameBaseResponseSchema>

export const VideoGameFullResponseSchema = Schema.Struct({
  videoGame: Schema.optionalKey(VideoGameFullSchema),
}).annotate({ description: 'Response object for single video game query' })

export type VideoGameFullResponse = Schema.Schema.Type<typeof VideoGameFullResponseSchema>

export const VideoReleaseHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Video release unique ID' }),
  title: Schema.String.annotate({ description: 'Video release title' }),
}).annotate({ description: 'Header video release, embedded in other objects' })

export type VideoReleaseHeader = Schema.Schema.Type<typeof VideoReleaseHeaderSchema>

export const VideoReleaseFormatSchema = Schema.Literals([
  'SUPER_8',
  'BETAMAX',
  'VHS',
  'CED',
  'LD',
  'VHD',
  'VCD',
  'VIDEO_8',
  'DVD',
  'UMD',
  'HD_DVD',
  'BLU_RAY',
  'BLU_RAY_4K_UHD',
  'DIGITAL_FORMAT',
]).annotate({ description: 'Video release format' })

export type VideoReleaseFormat = Schema.Schema.Type<typeof VideoReleaseFormatSchema>

export const VideoReleaseBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Video release unique ID' }),
  title: Schema.String.annotate({ description: 'Video release title' }),
  series: Schema.optionalKey(SeriesHeaderSchema),
  season: Schema.optionalKey(SeasonHeaderSchema),
  format: Schema.optionalKey(VideoReleaseFormatSchema),
  numberOfEpisodes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of episodes' }),
  ),
  numberOfFeatureLengthEpisodes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of feature-length episodes',
    }),
  ),
  numberOfDataCarriers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of data carriers (like DVD, VCD, VHS etc.)',
    }),
  ),
  runTime: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Run time, in minutes' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Starting year of video release story',
    }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Ending year of video release story',
    }),
  ),
  regionFreeReleaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Region free release date' }),
  ),
  region1AReleaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Region 1/A release date' }),
  ),
  region1SlimlineReleaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Region 1 slimline release date' }),
  ),
  region2BReleaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Region 2/B release date' }),
  ),
  region2SlimlineReleaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Region 2 slimline release date' }),
  ),
  region4AReleaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Region 4 release date' }),
  ),
  region4SlimlineReleaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Region 4 slimline release date' }),
  ),
  amazonDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this video has been release on Amazon.com' }),
  ),
  dailymotionDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this video has been release on Dailymotion' }),
  ),
  googlePlayDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this video has been release on Google Play' }),
  ),
  iTunesDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this video has been release on iTunes' }),
  ),
  ultraVioletDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this video has been release on UltraViolet' }),
  ),
  vimeoDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this video has been release on Vimeo' }),
  ),
  vuduDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this video has been release on VUDU' }),
  ),
  xboxSmartGlassDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this video has been release on Xbox SmartGlass',
    }),
  ),
  youTubeDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this video has been release on YouTube' }),
  ),
  netflixDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this video has been release on Netflix' }),
  ),
}).annotate({ description: 'Base video release, returned in search results' })

export type VideoReleaseBase = Schema.Schema.Type<typeof VideoReleaseBaseSchema>

export const VideoReleaseFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Video release unique ID' }),
  title: Schema.String.annotate({ description: 'Video release title' }),
  series: Schema.optionalKey(SeriesBaseSchema),
  season: Schema.optionalKey(SeasonBaseSchema),
  format: Schema.optionalKey(VideoReleaseFormatSchema),
  numberOfEpisodes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of episodes' }),
  ),
  numberOfFeatureLengthEpisodes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of feature-length episodes',
    }),
  ),
  numberOfDataCarriers: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of data carriers (like DVD, VCD, VHS etc.)',
    }),
  ),
  runTime: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Run time, in minutes' }),
  ),
  yearFrom: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Starting year of video release story',
    }),
  ),
  yearTo: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Ending year of video release story',
    }),
  ),
  regionFreeReleaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Region free release date' }),
  ),
  region1AReleaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Region 1/A release date' }),
  ),
  region1SlimlineReleaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Region 1 slimline release date' }),
  ),
  region2BReleaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Region 2/B release date' }),
  ),
  region2SlimlineReleaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Region 2 slimline release date' }),
  ),
  region4AReleaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Region 4 release date' }),
  ),
  region4SlimlineReleaseDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'Region 4 slimline release date' }),
  ),
  amazonDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this video has been release on Amazon.com' }),
  ),
  dailymotionDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this video has been release on Dailymotion' }),
  ),
  googlePlayDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this video has been release on Google Play' }),
  ),
  iTunesDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this video has been release on iTunes' }),
  ),
  ultraVioletDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this video has been release on UltraViolet' }),
  ),
  vimeoDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this video has been release on Vimeo' }),
  ),
  vuduDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this video has been release on VUDU' }),
  ),
  xboxSmartGlassDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this video has been release on Xbox SmartGlass',
    }),
  ),
  youTubeDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this video has been release on YouTube' }),
  ),
  netflixDigitalRelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this video has been release on Netflix' }),
  ),
  references: Schema.optionalKey(
    Schema.Array(ReferenceSchema).annotate({ description: 'References' }),
  ),
  ratings: Schema.optionalKey(
    Schema.Array(ContentRatingSchema).annotate({ description: 'Ratings' }),
  ),
  languages: Schema.optionalKey(
    Schema.Array(ContentLanguageSchema).annotate({ description: 'Languages of audio track' }),
  ),
  languagesSubtitles: Schema.optionalKey(
    Schema.Array(ContentLanguageSchema).annotate({ description: 'Languages of subtitles' }),
  ),
  languagesDubbed: Schema.optionalKey(
    Schema.Array(ContentLanguageSchema).annotate({
      description: 'Languages that are available with dubbing',
    }),
  ),
}).annotate({ description: 'Full video release, returned when queried using UID' })

export type VideoReleaseFull = Schema.Schema.Type<typeof VideoReleaseFullSchema>

export const VideoReleaseBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  videoReleases: Schema.optionalKey(
    Schema.Array(VideoReleaseBaseSchema).annotate({
      description: 'List of video releases matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for video releases search' })

export type VideoReleaseBaseResponse = Schema.Schema.Type<typeof VideoReleaseBaseResponseSchema>

export const VideoReleaseFullResponseSchema = Schema.Struct({
  videoRelease: Schema.optionalKey(VideoReleaseFullSchema),
}).annotate({ description: 'Response object for single video release query' })

export type VideoReleaseFullResponse = Schema.Schema.Type<typeof VideoReleaseFullResponseSchema>

export const WeaponHeaderSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Weapon unique ID' }),
  name: Schema.String.annotate({ description: 'Weapon name' }),
}).annotate({ description: 'Header weapon, embedded in other objects' })

export type WeaponHeader = Schema.Schema.Type<typeof WeaponHeaderSchema>

export const WeaponBaseSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Weapon unique ID' }),
  name: Schema.String.annotate({ description: 'Weapon name' }),
  handHeldWeapon: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's hand-help weapon" }),
  ),
  laserTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a laser technology" }),
  ),
  plasmaTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a plasma technology" }),
  ),
  photonicTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a photonic technology" }),
  ),
  phaserTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a phaser technology" }),
  ),
  mirror: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this weapon is from mirror universe' }),
  ),
  alternateReality: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this weapon is from alternate reality' }),
  ),
}).annotate({ description: 'Base weapon, returned in search results' })

export type WeaponBase = Schema.Schema.Type<typeof WeaponBaseSchema>

export const WeaponFullSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'Weapon unique ID' }),
  name: Schema.String.annotate({ description: 'Weapon name' }),
  handHeldWeapon: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a hand-help weapon" }),
  ),
  laserTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a laser technology" }),
  ),
  plasmaTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a plasma technology" }),
  ),
  photonicTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a photonic technology" }),
  ),
  phaserTechnology: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether it's a phaser technology" }),
  ),
  mirror: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this weapon is from mirror universe' }),
  ),
  alternateReality: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this weapon is from alternate reality' }),
  ),
}).annotate({ description: 'Full weapon, returned when queried using UID' })

export type WeaponFull = Schema.Schema.Type<typeof WeaponFullSchema>

export const WeaponBaseResponseSchema = Schema.Struct({
  page: Schema.optionalKey(ResponsePageSchema),
  sort: Schema.optionalKey(ResponseSortSchema),
  weapons: Schema.optionalKey(
    Schema.Array(WeaponBaseSchema).annotate({
      description: 'List of weapons matching given criteria',
    }),
  ),
}).annotate({ description: 'Response object for weapons search' })

export type WeaponBaseResponse = Schema.Schema.Type<typeof WeaponBaseResponseSchema>

export const WeaponFullResponseSchema = Schema.Struct({
  weapon: Schema.optionalKey(WeaponFullSchema),
}).annotate({ description: 'Response object for single weapon query' })

export type WeaponFullResponse = Schema.Schema.Type<typeof WeaponFullResponseSchema>

export const getAnimalHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AnimalFullResponseSchema),
})

export const getAnimalSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnimalBaseResponseSchema),
})

export const postAnimalSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Animal name' })),
      earthAnimal: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an earth animal' }),
      ),
      earthInsect: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an earth insect' }),
      ),
      avian: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an avian' }),
      ),
      canine: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a canine' }),
      ),
      feline: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a feline' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AnimalBaseResponseSchema),
})

export const getAstronomicalObjectHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(AstronomicalObjectFullResponseSchema),
})

export const getAstronomicalObjectSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AstronomicalObjectBaseResponseSchema),
})

export const postAstronomicalObjectSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Astronomical object name' })),
      astronomicalObjectType: Schema.optionalKey(
        Schema.String.annotate({ description: 'Type of astronomical object' }),
      ),
      locationUid: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Unique ID of astronomical object containing objects being searched',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AstronomicalObjectBaseResponseSchema),
})

export const getBookHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(BookFullResponseSchema),
})

export const getBookSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BookBaseResponseSchema),
})

export const postBookSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Book title' })),
      publishedYearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year the book was published' }),
      ),
      publishedYearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year the book was published' }),
      ),
      numberOfPagesFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal number of pages' }),
      ),
      numberOfPagesTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Maximal number of pages' }),
      ),
      stardateFrom: Schema.optionalKey(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Starting stardate of book story' }),
      ),
      stardateTo: Schema.optionalKey(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Ending stardate of book story' }),
      ),
      yearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year of book story' }),
      ),
      yearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year of book story' }),
      ),
      novel: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a novel' }),
      ),
      referenceBook: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a reference book' }),
      ),
      biographyBook: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a biography book' }),
      ),
      rolePlayingBook: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a role playing book' }),
      ),
      eBook: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an e-book' }),
      ),
      anthology: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an anthology' }),
      ),
      novelization: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be novelization' }),
      ),
      audiobook: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an audiobook' }),
      ),
      audiobookAbridged: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an audiobook, abridged' }),
      ),
      audiobookPublishedYearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year the audiobook was published' }),
      ),
      audiobookPublishedYearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year the audiobook was published' }),
      ),
      audiobookRunTimeFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal audiobook run time, in minutes' }),
      ),
      audiobookRunTimeTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Maximal audiobook run time, in minutes' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BookBaseResponseSchema),
})

export const getBookCollectionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(BookCollectionFullResponseSchema),
})

export const getBookCollectionSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BookCollectionBaseResponseSchema),
})

export const postBookCollectionSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Book collection title' })),
      publishedYearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year the book collection was published' }),
      ),
      publishedYearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year the book collection was published' }),
      ),
      numberOfPagesFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal number of pages' }),
      ),
      numberOfPagesTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Maximal number of pages' }),
      ),
      stardateFrom: Schema.optionalKey(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Starting stardate of book collection stories' }),
      ),
      stardateTo: Schema.optionalKey(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Ending stardate of book collections stories' }),
      ),
      yearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year of book collection stories' }),
      ),
      yearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year of book collections stories' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BookCollectionBaseResponseSchema),
})

export const getBookSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(BookSeriesFullResponseSchema),
})

export const getBookSeriesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(BookSeriesBaseResponseSchema),
})

export const postBookSeriesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Book series title' })),
      publishedYearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year the book series was published' }),
      ),
      publishedYearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year the book series was published' }),
      ),
      numberOfBooksFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal number of books' }),
      ),
      numberOfBooksTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Maximal number of books' }),
      ),
      yearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year of book series stories' }),
      ),
      yearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year of book series stories' }),
      ),
      miniseries: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a miniseries' }),
      ),
      eBookSeries: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an e-book series' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BookSeriesBaseResponseSchema),
})

export const getCharacterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(CharacterFullResponseSchema),
})

export const getCharacterSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CharacterBaseResponseSchema),
})

export const postCharacterSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Character name' })),
      gender: Schema.optionalKey(Schema.String.annotate({ description: 'Character gender' })),
      deceased: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a deceased character' }),
      ),
      hologram: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a hologram' }),
      ),
      fictionalCharacter: Schema.optionalKey(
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
          .annotate({
            description: 'Whether it should be a fictional character (from universe point of view)',
          }),
      ),
      mirror: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a mirror universe character' }),
      ),
      alternateReality: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a alternate reality character' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CharacterBaseResponseSchema),
})

export const getComicsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ComicsFullResponseSchema),
})

export const getComicsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ComicsBaseResponseSchema),
})

export const postComicsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Comics title' })),
      publishedYearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year the comics was published' }),
      ),
      publishedYearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year the comics was published' }),
      ),
      numberOfPagesFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal number of pages' }),
      ),
      numberOfPagesTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Maximal number of pages' }),
      ),
      stardateFrom: Schema.optionalKey(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Starting stardate of comics story' }),
      ),
      stardateTo: Schema.optionalKey(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Ending stardate of comics story' }),
      ),
      yearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year of comics story' }),
      ),
      yearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year of comics story' }),
      ),
      photonovel: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a photonovel' }),
      ),
      adaptation: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an adaptation of an episode or a movie' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ComicsBaseResponseSchema),
})

export const getComicCollectionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ComicCollectionFullResponseSchema),
})

export const getComicCollectionSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ComicCollectionBaseResponseSchema),
})

export const postComicCollectionSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Comic collection title' })),
      publishedYearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year the comic collection was published' }),
      ),
      publishedYearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year the comic collection was published' }),
      ),
      numberOfPagesFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal number of pages' }),
      ),
      numberOfPagesTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Maximal number of pages' }),
      ),
      stardateFrom: Schema.optionalKey(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Starting stardate of comic collection stories' }),
      ),
      stardateTo: Schema.optionalKey(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Ending stardate of comic collections stories' }),
      ),
      yearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year of comic collection stories' }),
      ),
      yearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year of comic collections stories' }),
      ),
      photonovel: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an photonovel collection' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ComicCollectionBaseResponseSchema),
})

export const getComicSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ComicSeriesFullResponseSchema),
})

export const getComicSeriesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ComicSeriesBaseResponseSchema),
})

export const postComicSeriesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Comic series title' })),
      publishedYearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year the comic series was published' }),
      ),
      publishedYearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year the comic series was published' }),
      ),
      numberOfIssuesFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal number of issues' }),
      ),
      numberOfIssuesTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Maximal number of issues' }),
      ),
      stardateFrom: Schema.optionalKey(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Starting stardate of comic series stories' }),
      ),
      stardateTo: Schema.optionalKey(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Starting stardate of comic series stories' }),
      ),
      yearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year of comic series stories' }),
      ),
      yearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year of comic series stories' }),
      ),
      miniseries: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a miniseries' }),
      ),
      photonovelSeries: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be photonovel series' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ComicSeriesBaseResponseSchema),
})

export const getComicStripHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ComicStripFullResponseSchema),
})

export const getComicStripSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ComicStripBaseResponseSchema),
})

export const postComicStripSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Comic strip title' })),
      publishedYearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year the comic strip was published' }),
      ),
      publishedYearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year the comic strip was published' }),
      ),
      numberOfPagesFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal number of pages' }),
      ),
      numberOfPagesTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Maximal number of pages' }),
      ),
      yearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year of comic strip story' }),
      ),
      yearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year of comic strip story' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ComicStripBaseResponseSchema),
})

export const getCompanyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(CompanyFullResponseSchema),
})

export const getCompanySearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CompanyBaseResponseSchema),
})

export const postCompanySearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Company name' })),
      broadcaster: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a broadcaster' }),
      ),
      collectibleCompany: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a collectible company' }),
      ),
      conglomerate: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a conglomerate' }),
      ),
      digitalVisualEffectsCompany: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a digital visual effects company' }),
      ),
      distributor: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a distributor' }),
      ),
      gameCompany: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a game company' }),
      ),
      filmEquipmentCompany: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a film equipment company' }),
      ),
      makeUpEffectsStudio: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a make-up effects studio' }),
      ),
      mattePaintingCompany: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a matte painting company' }),
      ),
      modelAndMiniatureEffectsCompany: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a model and miniature effects company' }),
      ),
      postProductionCompany: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a post-production company' }),
      ),
      productionCompany: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a production company' }),
      ),
      propCompany: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a prop company' }),
      ),
      recordLabel: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a record label' }),
      ),
      specialEffectsCompany: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a special effects company' }),
      ),
      tvAndFilmProductionCompany: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a TV and film production company' }),
      ),
      videoGameCompany: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a video game company' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CompanyBaseResponseSchema),
})

export const getConflictHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ConflictFullResponseSchema),
})

export const getConflictSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConflictBaseResponseSchema),
})

export const postConflictSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Conflict name' })),
      yearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year of the conflict' }),
      ),
      yearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year of the conflict' }),
      ),
      earthConflict: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an Earth conflict' }),
      ),
      federationWar: Schema.optionalKey(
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
          .annotate({
            description: 'Whether this conflict should be a part of war involving Federation',
          }),
      ),
      klingonWar: Schema.optionalKey(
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
          .annotate({
            description: 'Whether this conflict should be a part of war involving the Klingons',
          }),
      ),
      dominionWarBattle: Schema.optionalKey(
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
          .annotate({ description: 'Whether this conflict should be a Dominion war battle' }),
      ),
      alternateReality: Schema.optionalKey(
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
          .annotate({ description: 'Whether this conflict should be from alternate reality' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConflictBaseResponseSchema),
})

export const getElementHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ElementFullResponseSchema),
})

export const getElementSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ElementBaseResponseSchema),
})

export const postElementSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Element name' })),
      symbol: Schema.optionalKey(Schema.String.annotate({ description: 'Element symbol' })),
      transuranium: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a transuranium' }),
      ),
      gammaSeries: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should belong to Gamma series' }),
      ),
      hypersonicSeries: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should belong to Hypersonic series' }),
      ),
      megaSeries: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should belong to Mega series' }),
      ),
      omegaSeries: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should belong to Omega series' }),
      ),
      transonicSeries: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should belong to Transonic series' }),
      ),
      worldSeries: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should belong to World series' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ElementBaseResponseSchema),
})

export const getEpisodeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EpisodeFullResponseSchema),
})

export const getEpisodeSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EpisodeBaseResponseSchema),
})

export const postEpisodeSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Episode title' })),
      seasonNumberFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal season number' }),
      ),
      seasonNumberTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Maximal season number' }),
      ),
      episodeNumberFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal episode number in season' }),
      ),
      episodeNumberTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Maximal episode number in season' }),
      ),
      productionSerialNumber: Schema.optionalKey(
        Schema.String.annotate({ description: 'Production serial number' }),
      ),
      featureLength: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a feature length episode' }),
      ),
      stardateFrom: Schema.optionalKey(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Starting stardate of episode story' }),
      ),
      stardateTo: Schema.optionalKey(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Ending stardate of episode story' }),
      ),
      yearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year of episode story' }),
      ),
      yearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year of episode story' }),
      ),
      usAirDateFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({
          description: 'Minimal date the episode was first aired in the United States',
        }),
      ),
      usAirDateTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({
          description: 'Maximal date the episode was first aired in the United States',
        }),
      ),
      finalScriptDateFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Minimal date the episode script was completed' }),
      ),
      finalScriptDateTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Maximal date the episode script was completed' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EpisodeBaseResponseSchema),
})

export const getFoodHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(FoodFullResponseSchema),
})

export const getFoodSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FoodBaseResponseSchema),
})

export const postFoodSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Food name' })),
      earthlyOrigin: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be of earthly origin' }),
      ),
      dessert: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a dessert' }),
      ),
      fruit: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a fruit' }),
      ),
      herbOrSpice: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an herb or a spice' }),
      ),
      sauce: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a sauce' }),
      ),
      soup: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a soup' }),
      ),
      beverage: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a beverage' }),
      ),
      alcoholicBeverage: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an alcoholic beverage' }),
      ),
      juice: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a juice' }),
      ),
      tea: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a tea' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FoodBaseResponseSchema),
})

export const getLiteratureHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LiteratureFullResponseSchema),
})

export const getLiteratureSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LiteratureBaseResponseSchema),
})

export const postLiteratureSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Literature title' })),
      earthlyOrigin: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be of earthly origin' }),
      ),
      shakespeareanWork: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a Shakespearean work' }),
      ),
      report: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a report' }),
      ),
      scientificLiterature: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a scientific literature' }),
      ),
      technicalManual: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a technical manual' }),
      ),
      religiousLiterature: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a religious literature' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LiteratureBaseResponseSchema),
})

export const getLocationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LocationFullResponseSchema),
})

export const getLocationSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LocationBaseResponseSchema),
})

export const postLocationSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Location name' })),
      earthlyLocation: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an earthly location' }),
      ),
      fictionalLocation: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a fictional location' }),
      ),
      religiousLocation: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a religious location' }),
      ),
      geographicalLocation: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a geographical location' }),
      ),
      bodyOfWater: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a body of water' }),
      ),
      country: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a country' }),
      ),
      subnationalEntity: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a subnational entity' }),
      ),
      settlement: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a settlement' }),
      ),
      usSettlement: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a US settlement' }),
      ),
      bajoranSettlement: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a Bajoran settlement' }),
      ),
      colony: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a colony' }),
      ),
      landform: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a landform' }),
      ),
      landmark: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a landmark' }),
      ),
      road: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a road' }),
      ),
      structure: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a structure' }),
      ),
      shipyard: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a shipyard' }),
      ),
      buildingInterior: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a building interior' }),
      ),
      establishment: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a establishment' }),
      ),
      medicalEstablishment: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a medical establishment' }),
      ),
      ds9Establishment: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a DS9 establishment' }),
      ),
      school: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a school' }),
      ),
      mirror: Schema.optionalKey(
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
          .annotate({ description: 'Whether this location should be from mirror universe' }),
      ),
      alternateReality: Schema.optionalKey(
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
          .annotate({ description: 'Whether this location should be from alternate reality' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LocationBaseResponseSchema),
})

export const getMagazineHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(MagazineFullResponseSchema),
})

export const getMagazineSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MagazineBaseResponseSchema),
})

export const postMagazineSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Magazine title' })),
      publishedYearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year the magazine was published' }),
      ),
      publishedYearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year the magazine was published' }),
      ),
      numberOfPagesFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal number of pages' }),
      ),
      numberOfPagesTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Maximal number of pages' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MagazineBaseResponseSchema),
})

export const getMagazineSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(MagazineSeriesFullResponseSchema),
})

export const getMagazineSeriesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MagazineSeriesBaseResponseSchema),
})

export const postMagazineSeriesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Magazine series title' })),
      publishedYearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year the magazine series was published' }),
      ),
      publishedYearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year the magazine series was published' }),
      ),
      numberOfIssuesFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal number of issues' }),
      ),
      numberOfIssuesTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Maximal number of issues' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MagazineSeriesBaseResponseSchema),
})

export const getMaterialHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(MaterialFullResponseSchema),
})

export const getMaterialSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MaterialBaseResponseSchema),
})

export const postMaterialSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Material name' })),
      chemicalCompound: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a chemical compound' }),
      ),
      biochemicalCompound: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a biochemical compound' }),
      ),
      drug: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a drug' }),
      ),
      poisonousSubstance: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a poisonous substance' }),
      ),
      explosive: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an explosive' }),
      ),
      gemstone: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a gemstone' }),
      ),
      alloyOrComposite: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an alloy or a composite' }),
      ),
      fuel: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a fuel' }),
      ),
      mineral: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a mineral' }),
      ),
      preciousMaterial: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a precious material' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MaterialBaseResponseSchema),
})

export const getMedicalConditionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(MedicalConditionFullResponseSchema),
})

export const getMedicalConditionSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MedicalConditionBaseResponseSchema),
})

export const postMedicalConditionSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Medical condition name' })),
      psychologicalCondition: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a psychological condition' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MedicalConditionBaseResponseSchema),
})

export const getMovieHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(MovieFullResponseSchema),
})

export const getMovieSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(MovieBaseResponseSchema),
})

export const postMovieSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Movie title' })),
      stardateFrom: Schema.optionalKey(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Starting stardate of movie story' }),
      ),
      stardateTo: Schema.optionalKey(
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
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ description: 'Ending stardate of movie story' }),
      ),
      yearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year of movie story' }),
      ),
      yearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year of movie story' }),
      ),
      usReleaseDateFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({
          description: 'Minimal date the movie was first released in the United States',
        }),
      ),
      usReleaseDateTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({
          description: 'Maximal date the movie was first released in the United States',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MovieBaseResponseSchema),
})

export const getOccupationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(OccupationFullResponseSchema),
})

export const getOccupationSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OccupationBaseResponseSchema),
})

export const postOccupationSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Occupation name' })),
      legalOccupation: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a legal occupation' }),
      ),
      medicalOccupation: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a medical occupation' }),
      ),
      scientificOccupation: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a scientific occupation' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OccupationBaseResponseSchema),
})

export const getOrganizationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationFullResponseSchema),
})

export const getOrganizationSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationBaseResponseSchema),
})

export const postOrganizationSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Organization name' })),
      government: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a government' }),
      ),
      intergovernmentalOrganization: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an intergovernmental organization' }),
      ),
      researchOrganization: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a research organization' }),
      ),
      sportOrganization: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a sport organization' }),
      ),
      medicalOrganization: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a medical organization' }),
      ),
      militaryOrganization: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a military organization' }),
      ),
      militaryUnit: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a military unit' }),
      ),
      governmentAgency: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a government agency' }),
      ),
      lawEnforcementAgency: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a law enforcement agency' }),
      ),
      prisonOrPenalColony: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a prison or penal colony' }),
      ),
      mirror: Schema.optionalKey(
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
          .annotate({ description: 'Whether this organization should be from mirror universe' }),
      ),
      alternateReality: Schema.optionalKey(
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
          .annotate({ description: 'Whether this organization should be from alternate reality' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationBaseResponseSchema),
})

export const getPerformerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(PerformerFullResponseSchema),
})

export const getPerformerSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PerformerBaseResponseSchema),
})

export const postPerformerSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Performer name' })),
      birthName: Schema.optionalKey(
        Schema.String.annotate({ description: 'Performer birth name' }),
      ),
      gender: Schema.optionalKey(Schema.String.annotate({ description: 'Performer gender' })),
      dateOfBirthFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Minimal date the performer was born' }),
      ),
      dateOfBirthTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Maximal date the performer was born' }),
      ),
      placeOfBirth: Schema.optionalKey(
        Schema.String.annotate({ description: 'Place the performer was born' }),
      ),
      dateOfDeathFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Minimal date the performer died' }),
      ),
      dateOfDeathTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Maximal date the performer died' }),
      ),
      placeOfDeath: Schema.optionalKey(
        Schema.String.annotate({ description: 'Place the performer died' }),
      ),
      animalPerformer: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an animal performer' }),
      ),
      disPerformer: Schema.optionalKey(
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
          .annotate({
            description: 'Whether it should be a performer that appeared in Star Trek: Discovery',
          }),
      ),
      ds9Performer: Schema.optionalKey(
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
          .annotate({
            description:
              'Whether it should be a performer that appeared in Star Trek: Deep Space Nine',
          }),
      ),
      entPerformer: Schema.optionalKey(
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
          .annotate({
            description: 'Whether it should be a performer that appeared in Star Trek: Enterprise',
          }),
      ),
      filmPerformer: Schema.optionalKey(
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
          .annotate({
            description: 'Whether it should be a performer that appeared in a Star Trek movie',
          }),
      ),
      standInPerformer: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a stand-in performer' }),
      ),
      stuntPerformer: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a stunt performer' }),
      ),
      tasPerformer: Schema.optionalKey(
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
          .annotate({
            description:
              'Whether it should be a performer that appeared in Star Trek: The Animated Series',
          }),
      ),
      tngPerformer: Schema.optionalKey(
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
          .annotate({
            description:
              'Whether it should be a performer that appeared in Star Trek: The Next Generation',
          }),
      ),
      tosPerformer: Schema.optionalKey(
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
          .annotate({
            description:
              'Whether it should be a performer that appeared in Star Trek: The Original Series',
          }),
      ),
      videoGamePerformer: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a video game performer' }),
      ),
      voicePerformer: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a voice performer' }),
      ),
      voyPerformer: Schema.optionalKey(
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
          .annotate({
            description: 'Whether it should be a performer that appeared in Star Trek: Voyager',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PerformerBaseResponseSchema),
})

export const getSeasonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SeasonFullResponseSchema),
})

export const getSeasonSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeasonBaseResponseSchema),
})

export const postSeasonSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Season title' })),
      seasonNumberFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal season number' }),
      ),
      seasonNumberTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Maximal season number' }),
      ),
      numberOfEpisodesFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal number of episodes in season' }),
      ),
      numberOfEpisodesTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Maximal number of episodes in season' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeasonBaseResponseSchema),
})

export const getSeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SeriesFullResponseSchema),
})

export const getSeriesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeriesBaseResponseSchema),
})

export const postSeriesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Series title' })),
      abbreviation: Schema.optionalKey(
        Schema.String.annotate({ description: 'Series abbreviation' }),
      ),
      productionStartYearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal year the series production started' }),
      ),
      productionStartYearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Maximal year the series production started' }),
      ),
      productionEndYearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal year the series production ended' }),
      ),
      productionEndYearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Maximal year the series production ended' }),
      ),
      originalRunStartDateFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Minimal date the series originally ran from' }),
      ),
      originalRunStartDateTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Maximal date the series originally ran from' }),
      ),
      originalRunEndDateFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Minimal date the series originally ran to' }),
      ),
      originalRunEndDateTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Maximal date the series originally ran to' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SeriesBaseResponseSchema),
})

export const getSoundtrackHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SoundtrackFullResponseSchema),
})

export const getSoundtrackSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SoundtrackBaseResponseSchema),
})

export const postSoundtrackSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Soundtrack title' })),
      releaseDateFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Minimal release date' }),
      ),
      releaseDateTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Maximal release date' }),
      ),
      lengthFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal length, in seconds' }),
      ),
      lengthTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Maximal length, in seconds' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SoundtrackBaseResponseSchema),
})

export const getSpacecraftHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SpacecraftFullResponseSchema),
})

export const getSpacecraftSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpacecraftBaseResponseSchema),
})

export const postSpacecraftSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Spacecraft name' })),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpacecraftBaseResponseSchema),
})

export const getSpacecraftClassHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SpacecraftClassFullResponseSchema),
})

export const getSpacecraftClassSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpacecraftClassBaseResponseSchema),
})

export const postSpacecraftClassSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Spacecraft class name' })),
      warpCapableSpecies: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a warp-capable spacecraft class' }),
      ),
      alternateReality: Schema.optionalKey(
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
          .annotate({
            description: 'Whether this spacecraft class should be from alternate reality',
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpacecraftClassBaseResponseSchema),
})

export const getSpeciesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SpeciesFullResponseSchema),
})

export const getSpeciesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpeciesBaseResponseSchema),
})

export const postSpeciesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Species name' })),
      extinctSpecies: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an extinct species' }),
      ),
      warpCapableSpecies: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a warp-capable species' }),
      ),
      extraGalacticSpecies: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be an extra-galactic species' }),
      ),
      humanoidSpecies: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a humanoid species' }),
      ),
      reptilianSpecies: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a reptilian species' }),
      ),
      nonCorporealSpecies: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a non-corporeal species' }),
      ),
      shapeshiftingSpecies: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a shapeshifting species' }),
      ),
      spaceborneSpecies: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a spaceborne species' }),
      ),
      telepathicSpecies: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a telepathic species' }),
      ),
      transDimensionalSpecies: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a trans-dimensional species' }),
      ),
      unnamedSpecies: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a unnamed species' }),
      ),
      alternateReality: Schema.optionalKey(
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
          .annotate({ description: 'Whether this species should be from alternate reality' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpeciesBaseResponseSchema),
})

export const getStaffHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(StaffFullResponseSchema),
})

export const getStaffSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(StaffBaseResponseSchema),
})

export const postStaffSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Staff name' })),
      birthName: Schema.optionalKey(Schema.String.annotate({ description: 'Staff birth name' })),
      gender: Schema.optionalKey(Schema.String.annotate({ description: 'Staff gender' })),
      dateOfBirthFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Minimal date the staff was born' }),
      ),
      dateOfBirthTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Maximal date the staff was born' }),
      ),
      placeOfBirth: Schema.optionalKey(
        Schema.String.annotate({ description: 'Place the staff was born' }),
      ),
      dateOfDeathFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Minimal date the staff died' }),
      ),
      dateOfDeathTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Maximal date the staff died' }),
      ),
      placeOfDeath: Schema.optionalKey(
        Schema.String.annotate({ description: 'Place the staff died' }),
      ),
      artDepartment: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be from art department' }),
      ),
      artDirector: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be an art director' }),
      ),
      productionDesigner: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a production designer' }),
      ),
      cameraAndElectricalDepartment: Schema.optionalKey(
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
          .annotate({
            description: 'Whether this person should be from camera and electrical department',
          }),
      ),
      cinematographer: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a cinematographer' }),
      ),
      castingDepartment: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be from casting department' }),
      ),
      costumeDepartment: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be from costume department' }),
      ),
      costumeDesigner: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a custume designer' }),
      ),
      director: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a director' }),
      ),
      assistantOrSecondUnitDirector: Schema.optionalKey(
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
          .annotate({
            description:
              'Whether this person should be an assistant or secound unit director director',
          }),
      ),
      exhibitAndAttractionStaff: Schema.optionalKey(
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
          .annotate({
            description: 'Whether this person should be an exhibit and attraction staff',
          }),
      ),
      filmEditor: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a film editor' }),
      ),
      linguist: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a linguist' }),
      ),
      locationStaff: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a location staff' }),
      ),
      makeupStaff: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a make-up staff' }),
      ),
      musicDepartment: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be from music department' }),
      ),
      composer: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a composer' }),
      ),
      personalAssistant: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a personal assistant' }),
      ),
      producer: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a producer' }),
      ),
      productionAssociate: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a production associate' }),
      ),
      productionStaff: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a production staff' }),
      ),
      publicationStaff: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a publication staff' }),
      ),
      scienceConsultant: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a science consultant' }),
      ),
      soundDepartment: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be from sound department' }),
      ),
      specialAndVisualEffectsStaff: Schema.optionalKey(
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
          .annotate({
            description: 'Whether this person should be a special and visual effects staff',
          }),
      ),
      author: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be an author' }),
      ),
      audioAuthor: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be an audio author' }),
      ),
      calendarArtist: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a calendar artist' }),
      ),
      comicArtist: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a comic artist' }),
      ),
      comicAuthor: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a comic author' }),
      ),
      comicColorArtist: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a comic color artist' }),
      ),
      comicInteriorArtist: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a comic interior artist' }),
      ),
      comicInkArtist: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a comic ink artist' }),
      ),
      comicPencilArtist: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a comic pencil artist' }),
      ),
      comicLetterArtist: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a comic letter artist' }),
      ),
      comicStripArtist: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a comic strip artist' }),
      ),
      gameArtist: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a game artist' }),
      ),
      gameAuthor: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a game author' }),
      ),
      novelArtist: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a novel artist' }),
      ),
      novelAuthor: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a novel author' }),
      ),
      referenceArtist: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a reference artist' }),
      ),
      referenceAuthor: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a reference author' }),
      ),
      publicationArtist: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a publication artist' }),
      ),
      publicationDesigner: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a publication designer' }),
      ),
      publicationEditor: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a publication editor' }),
      ),
      publicityArtist: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a publicity artist' }),
      ),
      cbsDigitalStaff: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a part of CBS digital staff' }),
      ),
      ilmProductionStaff: Schema.optionalKey(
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
          .annotate({
            description: 'Whether this person should be a part of ILM production staff',
          }),
      ),
      specialFeaturesStaff: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a special features artist' }),
      ),
      storyEditor: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a story editor' }),
      ),
      studioExecutive: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a studio executive' }),
      ),
      stuntDepartment: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be from stunt department' }),
      ),
      transportationDepartment: Schema.optionalKey(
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
          .annotate({
            description: 'Whether this person should be from transportation department',
          }),
      ),
      videoGameProductionStaff: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person is video game production staff' }),
      ),
      writer: Schema.optionalKey(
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
          .annotate({ description: 'Whether this person should be a writer' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(StaffBaseResponseSchema),
})

export const getTechnologyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(TechnologyFullResponseSchema),
})

export const getTechnologySearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TechnologyBaseResponseSchema),
})

export const postTechnologySearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Technology name' })),
      borgTechnology: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a Borg technology' }),
      ),
      borgComponent: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a Borg component' }),
      ),
      communicationsTechnology: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a communications technology' }),
      ),
      computerTechnology: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a computer technology' }),
      ),
      computerProgramming: Schema.optionalKey(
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
          .annotate({
            description: 'Whether it should be a technology related to computer programming',
          }),
      ),
      subroutine: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a subroutine' }),
      ),
      database: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a database' }),
      ),
      energyTechnology: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a energy technology' }),
      ),
      fictionalTechnology: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a fictional technology' }),
      ),
      holographicTechnology: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a holographic technology' }),
      ),
      identificationTechnology: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a identification technology' }),
      ),
      lifeSupportTechnology: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a life support technology' }),
      ),
      sensorTechnology: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a sensor technology' }),
      ),
      shieldTechnology: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a shield technology' }),
      ),
      tool: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a tool' }),
      ),
      culinaryTool: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a culinary tool' }),
      ),
      engineeringTool: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a engineering tool' }),
      ),
      householdTool: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a household tool' }),
      ),
      medicalEquipment: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a medical equipment' }),
      ),
      transporterTechnology: Schema.optionalKey(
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
          .annotate({ description: "Whether it's a transporter technology" }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TechnologyBaseResponseSchema),
})

export const getTitleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(TitleFullResponseSchema),
})

export const getTitleSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TitleBaseResponseSchema),
})

export const postTitleSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Title name' })),
      militaryRank: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a military rank' }),
      ),
      fleetRank: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a fleet rank' }),
      ),
      religiousTitle: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a religious title' }),
      ),
      position: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a position' }),
      ),
      mirror: Schema.optionalKey(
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
          .annotate({ description: 'Whether this title should be from mirror universe' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TitleBaseResponseSchema),
})

export const getTradingCardHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(TradingCardFullResponseSchema),
})

export const getTradingCardSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TradingCardBaseResponseSchema),
})

export const postTradingCardSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Trading card name' })),
      tradingCardDeckUid: Schema.optionalKey(
        Schema.String.annotate({ description: 'UID of trading card deck' }),
      ),
      tradingCardSetUid: Schema.optionalKey(
        Schema.String.annotate({ description: 'UID of trading card set' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TradingCardBaseResponseSchema),
})

export const getTradingCardDeckHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(TradingCardDeckFullResponseSchema),
})

export const getTradingCardDeckSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TradingCardDeckBaseResponseSchema),
})

export const postTradingCardDeckSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Trading card deck name' })),
      tradingCardSetUid: Schema.optionalKey(
        Schema.String.annotate({ description: 'UID of trading card set' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TradingCardDeckBaseResponseSchema),
})

export const getTradingCardSetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(TradingCardSetFullResponseSchema),
})

export const getTradingCardSetSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TradingCardSetBaseResponseSchema),
})

export const postTradingCardSetSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Trading card set name' })),
      releaseYearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year the trading card set was released' }),
      ),
      releaseYearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year the trading card set was released' }),
      ),
      cardsPerPackFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal number of cards per deck' }),
      ),
      cardsPerPackTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal number of cards per deck' }),
      ),
      packsPerBoxFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal number of packs per box' }),
      ),
      packsPerBoxTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal number of packs per box' }),
      ),
      boxesPerCaseFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal number of boxes per case' }),
      ),
      boxesPerCaseTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal number of boxes per case' }),
      ),
      productionRunFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal production run' }),
      ),
      productionRunTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal production run' }),
      ),
      productionRunUnit: Schema.optionalKey(
        Schema.String.annotate({ description: 'Production run unit' }),
      ),
      cardWidthFrom: Schema.optionalKey(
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
          .annotate({ description: 'Minimal card width, in inches' }),
      ),
      cardWidthTo: Schema.optionalKey(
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
          .annotate({ description: 'Minimal card width, in inches' }),
      ),
      cardHeightFrom: Schema.optionalKey(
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
          .annotate({ description: 'Minimal card height, in inches' }),
      ),
      cardHeightTo: Schema.optionalKey(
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
          .annotate({ description: 'Minimal card height, in inches' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TradingCardSetBaseResponseSchema),
})

export const getVideoGameHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(VideoGameFullResponseSchema),
})

export const getVideoGameSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoGameBaseResponseSchema),
})

export const postVideoGameSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Video game title' })),
      releaseDateFrom: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Minimal date the video game was first released' }),
      ),
      releaseDateTo: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'Minimal date the video game was first released' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoGameBaseResponseSchema),
})

export const getVideoReleaseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(VideoReleaseFullResponseSchema),
})

export const getVideoReleaseSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoReleaseBaseResponseSchema),
})

export const postVideoReleaseSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Video release title' })),
      yearFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Starting year of video release story' }),
      ),
      yearTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Ending year of video release story' }),
      ),
      runTimeFrom: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal run time, in minutes' }),
      ),
      runTimeTo: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ description: 'Minimal run time, in minutes' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VideoReleaseBaseResponseSchema),
})

export const getWeaponHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(WeaponFullResponseSchema),
})

export const getWeaponSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WeaponBaseResponseSchema),
})

export const postWeaponSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pageNumber: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt32()),
      ),
      sort: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Weapon name' })),
      handHeldWeapon: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a hand-help weapon' }),
      ),
      laserTechnology: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a laser technology' }),
      ),
      plasmaTechnology: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a plasma technology' }),
      ),
      photonicTechnology: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a photonic technology' }),
      ),
      phaserTechnology: Schema.optionalKey(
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
          .annotate({ description: 'Whether it should be a phaser technology' }),
      ),
      mirror: Schema.optionalKey(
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
          .annotate({ description: 'Whether this weapon should be from mirror universe' }),
      ),
      alternateReality: Schema.optionalKey(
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
          .annotate({ description: 'Whether this weapon should be from alternate reality' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WeaponBaseResponseSchema),
})
