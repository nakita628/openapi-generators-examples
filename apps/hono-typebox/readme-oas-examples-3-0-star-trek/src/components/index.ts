import { Type, type Static } from 'typebox'

export const AnimalHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Animal unique ID' }),
    name: Type.String({ description: 'Animal name' }),
  },
  { description: 'Header animal, embedded in other objects' },
)

export type AnimalHeader = Static<typeof AnimalHeaderSchema>

export const AnimalBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Animal unique ID' }),
    name: Type.String({ description: 'Animal name' }),
    earthAnimal: Type.Optional(Type.Boolean({ description: "Whether it's an earth animal" })),
    earthInsect: Type.Optional(Type.Boolean({ description: "Whether it's an earth insect" })),
    avian: Type.Optional(Type.Boolean({ description: "Whether it's an avian" })),
    canine: Type.Optional(Type.Boolean({ description: "Whether it's a canine" })),
    feline: Type.Optional(Type.Boolean({ description: "Whether it's a feline" })),
  },
  { description: 'Base animal, returned in search results' },
)

export type AnimalBase = Static<typeof AnimalBaseSchema>

export const AnimalFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Animal unique ID' }),
    name: Type.String({ description: 'Animal name' }),
    earthAnimal: Type.Optional(Type.Boolean({ description: "Whether it's an earth animal" })),
    earthInsect: Type.Optional(Type.Boolean({ description: "Whether it's an earth insect" })),
    avian: Type.Optional(Type.Boolean({ description: "Whether it's an avian" })),
    canine: Type.Optional(Type.Boolean({ description: "Whether it's a canine" })),
    feline: Type.Optional(Type.Boolean({ description: "Whether it's a feline" })),
  },
  { description: 'Full animal, returned when queried using UID' },
)

export type AnimalFull = Static<typeof AnimalFullSchema>

export const ResponsePageSchema = Type.Object(
  {
    pageNumber: Type.Optional(Type.Integer({ description: 'Zero-based page number' })),
    pageSize: Type.Optional(Type.Integer({ description: 'Page size' })),
    numberOfElements: Type.Optional(Type.Integer({ description: 'Number of elements in page' })),
    totalElements: Type.Optional(Type.Integer({ description: 'Total elements found' })),
    totalPages: Type.Optional(Type.Integer({ description: 'Total pages found' })),
    firstPage: Type.Optional(Type.Boolean({ description: 'Whether it is the first page' })),
    lastPage: Type.Optional(Type.Boolean({ description: 'Whether it is the last page' })),
  },
  { description: 'Object describing response page' },
)

export type ResponsePage = Static<typeof ResponsePageSchema>

export const ResponseSortDirectionSchema = Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
  description: 'Sort direction',
})

export type ResponseSortDirection = Static<typeof ResponseSortDirectionSchema>

export const ResponseSortClauseSchema = Type.Object(
  {
    name: Type.String({ description: 'Field name results are sorted by' }),
    direction: ResponseSortDirectionSchema,
    clauseOrder: Type.Integer({ description: 'Order in which this clause was applied' }),
  },
  { description: 'Single response sort clause' },
)

export type ResponseSortClause = Static<typeof ResponseSortClauseSchema>

export const ResponseSortSchema = Type.Object(
  {
    clauses: Type.Optional(
      Type.Array(ResponseSortClauseSchema, { description: 'List of response sort rules' }),
    ),
  },
  { description: 'Response sort' },
)

export type ResponseSort = Static<typeof ResponseSortSchema>

export const AnimalBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    animals: Type.Optional(
      Type.Array(AnimalBaseSchema, { description: 'List of animals matching given criteria' }),
    ),
  },
  { description: 'Response object for animals search' },
)

export type AnimalBaseResponse = Static<typeof AnimalBaseResponseSchema>

export const AnimalFullResponseSchema = Type.Object(
  { animal: Type.Optional(AnimalFullSchema) },
  { description: 'Response object for single animal query' },
)

export type AnimalFullResponse = Static<typeof AnimalFullResponseSchema>

export const AstronomicalObjectHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: "Astronomical object's unique ID" }),
    name: Type.String({ description: 'Astronomical object name' }),
  },
  { description: 'Header astronomical object, embedded in other objects' },
)

export type AstronomicalObjectHeader = Static<typeof AstronomicalObjectHeaderSchema>

export const AstronomicalObjectTypeSchema = Type.Union(
  [
    Type.Literal('PLANET'),
    Type.Literal('D_CLASS_PLANET'),
    Type.Literal('H_CLASS_PLANET'),
    Type.Literal('GAS_GIANT_PLANET'),
    Type.Literal('K_CLASS_PLANET'),
    Type.Literal('L_CLASS_PLANET'),
    Type.Literal('M_CLASS_PLANET'),
    Type.Literal('Y_CLASS_PLANET'),
    Type.Literal('ROGUE_PLANET'),
    Type.Literal('ARTIFICIAL_PLANET'),
    Type.Literal('ASTEROID'),
    Type.Literal('ASTEROIDAL_MOON'),
    Type.Literal('ASTEROID_BELT'),
    Type.Literal('CLUSTER'),
    Type.Literal('COMET'),
    Type.Literal('CONSTELLATION'),
    Type.Literal('GALAXY'),
    Type.Literal('MOON'),
    Type.Literal('M_CLASS_MOON'),
    Type.Literal('NEBULA'),
    Type.Literal('PLANETOID'),
    Type.Literal('D_CLASS_PLANETOID'),
    Type.Literal('QUASAR'),
    Type.Literal('STAR'),
    Type.Literal('STAR_SYSTEM'),
    Type.Literal('SECTOR'),
    Type.Literal('REGION'),
  ],
  { description: 'Astronomical object type' },
)

export type AstronomicalObjectType = Static<typeof AstronomicalObjectTypeSchema>

export const AstronomicalObjectBaseSchema = Type.Object(
  {
    uid: Type.String({ description: "Astronomical object's unique ID" }),
    name: Type.String({ description: 'Astronomical object name' }),
    astronomicalObjectType: AstronomicalObjectTypeSchema,
    location: Type.Optional(AstronomicalObjectHeaderSchema),
  },
  { description: 'Base astronomical object, returned in search results' },
)

export type AstronomicalObjectBase = Static<typeof AstronomicalObjectBaseSchema>

export const AstronomicalObjectFullSchema = Type.Object(
  {
    uid: Type.String({ description: "Astronomical object's unique ID" }),
    name: Type.String({ description: 'Astronomical object name' }),
    astronomicalObjectType: AstronomicalObjectTypeSchema,
    location: Type.Optional(AstronomicalObjectBaseSchema),
    astronomicalObjects: Type.Optional(
      Type.Array(AstronomicalObjectBaseSchema, {
        description:
          'Astronomical objects located in this astronomical object, like planets in a star system',
      }),
    ),
  },
  { description: 'Full astronomical object, returned when queried using UID' },
)

export type AstronomicalObjectFull = Static<typeof AstronomicalObjectFullSchema>

export const AstronomicalObjectBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    astronomicalObjects: Type.Optional(
      Type.Array(AstronomicalObjectBaseSchema, {
        description: 'List of astronomical objects matching given criteria',
      }),
    ),
  },
  { description: 'Response object for astronomical objects search' },
)

export type AstronomicalObjectBaseResponse = Static<typeof AstronomicalObjectBaseResponseSchema>

export const AstronomicalObjectFullResponseSchema = Type.Object(
  { astronomicalObject: Type.Optional(AstronomicalObjectFullSchema) },
  { description: 'Response object for single astronomical object query' },
)

export type AstronomicalObjectFullResponse = Static<typeof AstronomicalObjectFullResponseSchema>

export const BloodTypeSchema = Type.Union(
  [Type.Literal('B_NEGATIVE'), Type.Literal('O_NEGATIVE'), Type.Literal('T_NEGATIVE')],
  { description: 'Blood type' },
)

export type BloodType = Static<typeof BloodTypeSchema>

export const BookHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Book unique ID' }),
    title: Type.String({ description: 'Book title' }),
  },
  { description: 'Header book, embedded in other objects' },
)

export type BookHeader = Static<typeof BookHeaderSchema>

export const BookBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Book unique ID' }),
    title: Type.String({ description: 'Book title' }),
    publishedYear: Type.Optional(Type.Integer({ description: 'Year the book was published' })),
    publishedMonth: Type.Optional(Type.Integer({ description: 'Month the book was published' })),
    publishedDay: Type.Optional(Type.Integer({ description: 'Day the book was published' })),
    numberOfPages: Type.Optional(Type.Integer({ description: 'Number of pages' })),
    stardateFrom: Type.Optional(Type.Number({ description: 'Starting stardate of book story' })),
    stardateTo: Type.Optional(Type.Number({ description: 'Ending stardate of book story' })),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of book story' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of book story' })),
    novel: Type.Boolean({ description: "Whether it's a novel" }),
    referenceBook: Type.Boolean({ description: "Whether it's a reference book" }),
    biographyBook: Type.Boolean({ description: "Whether it's a biography book" }),
    rolePlayingBook: Type.Boolean({ description: "Whether it's a role playing book" }),
    eBook: Type.Boolean({ description: "Whether it's an eBook" }),
    anthology: Type.Boolean({ description: "Whether it's an anthology" }),
    novelization: Type.Boolean({ description: "Whether it's a novelization" }),
    audiobook: Type.Boolean({
      description:
        "Whether it's an audiobook, or has been release as an audiobook in addition to other form",
    }),
    audiobookAbridged: Type.Boolean({
      description: "If it's an audiobook, whether it's been abridged",
    }),
    audiobookPublishedYear: Type.Optional(
      Type.Integer({ description: 'Year the audiobook was published' }),
    ),
    audiobookPublishedMonth: Type.Optional(
      Type.Integer({ description: 'Month the audiobook was published' }),
    ),
    audiobookPublishedDay: Type.Optional(
      Type.Integer({ description: 'Day the audiobook was published' }),
    ),
    audiobookRunTime: Type.Optional(
      Type.Integer({ description: 'Audiobook run time, in minutes' }),
    ),
    productionNumber: Type.Optional(Type.String({ description: "Book's production number" })),
  },
  { description: 'Base book, returned in search results' },
)

export type BookBase = Static<typeof BookBaseSchema>

export const BookSeriesBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Book series unique ID' }),
    title: Type.String({ description: 'Book series title' }),
    publishedYearFrom: Type.Optional(
      Type.Integer({ description: 'Year from which the book series was published' }),
    ),
    publishedMonthFrom: Type.Optional(
      Type.Integer({ description: 'Month from which the book series was published' }),
    ),
    publishedYearTo: Type.Optional(
      Type.Integer({ description: 'Year to which the book series was published' }),
    ),
    publishedMonthTo: Type.Optional(
      Type.Integer({ description: 'Month to which the book series was published' }),
    ),
    numberOfBooks: Type.Optional(Type.Integer({ description: 'Number of pages' })),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of book series stories' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of book series stories' })),
    miniseries: Type.Optional(Type.Boolean({ description: "Whether it's a miniseries" })),
    eBookSeries: Type.Optional(Type.Boolean({ description: "Whether it's a e-book series" })),
  },
  { description: 'Base book series, returned in search results' },
)

export type BookSeriesBase = Static<typeof BookSeriesBaseSchema>

export const GenderSchema = Type.Union([Type.Literal('F'), Type.Literal('M')], {
  description: 'Gender',
})

export type Gender = Static<typeof GenderSchema>

export const StaffBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Staff unique ID' }),
    name: Type.String({ description: 'Staff name' }),
    birthName: Type.Optional(Type.String({ description: 'Staff birth name' })),
    gender: Type.Optional(GenderSchema),
    dateOfBirth: Type.Optional(
      Type.String({ format: 'date', description: 'Date the staff was born' }),
    ),
    placeOfBirth: Type.Optional(Type.String({ description: 'Place the staff was born' })),
    dateOfDeath: Type.Optional(Type.String({ format: 'date', description: 'Date the staff died' })),
    placeOfDeath: Type.Optional(Type.String({ description: 'Place the staff died' })),
    artDepartment: Type.Optional(
      Type.Boolean({ description: 'Whether this person if from art department' }),
    ),
    artDirector: Type.Optional(
      Type.Boolean({ description: 'Whether this person is an art director' }),
    ),
    productionDesigner: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a production designer' }),
    ),
    cameraAndElectricalDepartment: Type.Optional(
      Type.Boolean({ description: 'Whether this person is from camera and electrical department' }),
    ),
    cinematographer: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a cinematographer' }),
    ),
    castingDepartment: Type.Optional(
      Type.Boolean({ description: 'Whether this person is from casting department' }),
    ),
    costumeDepartment: Type.Optional(
      Type.Boolean({ description: 'Whether this person is from costume department' }),
    ),
    costumeDesigner: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a custume designer' }),
    ),
    director: Type.Optional(Type.Boolean({ description: 'Whether this person is a director' })),
    assistantOrSecondUnitDirector: Type.Optional(
      Type.Boolean({
        description: 'Whether this person is an assistant or secound unit director director',
      }),
    ),
    exhibitAndAttractionStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is an exhibit and tttraction staff' }),
    ),
    filmEditor: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a film editor' }),
    ),
    linguist: Type.Optional(Type.Boolean({ description: 'Whether this person is a linguist' })),
    locationStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a location staff' }),
    ),
    makeupStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a make-up staff' }),
    ),
    musicDepartment: Type.Optional(
      Type.Boolean({ description: 'Whether this person is from music department' }),
    ),
    composer: Type.Optional(Type.Boolean({ description: 'Whether this person is a composer' })),
    personalAssistant: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a personal assistant' }),
    ),
    producer: Type.Optional(Type.Boolean({ description: 'Whether this person is a producer' })),
    productionAssociate: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a production associate' }),
    ),
    productionStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a production staff' }),
    ),
    publicationStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a publication staff' }),
    ),
    scienceConsultant: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a science consultant' }),
    ),
    soundDepartment: Type.Optional(
      Type.Boolean({ description: 'Whether this person is from sound department' }),
    ),
    specialAndVisualEffectsStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a special and visual effects staff' }),
    ),
    author: Type.Optional(Type.Boolean({ description: 'Whether this person is an author' })),
    audioAuthor: Type.Optional(
      Type.Boolean({ description: 'Whether this person is an audio author' }),
    ),
    calendarArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a calendar artist' }),
    ),
    comicArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a comic artist' }),
    ),
    comicAuthor: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a comic author' }),
    ),
    comicColorArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a comic color artist' }),
    ),
    comicInteriorArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a comic interior artist' }),
    ),
    comicInkArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a comic ink artist' }),
    ),
    comicPencilArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a comic pencil artist' }),
    ),
    comicLetterArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a comic letter artist' }),
    ),
    comicStripArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a comic strip artist' }),
    ),
    gameArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a game artist' }),
    ),
    gameAuthor: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a game author' }),
    ),
    novelArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a novel artist' }),
    ),
    novelAuthor: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a novel author' }),
    ),
    referenceArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a reference artist' }),
    ),
    referenceAuthor: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a reference author' }),
    ),
    publicationArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a publication artist' }),
    ),
    publicationDesigner: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a publication designer' }),
    ),
    publicationEditor: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a publication editor' }),
    ),
    publicityArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a publication artist' }),
    ),
    cbsDigitalStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a part of CBS digital staff' }),
    ),
    ilmProductionStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a part of ILM production staff' }),
    ),
    specialFeaturesStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a special features artist' }),
    ),
    storyEditor: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a story editor' }),
    ),
    studioExecutive: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a studio executive' }),
    ),
    stuntDepartment: Type.Optional(
      Type.Boolean({ description: 'Whether this person is from stunt department' }),
    ),
    transportationDepartment: Type.Optional(
      Type.Boolean({ description: 'Whether this person is from transportation department' }),
    ),
    videoGameProductionStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is video game production staff' }),
    ),
    writer: Type.Optional(Type.Boolean({ description: 'Whether this person is a writer' })),
  },
  { description: 'Base staff, returned in search results' },
)

export type StaffBase = Static<typeof StaffBaseSchema>

export const CompanyBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Company unique ID' }),
    name: Type.String({ description: 'Company name' }),
    broadcaster: Type.Optional(Type.Boolean({ description: "Whether it's a broadcaster" })),
    collectibleCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a collectible company" }),
    ),
    conglomerate: Type.Optional(Type.Boolean({ description: "Whether it's a conglomerate" })),
    digitalVisualEffectsCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a digital visual effects company" }),
    ),
    distributor: Type.Optional(Type.Boolean({ description: "Whether it's a distributor" })),
    gameCompany: Type.Optional(Type.Boolean({ description: "Whether it's a game company" })),
    filmEquipmentCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a film equipment company" }),
    ),
    makeUpEffectsStudio: Type.Optional(
      Type.Boolean({ description: "Whether it's a make-up effects studio" }),
    ),
    mattePaintingCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a matte painting company" }),
    ),
    modelAndMiniatureEffectsCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a model and miniature effects company" }),
    ),
    postProductionCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a post-production company" }),
    ),
    productionCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a production company" }),
    ),
    propCompany: Type.Optional(Type.Boolean({ description: "Whether it's a prop company" })),
    recordLabel: Type.Optional(Type.Boolean({ description: "Whether it's a record label" })),
    specialEffectsCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a special effects company" }),
    ),
    tvAndFilmProductionCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a TV and film production company" }),
    ),
    videoGameCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a video game company" }),
    ),
  },
  { description: 'Base company, returned in search results' },
)

export type CompanyBase = Static<typeof CompanyBaseSchema>

export const MaritalStatusSchema = Type.Union(
  [
    Type.Literal('SINGLE'),
    Type.Literal('ENGAGED'),
    Type.Literal('MARRIED'),
    Type.Literal('DIVORCED'),
    Type.Literal('REMARRIED'),
    Type.Literal('SEPARATED'),
    Type.Literal('WIDOWED'),
    Type.Literal('CAPTAINS_WOMAN'),
  ],
  { description: 'Marital status' },
)

export type MaritalStatus = Static<typeof MaritalStatusSchema>

export const CharacterBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Character unique ID' }),
    name: Type.String({ description: 'Character name' }),
    gender: Type.Optional(GenderSchema),
    yearOfBirth: Type.Optional(Type.Integer({ description: 'Year the character was born' })),
    monthOfBirth: Type.Optional(Type.Integer({ description: 'Month the character was born' })),
    dayOfBirth: Type.Optional(Type.Integer({ description: 'Day the character was born' })),
    placeOfBirth: Type.Optional(Type.String({ description: 'Place of birth' })),
    yearOfDeath: Type.Optional(Type.Integer({ description: 'Year the character died' })),
    monthOfDeath: Type.Optional(Type.Integer({ description: 'Month the character died' })),
    dayOfDeath: Type.Optional(Type.Integer({ description: 'Day the character died' })),
    placeOfDeath: Type.Optional(Type.String({ description: 'Place of death' })),
    height: Type.Optional(Type.Integer({ description: 'Height in centimeters' })),
    weight: Type.Optional(Type.Integer({ description: 'Weight in kilograms' })),
    deceased: Type.Optional(Type.Boolean({ description: 'Whether this character is deceased' })),
    bloodType: Type.Optional(BloodTypeSchema),
    maritalStatus: Type.Optional(MaritalStatusSchema),
    serialNumber: Type.Optional(Type.String({ description: 'Serial number' })),
    hologramActivationDate: Type.Optional(Type.String({ description: 'Hologram activation date' })),
    hologramStatus: Type.Optional(Type.String({ description: 'Hologram status' })),
    hologramDateStatus: Type.Optional(Type.String({ description: 'Hologram date status' })),
    hologram: Type.Optional(Type.Boolean({ description: 'Whether this character is a hologram' })),
    fictionalCharacter: Type.Optional(
      Type.Boolean({
        description:
          'Whether this character is a fictional character (from universe point of view)',
      }),
    ),
    mirror: Type.Optional(
      Type.Boolean({ description: 'Whether this character is from mirror universe' }),
    ),
    alternateReality: Type.Optional(
      Type.Boolean({ description: 'Whether this character is from alternate reality' }),
    ),
  },
  { description: 'Base character, returned in search results' },
)

export type CharacterBase = Static<typeof CharacterBaseSchema>

export const ReferenceTypeSchema = Type.Union([Type.Literal('ASIN'), Type.Literal('ISBN')], {
  description: 'Reference type',
})

export type ReferenceType = Static<typeof ReferenceTypeSchema>

export const ReferenceSchema = Type.Object(
  {
    uid: Type.Optional(Type.String({ description: 'Reference unique ID' })),
    referenceType: Type.Optional(ReferenceTypeSchema),
    referenceNumber: Type.Optional(Type.String({ description: 'Reference number' })),
  },
  { description: 'Reference of book, comics, video release, etc.' },
)

export type Reference = Static<typeof ReferenceSchema>

export const BookCollectionBaseSchema = Type.Object(
  {
    uid: Type.Optional(Type.String({ description: 'Book collection unique ID' })),
    title: Type.Optional(Type.String({ description: 'Book collection title' })),
    publishedYear: Type.Optional(
      Type.Integer({ description: 'Year the book collection was published' }),
    ),
    publishedMonth: Type.Optional(
      Type.Integer({ description: 'Month the book collection was published' }),
    ),
    publishedDay: Type.Optional(
      Type.Integer({ description: 'Day the book collection was published' }),
    ),
    numberOfPages: Type.Optional(Type.Integer({ description: 'Number of pages' })),
    stardateFrom: Type.Optional(
      Type.Number({ description: 'Starting stardate of book collection stories' }),
    ),
    stardateTo: Type.Optional(
      Type.Number({ description: 'Ending stardate of book collection stories' }),
    ),
    yearFrom: Type.Optional(
      Type.Integer({ description: 'Starting year of book collection stories' }),
    ),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of book collection stories' })),
  },
  { description: 'Base book collection, returned in search results' },
)

export type BookCollectionBase = Static<typeof BookCollectionBaseSchema>

export const BookFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Book unique ID' }),
    title: Type.String({ description: 'Book title' }),
    publishedYear: Type.Optional(Type.Integer({ description: 'Year the book was published' })),
    publishedMonth: Type.Optional(Type.Integer({ description: 'Month the book was published' })),
    publishedDay: Type.Optional(Type.Integer({ description: 'Day the book was published' })),
    numberOfPages: Type.Optional(Type.Integer({ description: 'Number of pages' })),
    stardateFrom: Type.Optional(Type.Number({ description: 'Starting stardate of book story' })),
    stardateTo: Type.Optional(Type.Number({ description: 'Ending stardate of book story' })),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of book story' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of book story' })),
    novel: Type.Boolean({ description: "Whether it's a novel" }),
    referenceBook: Type.Boolean({ description: "Whether it's a reference book" }),
    biographyBook: Type.Boolean({ description: "Whether it's a biography book" }),
    rolePlayingBook: Type.Boolean({ description: "Whether it's a role playing book" }),
    eBook: Type.Boolean({ description: "Whether it's an e-book" }),
    anthology: Type.Boolean({ description: "Whether it's an anthology" }),
    novelization: Type.Boolean({ description: "Whether it's a novelization" }),
    audiobook: Type.Boolean({
      description:
        "Whether it's an audiobook, or has been release as an audiobook in addition to other form",
    }),
    audiobookAbridged: Type.Boolean({
      description: "If it's an audiobook, whether it's been abridged",
    }),
    audiobookPublishedYear: Type.Optional(
      Type.Integer({ description: 'Year the audiobook was published' }),
    ),
    audiobookPublishedMonth: Type.Optional(
      Type.Integer({ description: 'Month the audiobook was published' }),
    ),
    audiobookPublishedDay: Type.Optional(
      Type.Integer({ description: 'Day the audiobook was published' }),
    ),
    audiobookRunTime: Type.Optional(
      Type.Integer({ description: 'Audiobook run time, in minutes' }),
    ),
    productionNumber: Type.Optional(Type.String({ description: 'Book production number' })),
    bookSeries: Type.Optional(
      Type.Array(BookSeriesBaseSchema, { description: 'Book series this book is included in' }),
    ),
    authors: Type.Optional(Type.Array(StaffBaseSchema, { description: 'Authors of the book' })),
    artists: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Artists involved in the book' }),
    ),
    editors: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Editors involved in the book' }),
    ),
    audiobookNarrators: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Audiobook narrators' }),
    ),
    publishers: Type.Optional(Type.Array(CompanyBaseSchema, { description: 'Book publishers' })),
    audiobookPublishers: Type.Optional(
      Type.Array(CompanyBaseSchema, { description: 'Audiobook publishers' }),
    ),
    characters: Type.Optional(
      Type.Array(CharacterBaseSchema, { description: 'Characters appearing the book' }),
    ),
    references: Type.Optional(Type.Array(ReferenceSchema, { description: 'References' })),
    audiobookReferences: Type.Optional(
      Type.Array(ReferenceSchema, { description: 'Audiobook references' }),
    ),
    bookCollections: Type.Optional(
      Type.Array(BookCollectionBaseSchema, {
        description: 'Book collections this book is included in',
      }),
    ),
  },
  { description: 'Full book, returned when queried using UID' },
)

export type BookFull = Static<typeof BookFullSchema>

export const BookBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    books: Type.Optional(
      Type.Array(BookBaseSchema, { description: 'List of books matching given criteria' }),
    ),
  },
  { description: 'Response object for books search' },
)

export type BookBaseResponse = Static<typeof BookBaseResponseSchema>

export const BookFullResponseSchema = Type.Object(
  { book: Type.Optional(BookFullSchema) },
  { description: 'Response object for single book query' },
)

export type BookFullResponse = Static<typeof BookFullResponseSchema>

export const BookCollectionHeaderSchema = Type.Object(
  {
    uid: Type.Optional(Type.String({ description: 'Book collection unique ID' })),
    title: Type.Optional(Type.String({ description: 'Book collection title' })),
  },
  { description: 'Header book collection, embedded in other objects' },
)

export type BookCollectionHeader = Static<typeof BookCollectionHeaderSchema>

export const BookCollectionFullSchema = Type.Object(
  {
    uid: Type.Optional(Type.String({ description: 'Book collection unique ID' })),
    title: Type.Optional(Type.String({ description: 'Book collection title' })),
    publishedYear: Type.Optional(
      Type.Integer({ description: 'Year the book collection was published' }),
    ),
    publishedMonth: Type.Optional(
      Type.Integer({ description: 'Month the book collection was published' }),
    ),
    publishedDay: Type.Optional(
      Type.Integer({ description: 'Day the book collection was published' }),
    ),
    numberOfPages: Type.Optional(Type.Integer({ description: 'Number of pages' })),
    stardateFrom: Type.Optional(
      Type.Number({ description: 'Starting stardate of book collection stories' }),
    ),
    stardateTo: Type.Optional(
      Type.Number({ description: 'Ending stardate of book collection stories' }),
    ),
    yearFrom: Type.Optional(
      Type.Integer({ description: 'Starting year of book collection stories' }),
    ),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of book collection stories' })),
    bookSeries: Type.Optional(
      Type.Array(BookSeriesBaseSchema, {
        description: 'Book series this book collection is included in',
      }),
    ),
    authors: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Authors of the book collection' }),
    ),
    artists: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Artists involved in the book collection' }),
    ),
    editors: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Editors involved in the book collection' }),
    ),
    publishers: Type.Optional(
      Type.Array(CompanyBaseSchema, { description: 'Book collection publishers' }),
    ),
    characters: Type.Optional(
      Type.Array(CharacterBaseSchema, {
        description: 'Characters appearing in the book collection',
      }),
    ),
    references: Type.Optional(Type.Array(ReferenceSchema, { description: 'References' })),
    books: Type.Optional(
      Type.Array(BookBaseSchema, { description: 'Books included in this book collection' }),
    ),
  },
  { description: 'Full book collection, returned when queried using UID' },
)

export type BookCollectionFull = Static<typeof BookCollectionFullSchema>

export const BookCollectionBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    bookCollections: Type.Optional(
      Type.Array(BookCollectionBaseSchema, {
        description: 'List of book collections matching given criteria',
      }),
    ),
  },
  { description: 'Response object for book collections search' },
)

export type BookCollectionBaseResponse = Static<typeof BookCollectionBaseResponseSchema>

export const BookCollectionFullResponseSchema = Type.Object(
  { bookCollection: Type.Optional(BookCollectionFullSchema) },
  { description: 'Response object for single book collection query' },
)

export type BookCollectionFullResponse = Static<typeof BookCollectionFullResponseSchema>

export const BookSeriesHeaderSchema = Type.Object(
  {
    uid: Type.Optional(Type.String({ description: 'Book series unique ID' })),
    title: Type.Optional(Type.String({ description: 'Book series title' })),
  },
  { description: 'Header book series, embedded in other objects' },
)

export type BookSeriesHeader = Static<typeof BookSeriesHeaderSchema>

export const BookSeriesFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Book series unique ID' }),
    title: Type.String({ description: 'Book series title' }),
    publishedYearFrom: Type.Optional(
      Type.Integer({ description: 'Year from which the book series was published' }),
    ),
    publishedMonthFrom: Type.Optional(
      Type.Integer({ description: 'Month from which the book series was published' }),
    ),
    publishedYearTo: Type.Optional(
      Type.Integer({ description: 'Year to which the book series was published' }),
    ),
    publishedMonthTo: Type.Optional(
      Type.Integer({ description: 'Month to which the book series was published' }),
    ),
    numberOfBooks: Type.Optional(Type.Integer({ description: 'Number of books in book series' })),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of book series stories' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of book series stories' })),
    miniseries: Type.Optional(Type.Boolean({ description: "Whether it's a miniseries" })),
    eBookSeries: Type.Optional(Type.Boolean({ description: "Whether it's a e-book series" })),
    parentSeries: Type.Optional(
      Type.Array(BookSeriesBaseSchema, {
        description: 'Book series this book series is included in',
      }),
    ),
    childSeries: Type.Optional(
      Type.Array(BookSeriesBaseSchema, {
        description: 'Child book series included in this book series',
      }),
    ),
    publishers: Type.Optional(
      Type.Array(CompanyBaseSchema, { description: 'Companies that published this book series' }),
    ),
    books: Type.Optional(
      Type.Array(BookBaseSchema, { description: 'Books included in this book series' }),
    ),
  },
  { description: 'Full book series, returned when queried using UID' },
)

export type BookSeriesFull = Static<typeof BookSeriesFullSchema>

export const BookSeriesBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    bookSeries: Type.Optional(
      Type.Array(BookSeriesBaseSchema, {
        description: 'List of book series matching given criteria',
      }),
    ),
  },
  { description: 'Response object for book series search' },
)

export type BookSeriesBaseResponse = Static<typeof BookSeriesBaseResponseSchema>

export const BookSeriesFullResponseSchema = Type.Object(
  { bookSeries: Type.Optional(BookSeriesFullSchema) },
  { description: 'Response object for single book series query' },
)

export type BookSeriesFullResponse = Static<typeof BookSeriesFullResponseSchema>

export const CharacterHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Character unique ID' }),
    name: Type.String({ description: 'Character name' }),
  },
  { description: 'Header character, embedded in other objects' },
)

export type CharacterHeader = Static<typeof CharacterHeaderSchema>

export const PerformerBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Performer unique ID' }),
    name: Type.String({ description: 'Performer name' }),
    birthName: Type.Optional(Type.String({ description: 'Performer birth name' })),
    gender: Type.Optional(GenderSchema),
    dateOfBirth: Type.Optional(
      Type.String({ format: 'date', description: 'Date the performer was born' }),
    ),
    placeOfBirth: Type.Optional(Type.String({ description: 'Place the performer was born' })),
    dateOfDeath: Type.Optional(
      Type.String({ format: 'date', description: 'Date the performer died' }),
    ),
    placeOfDeath: Type.Optional(Type.String({ description: 'Place the performer died' })),
    animalPerformer: Type.Optional(
      Type.Boolean({ description: "Whether it's an animal performer" }),
    ),
    disPerformer: Type.Optional(
      Type.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: Discovery",
      }),
    ),
    ds9Performer: Type.Optional(
      Type.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: Deep Space Nine",
      }),
    ),
    entPerformer: Type.Optional(
      Type.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: Enterprise",
      }),
    ),
    filmPerformer: Type.Optional(
      Type.Boolean({ description: "Whether it's a performer that appeared in a Star Trek movie" }),
    ),
    standInPerformer: Type.Optional(
      Type.Boolean({ description: "Whether it's a stand-in performer" }),
    ),
    stuntPerformer: Type.Optional(Type.Boolean({ description: "Whether it's a stunt performer" })),
    tasPerformer: Type.Optional(
      Type.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: The Animated Series",
      }),
    ),
    tngPerformer: Type.Optional(
      Type.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: The Next Generation",
      }),
    ),
    tosPerformer: Type.Optional(
      Type.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: The Original Series",
      }),
    ),
    videoGamePerformer: Type.Optional(
      Type.Boolean({ description: "Whether it's a video game performer" }),
    ),
    voicePerformer: Type.Optional(Type.Boolean({ description: "Whether it's a voice performer" })),
    voyPerformer: Type.Optional(
      Type.Boolean({ description: "Whether it's a performer that appeared in Star Trek: Voyager" }),
    ),
  },
  { description: 'Base performer, returned in search results' },
)

export type PerformerBase = Static<typeof PerformerBaseSchema>

export const SeriesHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Series unique ID' }),
    title: Type.String({ description: 'Series title' }),
  },
  { description: 'Header series, embedded in other objects' },
)

export type SeriesHeader = Static<typeof SeriesHeaderSchema>

export const SeasonHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Season unique ID' }),
    title: Type.String({ description: 'Season title' }),
  },
  { description: 'Header season, embedded in other objects' },
)

export type SeasonHeader = Static<typeof SeasonHeaderSchema>

export const EpisodeBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Episode unique ID' }),
    title: Type.String({ description: 'Episode title' }),
    titleGerman: Type.Optional(Type.String({ description: 'Episode title in German' })),
    titleItalian: Type.Optional(Type.String({ description: 'Episode title in Italian' })),
    titleJapanese: Type.Optional(Type.String({ description: 'Episode title in Japanese' })),
    series: Type.Optional(SeriesHeaderSchema),
    season: Type.Optional(SeasonHeaderSchema),
    seasonNumber: Type.Optional(Type.Integer({ description: 'Season number' })),
    episodeNumber: Type.Optional(Type.Integer({ description: 'Episode number in season' })),
    productionSerialNumber: Type.Optional(Type.String({ description: 'Production serial number' })),
    featureLength: Type.Optional(
      Type.Boolean({ description: "Whether it's a feature length episode" }),
    ),
    stardateFrom: Type.Optional(Type.Number({ description: 'Starting stardate of episode story' })),
    stardateTo: Type.Optional(Type.Number({ description: 'Ending stardate of episode story' })),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of episode story' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of episode story' })),
    usAirDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Date the episode was first aired in the United States',
      }),
    ),
    finalScriptDate: Type.Optional(
      Type.String({ format: 'date', description: 'Date the episode script was completed' }),
    ),
  },
  { description: 'Base episode, returned in search results' },
)

export type EpisodeBase = Static<typeof EpisodeBaseSchema>

export const StaffHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Staff unique ID' }),
    name: Type.String({ description: 'Staff name' }),
  },
  { description: 'Header staff, embedded in other objects' },
)

export type StaffHeader = Static<typeof StaffHeaderSchema>

export const MovieBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Movie unique ID' }),
    title: Type.String({ description: 'Movie title' }),
    mainDirector: Type.Optional(StaffHeaderSchema),
    titleBulgarian: Type.Optional(Type.String({ description: 'Movie title in Bulgarian' })),
    titleCatalan: Type.Optional(Type.String({ description: 'Movie title in Catalan' })),
    titleChineseTraditional: Type.Optional(
      Type.String({ description: 'Movie title in Chinese traditional' }),
    ),
    titleGerman: Type.Optional(Type.String({ description: 'Movie title in German' })),
    titleItalian: Type.Optional(Type.String({ description: 'Movie title in Italian' })),
    titleJapanese: Type.Optional(Type.String({ description: 'Movie title in Japanese' })),
    titlePolish: Type.Optional(Type.String({ description: 'Movie title in Polish' })),
    titleRussian: Type.Optional(Type.String({ description: 'Movie title in Russian' })),
    titleSerbian: Type.Optional(Type.String({ description: 'Movie title in Serbian' })),
    titleSpanish: Type.Optional(Type.String({ description: 'Movie title in Spanish' })),
    stardateFrom: Type.Optional(Type.Number({ description: 'Starting stardate of movie story' })),
    stardateTo: Type.Optional(Type.Number({ description: 'Ending stardate of movie story' })),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of movie story' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of movie story' })),
    usReleaseDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Date the movie was first released in the United States',
      }),
    ),
  },
  { description: 'Base movie, returned in search results' },
)

export type MovieBase = Static<typeof MovieBaseSchema>

export const CharacterSpeciesSchema = Type.Object(
  {
    uid: Type.Optional(Type.String({ description: 'Entity unique ID' })),
    name: Type.Optional(Type.String({ description: 'Species name' })),
    numerator: Type.Optional(Type.Integer({ description: 'Numerator' })),
    denominator: Type.Optional(Type.Integer({ description: 'Denominator' })),
  },
  { description: 'Species a character belongs to' },
)

export type CharacterSpecies = Static<typeof CharacterSpeciesSchema>

export const CharacterRelationSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ description: 'Relation type' })),
    source: Type.Optional(CharacterHeaderSchema),
    target: Type.Optional(CharacterHeaderSchema),
  },
  { description: 'Relation between characters' },
)

export type CharacterRelation = Static<typeof CharacterRelationSchema>

export const TitleBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Title unique ID' }),
    name: Type.String({ description: 'Title name' }),
    militaryRank: Type.Optional(Type.Boolean({ description: "Whether it's a military rank" })),
    fleetRank: Type.Optional(Type.Boolean({ description: "Whether it's a fleet rank" })),
    religiousTitle: Type.Optional(Type.Boolean({ description: "Whether it's a religious title" })),
    position: Type.Optional(Type.Boolean({ description: "Whether it's a position" })),
    mirror: Type.Optional(
      Type.Boolean({ description: 'Whether this title is from mirror universe' }),
    ),
  },
  { description: 'Base title, returned in search results' },
)

export type TitleBase = Static<typeof TitleBaseSchema>

export const OccupationBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Occupation unique ID' }),
    name: Type.String({ description: 'Occupation name' }),
    legalOccupation: Type.Optional(
      Type.Boolean({ description: "Whether it's a legal occupation" }),
    ),
    medicalOccupation: Type.Optional(
      Type.Boolean({ description: "Whether it's a medical occupation" }),
    ),
    scientificOccupation: Type.Optional(
      Type.Boolean({ description: "Whether it's a scientific occupation" }),
    ),
  },
  { description: 'Base occupations, returned in search results' },
)

export type OccupationBase = Static<typeof OccupationBaseSchema>

export const OrganizationBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Organization unique ID' }),
    name: Type.String({ description: 'Organization name' }),
    government: Type.Optional(Type.Boolean({ description: "Whether it's a government" })),
    intergovernmentalOrganization: Type.Optional(
      Type.Boolean({ description: "Whether it's an intergovernmental organization" }),
    ),
    researchOrganization: Type.Optional(
      Type.Boolean({ description: "Whether it's a research organization" }),
    ),
    sportOrganization: Type.Optional(
      Type.Boolean({ description: "Whether it's a sport organization" }),
    ),
    medicalOrganization: Type.Optional(
      Type.Boolean({ description: "Whether it's a medical organization" }),
    ),
    militaryOrganization: Type.Optional(
      Type.Boolean({ description: "Whether it's a military organization" }),
    ),
    militaryUnit: Type.Optional(Type.Boolean({ description: "Whether it's a military unit" })),
    governmentAgency: Type.Optional(
      Type.Boolean({ description: "Whether it's a government agency" }),
    ),
    lawEnforcementAgency: Type.Optional(
      Type.Boolean({ description: "Whether it's a law enforcement agency" }),
    ),
    prisonOrPenalColony: Type.Optional(
      Type.Boolean({ description: "Whether it's a prison or penal colony" }),
    ),
    mirror: Type.Optional(
      Type.Boolean({ description: 'Whether this organization is from mirror universe' }),
    ),
    alternateReality: Type.Optional(
      Type.Boolean({ description: 'Whether this location is from alternate reality' }),
    ),
  },
  { description: 'Base organization, returned in search results' },
)

export type OrganizationBase = Static<typeof OrganizationBaseSchema>

export const CharacterFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Character unique ID' }),
    name: Type.String({ description: 'Character name' }),
    gender: Type.Optional(GenderSchema),
    yearOfBirth: Type.Optional(Type.Integer({ description: 'Year the character was born' })),
    monthOfBirth: Type.Optional(Type.Integer({ description: 'Month the character was born' })),
    dayOfBirth: Type.Optional(Type.Integer({ description: 'Day the character was born' })),
    placeOfBirth: Type.Optional(Type.String({ description: 'Place of birth' })),
    yearOfDeath: Type.Optional(Type.Integer({ description: 'Year the character died' })),
    monthOfDeath: Type.Optional(Type.Integer({ description: 'Month the character died' })),
    dayOfDeath: Type.Optional(Type.Integer({ description: 'Day the character died' })),
    placeOfDeath: Type.Optional(Type.String({ description: 'Place of death' })),
    height: Type.Optional(Type.Integer({ description: 'Height in centimeters' })),
    weight: Type.Optional(Type.Integer({ description: 'Weight in kilograms' })),
    deceased: Type.Optional(Type.Boolean({ description: 'Whether this character is deceased' })),
    bloodType: Type.Optional(BloodTypeSchema),
    maritalStatus: Type.Optional(MaritalStatusSchema),
    serialNumber: Type.Optional(Type.String({ description: 'Serial number' })),
    hologramActivationDate: Type.Optional(Type.String({ description: 'Hologram activation date' })),
    hologramStatus: Type.Optional(Type.String({ description: 'Hologram status' })),
    hologramDateStatus: Type.Optional(Type.String({ description: 'Hologram date status' })),
    hologram: Type.Optional(Type.Boolean({ description: 'Whether this character is a hologram' })),
    fictionalCharacter: Type.Optional(
      Type.Boolean({
        description:
          'Whether this character is a fictional character (from universe point of view)',
      }),
    ),
    mirror: Type.Optional(
      Type.Boolean({ description: 'Whether this character is from mirror universe' }),
    ),
    alternateReality: Type.Optional(
      Type.Boolean({ description: 'Whether this character is from alternate reality' }),
    ),
    performers: Type.Optional(
      Type.Array(PerformerBaseSchema, { description: 'Performers who played this character' }),
    ),
    episodes: Type.Optional(
      Type.Array(EpisodeBaseSchema, { description: 'Episodes in which this character appeared' }),
    ),
    movies: Type.Optional(
      Type.Array(MovieBaseSchema, { description: 'Movies in which this character appeared' }),
    ),
    characterSpecies: Type.Optional(
      Type.Array(CharacterSpeciesSchema, { description: 'Species this character belongs to' }),
    ),
    characterRelations: Type.Optional(
      Type.Array(CharacterRelationSchema, { description: 'Relations with other characters' }),
    ),
    titles: Type.Optional(
      Type.Array(TitleBaseSchema, { description: 'Titles this character holds' }),
    ),
    occupations: Type.Optional(
      Type.Array(OccupationBaseSchema, { description: 'Occupations of this character' }),
    ),
    organizations: Type.Optional(
      Type.Array(OrganizationBaseSchema, {
        description: 'Organizations this character has affiliation with',
      }),
    ),
  },
  { description: 'Full character, returned when queried using UID' },
)

export type CharacterFull = Static<typeof CharacterFullSchema>

export const CharacterBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    characters: Type.Optional(
      Type.Array(CharacterBaseSchema, {
        description: 'List of characters matching given criteria',
      }),
    ),
  },
  { description: 'Response object for characters search' },
)

export type CharacterBaseResponse = Static<typeof CharacterBaseResponseSchema>

export const CharacterFullResponseSchema = Type.Object(
  { character: Type.Optional(CharacterFullSchema) },
  { description: 'Response object for single character query' },
)

export type CharacterFullResponse = Static<typeof CharacterFullResponseSchema>

export const ComicsHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Comics unique ID' }),
    title: Type.String({ description: 'Comics title' }),
  },
  { description: 'Header comics, embedded in other objects' },
)

export type ComicsHeader = Static<typeof ComicsHeaderSchema>

export const ComicsBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Comics unique ID' }),
    title: Type.String({ description: 'Comics title' }),
    publishedYear: Type.Optional(Type.Integer({ description: 'Year the comics was published' })),
    publishedMonth: Type.Optional(Type.Integer({ description: 'Month the comics was published' })),
    publishedDay: Type.Optional(Type.Integer({ description: 'Day the comics was published' })),
    coverYear: Type.Optional(Type.Integer({ description: 'Cover publication year' })),
    coverMonth: Type.Optional(Type.Integer({ description: 'Cover publication month' })),
    coverDay: Type.Optional(Type.Integer({ description: 'Cover publication day' })),
    numberOfPages: Type.Optional(Type.Integer({ description: 'Number of pages' })),
    stardateFrom: Type.Optional(Type.Number({ description: 'Starting stardate of comic story' })),
    stardateTo: Type.Optional(Type.Number({ description: 'Ending stardate of comic story' })),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of comic story' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of comic story' })),
    photonovel: Type.Optional(Type.Boolean({ description: "Whether it's a photonovel" })),
    adaptation: Type.Optional(
      Type.Boolean({ description: "Whether it's an adaptation of an episode or a movie" }),
    ),
  },
  { description: 'Base comics, returned in search results' },
)

export type ComicsBase = Static<typeof ComicsBaseSchema>

export const ComicSeriesBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Comic series unique ID' }),
    title: Type.String({ description: 'Comic series title' }),
    publishedYearFrom: Type.Optional(
      Type.Integer({ description: 'Year from which the comic series was published' }),
    ),
    publishedMonthFrom: Type.Optional(
      Type.Integer({ description: 'Month from which the comic series was published' }),
    ),
    publishedDayFrom: Type.Optional(
      Type.Integer({ description: 'Day from which the comic series was published' }),
    ),
    publishedYearTo: Type.Optional(
      Type.Integer({ description: 'Year to which the comic series was published' }),
    ),
    publishedMonthTo: Type.Optional(
      Type.Integer({ description: 'Month to which the comic series was published' }),
    ),
    publishedDayTo: Type.Optional(
      Type.Integer({ description: 'Day to which the comic series was published' }),
    ),
    numberOfIssues: Type.Optional(Type.Integer({ description: 'Number of issues' })),
    stardateFrom: Type.Optional(
      Type.Number({ description: 'Starting stardate of comic series stories' }),
    ),
    stardateTo: Type.Optional(
      Type.Number({ description: 'Ending stardate of comic series stories' }),
    ),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of comic series stories' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of comic series stories' })),
    miniseries: Type.Optional(Type.Boolean({ description: "Whether it's a miniseries" })),
    photonovelSeries: Type.Optional(
      Type.Boolean({ description: "Whether it's a photonovel series" }),
    ),
  },
  { description: 'Base comic series, returned in search results' },
)

export type ComicSeriesBase = Static<typeof ComicSeriesBaseSchema>

export const ComicCollectionBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Comic collection unique ID' }),
    title: Type.String({ description: 'Comic collection title' }),
    publishedYear: Type.Optional(
      Type.Integer({ description: 'Year the comic collection was published' }),
    ),
    publishedMonth: Type.Optional(
      Type.Integer({ description: 'Month the comic collection was published' }),
    ),
    publishedDay: Type.Optional(
      Type.Integer({ description: 'Day the comic collection was published' }),
    ),
    coverYear: Type.Optional(Type.Integer({ description: 'Cover publication year' })),
    coverMonth: Type.Optional(Type.Integer({ description: 'Cover publication month' })),
    coverDay: Type.Optional(Type.Integer({ description: 'Cover publication day' })),
    numberOfPages: Type.Optional(Type.Integer({ description: 'Number of pages' })),
    stardateFrom: Type.Optional(
      Type.Number({ description: 'Starting stardate of comic collection stories' }),
    ),
    stardateTo: Type.Optional(
      Type.Number({ description: 'Ending stardate of comic collection stories' }),
    ),
    yearFrom: Type.Optional(
      Type.Integer({ description: 'Starting year of comic collection stories' }),
    ),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of comic collection stories' })),
    photonovel: Type.Optional(
      Type.Boolean({ description: "Whether it's a photonovel collection" }),
    ),
  },
  { description: 'Base comic collection, returned in search results' },
)

export type ComicCollectionBase = Static<typeof ComicCollectionBaseSchema>

export const ComicsFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Comics unique ID' }),
    title: Type.String({ description: 'Comics title' }),
    publishedYear: Type.Optional(Type.Integer({ description: 'Year the comics was published' })),
    publishedMonth: Type.Optional(Type.Integer({ description: 'Month the comics was published' })),
    publishedDay: Type.Optional(Type.Integer({ description: 'Day the comics was published' })),
    coverYear: Type.Optional(Type.Integer({ description: 'Cover publication year' })),
    coverMonth: Type.Optional(Type.Integer({ description: 'Cover publication month' })),
    coverDay: Type.Optional(Type.Integer({ description: 'Cover publication day' })),
    numberOfPages: Type.Optional(Type.Integer({ description: 'Number of pages' })),
    stardateFrom: Type.Optional(Type.Number({ description: 'Starting stardate of comic story' })),
    stardateTo: Type.Optional(Type.Number({ description: 'Ending stardate of comic story' })),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of comic  story' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of comic story' })),
    photonovel: Type.Optional(Type.Boolean({ description: "Whether it's a photonovel" })),
    adaptation: Type.Optional(
      Type.Boolean({ description: "Whether it's an adaptation of an episode or a movie" }),
    ),
    comicSeries: Type.Optional(
      Type.Array(ComicSeriesBaseSchema, { description: 'Comic series this comics is included in' }),
    ),
    writers: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Writers involved in the comics' }),
    ),
    artists: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Artists involved in the comics' }),
    ),
    editors: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Editors involved in the comics' }),
    ),
    staff: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Other staff involved in the comics' }),
    ),
    publishers: Type.Optional(Type.Array(CompanyBaseSchema, { description: 'Comics publishers' })),
    characters: Type.Optional(
      Type.Array(CharacterBaseSchema, { description: 'Characters appearing in the comics' }),
    ),
    references: Type.Optional(Type.Array(ReferenceSchema, { description: 'References' })),
    comicCollections: Type.Optional(
      Type.Array(ComicCollectionBaseSchema, {
        description: 'Comic collections this comics is included in',
      }),
    ),
  },
  { description: 'Full comics, returned when queried using UID' },
)

export type ComicsFull = Static<typeof ComicsFullSchema>

export const ComicsBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    comics: Type.Optional(
      Type.Array(ComicsBaseSchema, { description: 'List of comics matching given criteria' }),
    ),
  },
  { description: 'Response object for comics search' },
)

export type ComicsBaseResponse = Static<typeof ComicsBaseResponseSchema>

export const ComicsFullResponseSchema = Type.Object(
  { comics: Type.Optional(ComicsFullSchema) },
  { description: 'Response object for single comics query' },
)

export type ComicsFullResponse = Static<typeof ComicsFullResponseSchema>

export const ComicCollectionHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Comic collection unique ID' }),
    title: Type.String({ description: 'Comic collection title' }),
  },
  { description: 'Header comic collection, embedded in other objects' },
)

export type ComicCollectionHeader = Static<typeof ComicCollectionHeaderSchema>

export const ComicCollectionFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Comic collection unique ID' }),
    title: Type.String({ description: 'Comic collection title' }),
    publishedYear: Type.Optional(
      Type.Integer({ description: 'Year the comic collection was published' }),
    ),
    publishedMonth: Type.Optional(
      Type.Integer({ description: 'Month the comic collection was published' }),
    ),
    publishedDay: Type.Optional(
      Type.Integer({ description: 'Day the comic collection was published' }),
    ),
    coverYear: Type.Optional(Type.Integer({ description: 'Cover publication year' })),
    coverMonth: Type.Optional(Type.Integer({ description: 'Cover publication month' })),
    coverDay: Type.Optional(Type.Integer({ description: 'Cover publication day' })),
    numberOfPages: Type.Optional(Type.Integer({ description: 'Number of pages' })),
    stardateFrom: Type.Optional(
      Type.Number({ description: 'Starting stardate of comic collection stories' }),
    ),
    stardateTo: Type.Optional(
      Type.Number({ description: 'Ending stardate of comic collection stories' }),
    ),
    yearFrom: Type.Optional(
      Type.Integer({ description: 'Starting year of comic collection stories' }),
    ),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of comic collection stories' })),
    photonovel: Type.Optional(
      Type.Boolean({ description: "Whether it's a photonovel collection" }),
    ),
    comicSeries: Type.Optional(
      Type.Array(ComicSeriesBaseSchema, {
        description: 'Comic series this comic collection is included in',
      }),
    ),
    writers: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Writers involved in the comic collection' }),
    ),
    artists: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Artists involved in the comic collection' }),
    ),
    editors: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Editors involved in the comic collection' }),
    ),
    staff: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Other staff involved in the comic collection' }),
    ),
    publishers: Type.Optional(
      Type.Array(CompanyBaseSchema, { description: 'Comic collection publishers' }),
    ),
    characters: Type.Optional(
      Type.Array(CharacterBaseSchema, {
        description: 'Characters appearing in the comic collection',
      }),
    ),
    references: Type.Optional(Type.Array(ReferenceSchema, { description: 'References' })),
    comics: Type.Optional(
      Type.Array(ComicsBaseSchema, { description: 'Comics included in this comic collection' }),
    ),
  },
  { description: 'Full comic collection, returned when queried using UID' },
)

export type ComicCollectionFull = Static<typeof ComicCollectionFullSchema>

export const ComicCollectionBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    comicCollections: Type.Optional(
      Type.Array(ComicCollectionBaseSchema, {
        description: 'List of comic collections matching given criteria',
      }),
    ),
  },
  { description: 'Response object for comic collections search' },
)

export type ComicCollectionBaseResponse = Static<typeof ComicCollectionBaseResponseSchema>

export const ComicCollectionFullResponseSchema = Type.Object(
  { comicCollection: Type.Optional(ComicCollectionFullSchema) },
  { description: 'Response object for single comic collection query' },
)

export type ComicCollectionFullResponse = Static<typeof ComicCollectionFullResponseSchema>

export const ComicSeriesHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Comic series unique ID' }),
    title: Type.String({ description: 'Comic series title' }),
  },
  { description: 'Header book series, embedded in other objects' },
)

export type ComicSeriesHeader = Static<typeof ComicSeriesHeaderSchema>

export const ComicSeriesFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Comic series unique ID' }),
    title: Type.String({ description: 'Comic series title' }),
    publishedYearFrom: Type.Optional(
      Type.Integer({ description: 'Year from which the comic series was published' }),
    ),
    publishedMonthFrom: Type.Optional(
      Type.Integer({ description: 'Month from which the comic series was published' }),
    ),
    publishedDayFrom: Type.Optional(
      Type.Integer({ description: 'Day from which the comic series was published' }),
    ),
    publishedYearTo: Type.Optional(
      Type.Integer({ description: 'Year to which the comic series was published' }),
    ),
    publishedMonthTo: Type.Optional(
      Type.Integer({ description: 'Month to which the comic series was published' }),
    ),
    publishedDayTo: Type.Optional(
      Type.Integer({ description: 'Day to which the comic series was published' }),
    ),
    numberOfIssues: Type.Optional(Type.Integer({ description: 'Number of issues' })),
    stardateFrom: Type.Optional(
      Type.Number({ description: 'Starting stardate of comic series stories' }),
    ),
    stardateTo: Type.Optional(
      Type.Number({ description: 'Ending stardate of comic series stories' }),
    ),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of comic series stories' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of comic series stories' })),
    miniseries: Type.Optional(Type.Boolean({ description: "Whether it's a miniseries" })),
    photonovelSeries: Type.Optional(
      Type.Boolean({ description: "Whether it's a photonovel series" }),
    ),
    parentSeries: Type.Optional(
      Type.Array(ComicSeriesBaseSchema, {
        description: 'Comic series this comic series is included in',
      }),
    ),
    childSeries: Type.Optional(
      Type.Array(ComicSeriesBaseSchema, {
        description: 'Child comic series included in this comic series',
      }),
    ),
    publishers: Type.Optional(
      Type.Array(CompanyBaseSchema, { description: 'Companies that published this comic series' }),
    ),
    comics: Type.Optional(
      Type.Array(ComicsBaseSchema, { description: 'Comics included in this comic series' }),
    ),
  },
  { description: 'Full comic series, returned when queried using UID' },
)

export type ComicSeriesFull = Static<typeof ComicSeriesFullSchema>

export const ComicSeriesBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    comicSeries: Type.Optional(
      Type.Array(ComicSeriesBaseSchema, {
        description: 'List of comic series matching given criteria',
      }),
    ),
  },
  { description: 'Response object for comic series search' },
)

export type ComicSeriesBaseResponse = Static<typeof ComicSeriesBaseResponseSchema>

export const ComicSeriesFullResponseSchema = Type.Object(
  { comicSeries: Type.Optional(ComicSeriesFullSchema) },
  { description: 'Response object for single comic series query' },
)

export type ComicSeriesFullResponse = Static<typeof ComicSeriesFullResponseSchema>

export const ComicStripHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Comic strip unique ID' }),
    title: Type.String({ description: 'Comic strip title' }),
  },
  { description: 'Header comic strip, embedded in other objects' },
)

export type ComicStripHeader = Static<typeof ComicStripHeaderSchema>

export const ComicStripBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Comic strip unique ID' }),
    title: Type.String({ description: 'Comic strip title' }),
    periodical: Type.Optional(
      Type.String({ description: 'Title of the periodical the comic strip was published in' }),
    ),
    publishedYearFrom: Type.Optional(
      Type.Integer({ description: 'Year from which the comic strip was published' }),
    ),
    publishedMonthFrom: Type.Optional(
      Type.Integer({ description: 'Month from which the comic strip was published' }),
    ),
    publishedDayFrom: Type.Optional(
      Type.Integer({ description: 'Day from which the comic strip was published' }),
    ),
    publishedYearTo: Type.Optional(
      Type.Integer({ description: 'Year to which the comic strip was published' }),
    ),
    publishedMonthTo: Type.Optional(
      Type.Integer({ description: 'Month to which the comic strip was published' }),
    ),
    publishedDayTo: Type.Optional(
      Type.Integer({ description: 'Day to which the comic strip was published' }),
    ),
    numberOfPages: Type.Optional(Type.Integer({ description: 'Number of pages' })),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of comic strip story' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of comic strip story' })),
  },
  { description: 'Base comic strip, returned in search results' },
)

export type ComicStripBase = Static<typeof ComicStripBaseSchema>

export const ComicStripFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Comic strip unique ID' }),
    title: Type.String({ description: 'Comic strip title' }),
    periodical: Type.Optional(
      Type.String({ description: 'Title of the periodical the comic strip was published in' }),
    ),
    publishedYearFrom: Type.Optional(
      Type.Integer({ description: 'Year from which the comic strip was published' }),
    ),
    publishedMonthFrom: Type.Optional(
      Type.Integer({ description: 'Month from which the comic strip was published' }),
    ),
    publishedDayFrom: Type.Optional(
      Type.Integer({ description: 'Day from which the comic strip was published' }),
    ),
    publishedYearTo: Type.Optional(
      Type.Integer({ description: 'Year to which the comic strip was published' }),
    ),
    publishedMonthTo: Type.Optional(
      Type.Integer({ description: 'Month to which the comic strip was published' }),
    ),
    publishedDayTo: Type.Optional(
      Type.Integer({ description: 'Day to which the comic strip was published' }),
    ),
    numberOfPages: Type.Optional(Type.Integer({ description: 'Number of pages' })),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of comic strip stories' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of comic strip stories' })),
    comicSeries: Type.Optional(
      Type.Array(ComicSeriesBaseSchema, {
        description: 'Comic series this comic strip is included in',
      }),
    ),
    writers: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Writers involved in the comic strip' }),
    ),
    artists: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Artists involved in the comic strip' }),
    ),
    characters: Type.Optional(
      Type.Array(CharacterBaseSchema, { description: 'Characters appearing in the comic strip' }),
    ),
  },
  { description: 'Full comic strip, returned when queried using UID' },
)

export type ComicStripFull = Static<typeof ComicStripFullSchema>

export const ComicStripBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    comicStrips: Type.Optional(
      Type.Array(ComicStripBaseSchema, {
        description: 'List of comic strips matching given criteria',
      }),
    ),
  },
  { description: 'Response object for comic strip search' },
)

export type ComicStripBaseResponse = Static<typeof ComicStripBaseResponseSchema>

export const ComicStripFullResponseSchema = Type.Object(
  { comicStrip: Type.Optional(ComicStripFullSchema) },
  { description: 'Response object for single comic strip query' },
)

export type ComicStripFullResponse = Static<typeof ComicStripFullResponseSchema>

export const CompanyFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Company unique ID' }),
    name: Type.String({ description: 'Company name' }),
    broadcaster: Type.Optional(Type.Boolean({ description: "Whether it's a broadcaster" })),
    collectibleCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a collectible company" }),
    ),
    conglomerate: Type.Optional(Type.Boolean({ description: "Whether it's a conglomerate" })),
    digitalVisualEffectsCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a digital visual effects company" }),
    ),
    distributor: Type.Optional(Type.Boolean({ description: "Whether it's a distributor" })),
    gameCompany: Type.Optional(Type.Boolean({ description: "Whether it's a game company" })),
    filmEquipmentCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a film equipment company" }),
    ),
    makeUpEffectsStudio: Type.Optional(
      Type.Boolean({ description: "Whether it's a make-up effects studio" }),
    ),
    mattePaintingCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a matte painting company" }),
    ),
    modelAndMiniatureEffectsCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a model and miniature effects company" }),
    ),
    postProductionCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a post-production company" }),
    ),
    productionCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a production company" }),
    ),
    propCompany: Type.Optional(Type.Boolean({ description: "Whether it's a prop company" })),
    recordLabel: Type.Optional(Type.Boolean({ description: "Whether it's a record label" })),
    specialEffectsCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a special effects company" }),
    ),
    tvAndFilmProductionCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a TV and film production company" }),
    ),
    videoGameCompany: Type.Optional(
      Type.Boolean({ description: "Whether it's a video game company" }),
    ),
  },
  { description: 'Full company, returned when queried using UID' },
)

export type CompanyFull = Static<typeof CompanyFullSchema>

export const CompanyHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Company unique ID' }),
    name: Type.String({ description: 'Company title' }),
  },
  { description: 'Header company, embedded in other objects' },
)

export type CompanyHeader = Static<typeof CompanyHeaderSchema>

export const CompanyBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    companies: Type.Optional(
      Type.Array(CompanyBaseSchema, { description: 'List of companies matching given criteria' }),
    ),
  },
  { description: 'Response object for companies search' },
)

export type CompanyBaseResponse = Static<typeof CompanyBaseResponseSchema>

export const CompanyFullResponseSchema = Type.Object(
  { company: Type.Optional(CompanyFullSchema) },
  { description: 'Response object for single company query' },
)

export type CompanyFullResponse = Static<typeof CompanyFullResponseSchema>

export const ConflictBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Conflict unique ID' }),
    name: Type.String({ description: 'Conflict name' }),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of the conflict' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of the conflict' })),
    earthConflict: Type.Optional(Type.Boolean({ description: 'Whether it was an Earth conflict' })),
    federationWar: Type.Optional(
      Type.Boolean({ description: 'Whether this conflict is part of war involving Federation' }),
    ),
    klingonWar: Type.Optional(
      Type.Boolean({ description: 'Whether this conflict is part of war involving the Klingons' }),
    ),
    dominionWarBattle: Type.Optional(
      Type.Boolean({ description: 'Whether this conflict is a Dominion war battle' }),
    ),
    alternateReality: Type.Optional(
      Type.Boolean({ description: 'Whether this conflict is from alternate reality' }),
    ),
  },
  { description: 'Base conflict, returned in search results' },
)

export type ConflictBase = Static<typeof ConflictBaseSchema>

export const LocationBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Location unique ID' }),
    name: Type.String({ description: 'Location name' }),
    earthlyLocation: Type.Optional(
      Type.Boolean({ description: "Whether it's an earthly location" }),
    ),
    fictionalLocation: Type.Optional(
      Type.Boolean({ description: "Whether it's a fictional location" }),
    ),
    religiousLocation: Type.Optional(
      Type.Boolean({ description: "Whether it's a religious location" }),
    ),
    geographicalLocation: Type.Optional(
      Type.Boolean({ description: "Whether it's a geographical location" }),
    ),
    bodyOfWater: Type.Optional(Type.Boolean({ description: "Whether it's a body of water" })),
    country: Type.Optional(Type.Boolean({ description: "Whether it's a country" })),
    subnationalEntity: Type.Optional(
      Type.Boolean({ description: "Whether it's a subnational entity" }),
    ),
    settlement: Type.Optional(Type.Boolean({ description: "Whether it's a settlement" })),
    usSettlement: Type.Optional(Type.Boolean({ description: "Whether it's a US settlement" })),
    bajoranSettlement: Type.Optional(
      Type.Boolean({ description: "Whether it's a Bajoran settlement" }),
    ),
    colony: Type.Optional(Type.Boolean({ description: "Whether it's a colony" })),
    landform: Type.Optional(Type.Boolean({ description: "Whether it's a landform" })),
    landmark: Type.Optional(Type.Boolean({ description: "Whether it's a landmark" })),
    road: Type.Optional(Type.Boolean({ description: "Whether it's a road" })),
    structure: Type.Optional(Type.Boolean({ description: "Whether it's a structure" })),
    shipyard: Type.Optional(Type.Boolean({ description: "Whether it's a shipyard" })),
    buildingInterior: Type.Optional(
      Type.Boolean({ description: "Whether it's a building interior" }),
    ),
    establishment: Type.Optional(Type.Boolean({ description: "Whether it's a establishment" })),
    medicalEstablishment: Type.Optional(
      Type.Boolean({ description: "Whether it's a medical establishment" }),
    ),
    ds9Establishment: Type.Optional(
      Type.Boolean({ description: "Whether it's a DS9 establishment" }),
    ),
    school: Type.Optional(Type.Boolean({ description: "Whether it's a school" })),
    mirror: Type.Optional(
      Type.Boolean({ description: 'Whether this location is from mirror universe' }),
    ),
    alternateReality: Type.Optional(
      Type.Boolean({ description: 'Whether this location is from alternate reality' }),
    ),
  },
  { description: 'Base location, returned in search results' },
)

export type LocationBase = Static<typeof LocationBaseSchema>

export const ConflictFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Conflict unique ID' }),
    name: Type.String({ description: 'Conflict name' }),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of the conflict' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of the conflict' })),
    earthConflict: Type.Optional(Type.Boolean({ description: 'Whether it is an Earth conflict' })),
    federationWar: Type.Optional(
      Type.Boolean({ description: 'Whether this conflict is a part of war involving Federation' }),
    ),
    klingonWar: Type.Optional(
      Type.Boolean({
        description: 'Whether this conflict is a part of war involving the Klingons',
      }),
    ),
    dominionWarBattle: Type.Optional(
      Type.Boolean({ description: 'Whether this conflict is a Dominion war battle' }),
    ),
    alternateReality: Type.Optional(
      Type.Boolean({ description: 'Whether this conflict is from alternate reality' }),
    ),
    locations: Type.Optional(
      Type.Array(LocationBaseSchema, { description: 'Locations this conflict occurred at' }),
    ),
    firstSideBelligerents: Type.Optional(
      Type.Array(OrganizationBaseSchema, {
        description: 'Organization involved in conflict on first side',
      }),
    ),
    firstSideCommanders: Type.Optional(
      Type.Array(CharacterBaseSchema, {
        description: 'Commanders involved in conflict on first side',
      }),
    ),
    secondSideBelligerents: Type.Optional(
      Type.Array(OrganizationBaseSchema, {
        description: 'Organization involved in conflict on second side',
      }),
    ),
    secondSideCommanders: Type.Optional(
      Type.Array(CharacterBaseSchema, {
        description: 'Commanders involved in conflict on second side',
      }),
    ),
  },
  { description: 'Base conflict, returned in search results' },
)

export type ConflictFull = Static<typeof ConflictFullSchema>

export const ConflictHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Conflict unique ID' }),
    name: Type.String({ description: 'Conflict name' }),
  },
  { description: 'Header conflict, embedded in other objects' },
)

export type ConflictHeader = Static<typeof ConflictHeaderSchema>

export const ConflictBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    conflicts: Type.Optional(
      Type.Array(ConflictBaseSchema, { description: 'List of conflicts matching given criteria' }),
    ),
  },
  { description: 'Response object for conflicts search' },
)

export type ConflictBaseResponse = Static<typeof ConflictBaseResponseSchema>

export const ConflictFullResponseSchema = Type.Object(
  { conflict: Type.Optional(ConflictFullSchema) },
  { description: 'Response object for single conflict query' },
)

export type ConflictFullResponse = Static<typeof ConflictFullResponseSchema>

export const ContentLanguageSchema = Type.Object(
  {
    uid: Type.Optional(Type.String({ description: 'Language unique ID' })),
    name: Type.Optional(Type.String({ description: 'Language name' })),
    iso6391Code: Type.Optional(Type.String({ description: 'ISO 639-1 code' })),
  },
  { description: 'Rating of video release, etc.' },
)

export type ContentLanguage = Static<typeof ContentLanguageSchema>

export const ContentRatingSystemSchema = Type.Union(
  [
    Type.Literal('BBFC'),
    Type.Literal('OFLC'),
    Type.Literal('OFLCNZ'),
    Type.Literal('DJCTQ'),
    Type.Literal('MDA'),
    Type.Literal('MPAA'),
    Type.Literal('CHVRS'),
    Type.Literal('RCQ'),
    Type.Literal('IFCO'),
    Type.Literal('FSK'),
    Type.Literal('NICAM'),
    Type.Literal('MCCYP'),
    Type.Literal('EIRIN'),
    Type.Literal('HK'),
    Type.Literal('CBFC'),
    Type.Literal('NMHH'),
    Type.Literal('VRC'),
    Type.Literal('RSAC'),
    Type.Literal('ESRB'),
    Type.Literal('ELSPA'),
    Type.Literal('PEGI'),
    Type.Literal('USK'),
    Type.Literal('SELL'),
    Type.Literal('ADESE'),
    Type.Literal('GSRR'),
    Type.Literal('ITUNES'),
  ],
  { description: 'Content rating system' },
)

export type ContentRatingSystem = Static<typeof ContentRatingSystemSchema>

export const ContentRatingSchema = Type.Object(
  {
    uid: Type.Optional(Type.String({ description: 'Rating unique ID' })),
    contentRatingSystem: Type.Optional(ContentRatingSystemSchema),
    rating: Type.Optional(
      Type.String({ description: 'Rating within specified content rating system' }),
    ),
  },
  { description: 'Rating of video release, etc.' },
)

export type ContentRating = Static<typeof ContentRatingSchema>

export const CountrySchema = Type.Object(
  {
    uid: Type.Optional(Type.String({ description: 'Country unique ID' })),
    name: Type.Optional(Type.String({ description: 'Country name' })),
    iso31661Alpha2Code: Type.Optional(Type.String({ description: 'ISO 3166-1 alpha-2 code' })),
  },
  { description: 'Real-world country' },
)

export type Country = Static<typeof CountrySchema>

export const ElementHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Element unique ID' }),
    name: Type.String({ description: 'Element name' }),
  },
  { description: 'Header element, embedded in other objects' },
)

export type ElementHeader = Static<typeof ElementHeaderSchema>

export const ElementBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Element unique ID' }),
    name: Type.String({ description: 'Element name' }),
    symbol: Type.Optional(Type.String({ description: 'Element symbol' })),
    atomicNumber: Type.Optional(Type.Integer({ description: 'Element atomic number' })),
    atomicWeight: Type.Optional(Type.Integer({ description: 'Element atomic weight' })),
    transuranium: Type.Optional(Type.Boolean({ description: "Whether it's a transuranium" })),
    gammaSeries: Type.Optional(Type.Boolean({ description: 'Whether it belongs to Gamma series' })),
    hypersonicSeries: Type.Optional(
      Type.Boolean({ description: 'Whether it belongs to Hypersonic series' }),
    ),
    megaSeries: Type.Optional(Type.Boolean({ description: 'Whether it belongs to Mega series' })),
    omegaSeries: Type.Optional(Type.Boolean({ description: 'Whether it belongs to Omega series' })),
    transonicSeries: Type.Optional(
      Type.Boolean({ description: 'Whether it belongs to Transonic series' }),
    ),
    worldSeries: Type.Optional(Type.Boolean({ description: 'Whether it belongs to World series' })),
  },
  { description: 'Base element, returned in search results' },
)

export type ElementBase = Static<typeof ElementBaseSchema>

export const ElementFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Element unique ID' }),
    name: Type.String({ description: 'Element name' }),
    symbol: Type.Optional(Type.String({ description: 'Element symbol' })),
    atomicNumber: Type.Optional(Type.Integer({ description: 'Element atomic number' })),
    atomicWeight: Type.Optional(Type.Integer({ description: 'Element atomic weight' })),
    transuranium: Type.Optional(Type.Boolean({ description: "Whether it's a transuranium" })),
    gammaSeries: Type.Optional(Type.Boolean({ description: 'Whether it belongs to Gamma series' })),
    hypersonicSeries: Type.Optional(
      Type.Boolean({ description: 'Whether it belongs to Hypersonic series' }),
    ),
    megaSeries: Type.Optional(Type.Boolean({ description: 'Whether it belongs to Mega series' })),
    omegaSeries: Type.Optional(Type.Boolean({ description: 'Whether it belongs to Omega series' })),
    transonicSeries: Type.Optional(
      Type.Boolean({ description: 'Whether it belongs to Transonic series' }),
    ),
    worldSeries: Type.Optional(Type.Boolean({ description: 'Whether it belongs to World series' })),
  },
  { description: 'Full element, returned when queried using UID' },
)

export type ElementFull = Static<typeof ElementFullSchema>

export const ElementBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    elements: Type.Optional(
      Type.Array(ElementBaseSchema, { description: 'List of elements matching given criteria' }),
    ),
  },
  { description: 'Response object for elements search' },
)

export type ElementBaseResponse = Static<typeof ElementBaseResponseSchema>

export const ElementFullResponseSchema = Type.Object(
  { element: Type.Optional(ElementFullSchema) },
  { description: 'Response object for single element query' },
)

export type ElementFullResponse = Static<typeof ElementFullResponseSchema>

export const EpisodeHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Episode unique ID' }),
    title: Type.String({ description: 'Episode title' }),
  },
  { description: 'Header episode, embedded in other objects' },
)

export type EpisodeHeader = Static<typeof EpisodeHeaderSchema>

export const SeriesBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Series unique ID' }),
    title: Type.String({ description: 'Series title' }),
    abbreviation: Type.String({ description: 'Series abbreviation' }),
    productionStartYear: Type.Optional(
      Type.Integer({ description: 'Year the series production started' }),
    ),
    productionEndYear: Type.Optional(
      Type.Integer({ description: 'Year the series production ended' }),
    ),
    originalRunStartDate: Type.Optional(
      Type.String({ format: 'date', description: 'Date the series originally ran from' }),
    ),
    originalRunEndDate: Type.Optional(
      Type.String({ format: 'date', description: 'Date the series originally ran to' }),
    ),
    seasonsCount: Type.Optional(Type.Integer({ description: 'Number of seasons' })),
    episodesCount: Type.Optional(Type.Integer({ description: 'Number of episodes' })),
    featureLengthEpisodesCount: Type.Optional(
      Type.Integer({ description: 'Number of feature length episodes' }),
    ),
    productionCompany: Type.Optional(CompanyHeaderSchema),
    originalBroadcaster: Type.Optional(CompanyHeaderSchema),
  },
  { description: 'Base series, returned in search results' },
)

export type SeriesBase = Static<typeof SeriesBaseSchema>

export const SeasonBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Season unique ID' }),
    title: Type.String({ description: 'Season title' }),
    series: Type.Optional(SeriesHeaderSchema),
    seasonNumber: Type.Optional(Type.Integer({ description: 'Season number in series' })),
    numberOfEpisodes: Type.Optional(
      Type.Integer({ description: 'Number of episodes in this season' }),
    ),
  },
  { description: 'Base season, returned in search results' },
)

export type SeasonBase = Static<typeof SeasonBaseSchema>

export const EpisodeFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Episode unique ID' }),
    title: Type.String({ description: 'Episode title' }),
    titleGerman: Type.Optional(Type.String({ description: 'Episode title in German' })),
    titleItalian: Type.Optional(Type.String({ description: 'Episode title in Italian' })),
    titleJapanese: Type.Optional(Type.String({ description: 'Episode title in Japanese' })),
    series: Type.Optional(SeriesBaseSchema),
    season: Type.Optional(SeasonBaseSchema),
    seasonNumber: Type.Optional(Type.Integer({ description: 'Season number' })),
    episodeNumber: Type.Optional(Type.Integer({ description: 'Episode number in season' })),
    productionSerialNumber: Type.Optional(Type.String({ description: 'Production serial number' })),
    featureLength: Type.Optional(
      Type.Boolean({ description: "Whether it's a feature length episode" }),
    ),
    stardateFrom: Type.Optional(Type.Number({ description: 'Starting stardate of episode story' })),
    stardateTo: Type.Optional(Type.Number({ description: 'Ending stardate of episode story' })),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of episode story' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of episode story' })),
    usAirDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Date the episode was first aired in the United States',
      }),
    ),
    finalScriptDate: Type.Optional(
      Type.String({ format: 'date', description: 'Date the episode script was completed' }),
    ),
    writers: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Writers involved in the episode' }),
    ),
    teleplayAuthors: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Teleplay authors involved in the episode' }),
    ),
    storyAuthors: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Story authors involved in the episode' }),
    ),
    directors: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Directors authors involved in the episode' }),
    ),
    performers: Type.Optional(
      Type.Array(PerformerBaseSchema, { description: 'Performers appearing in the episode' }),
    ),
    stuntPerformers: Type.Optional(
      Type.Array(PerformerBaseSchema, { description: 'Stunt performers appearing in the episode' }),
    ),
    standInPerformers: Type.Optional(
      Type.Array(PerformerBaseSchema, {
        description: 'Stand-in performers appearing in the episode',
      }),
    ),
    characters: Type.Optional(
      Type.Array(CharacterBaseSchema, { description: 'Characters appearing in the episode' }),
    ),
  },
  { description: 'Full episode, returned when queried using UID' },
)

export type EpisodeFull = Static<typeof EpisodeFullSchema>

export const EpisodeBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    episodes: Type.Optional(
      Type.Array(EpisodeBaseSchema, { description: 'List of episodes matching given criteria' }),
    ),
  },
  { description: 'Response object for episodes search' },
)

export type EpisodeBaseResponse = Static<typeof EpisodeBaseResponseSchema>

export const EpisodeFullResponseSchema = Type.Object(
  { episode: Type.Optional(EpisodeFullSchema) },
  { description: 'Response object for single episode query' },
)

export type EpisodeFullResponse = Static<typeof EpisodeFullResponseSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'Error code' })),
    message: Type.Optional(Type.String({ description: 'Error message' })),
  },
  { description: 'Error object' },
)

export type Error = Static<typeof ErrorSchema>

export const FoodHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Food unique ID' }),
    name: Type.String({ description: 'Food name' }),
  },
  { description: 'Header food, embedded in other objects' },
)

export type FoodHeader = Static<typeof FoodHeaderSchema>

export const FoodBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Food unique ID' }),
    name: Type.String({ description: 'Food name' }),
    earthlyOrigin: Type.Optional(Type.Boolean({ description: "Whether it's of earthly origin" })),
    dessert: Type.Optional(Type.Boolean({ description: "Whether it's a dessert" })),
    fruit: Type.Optional(Type.Boolean({ description: "Whether it's a fruit" })),
    herbOrSpice: Type.Optional(Type.Boolean({ description: "Whether it's a herb or a spice" })),
    sauce: Type.Optional(Type.Boolean({ description: "Whether it's a sauce" })),
    soup: Type.Optional(Type.Boolean({ description: "Whether it's a soup" })),
    beverage: Type.Optional(Type.Boolean({ description: "Whether it's a beverage" })),
    alcoholicBeverage: Type.Optional(
      Type.Boolean({ description: "Whether it's an alcoholic beverage" }),
    ),
    juice: Type.Optional(Type.Boolean({ description: "Whether it's a juice" })),
    tea: Type.Optional(Type.Boolean({ description: "Whether it's a tea" })),
  },
  { description: 'Base food, returned in search results' },
)

export type FoodBase = Static<typeof FoodBaseSchema>

export const FoodFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Food unique ID' }),
    name: Type.String({ description: 'Food name' }),
    earthlyOrigin: Type.Optional(Type.Boolean({ description: "Whether it's of earthly origin" })),
    dessert: Type.Optional(Type.Boolean({ description: "Whether it's a dessert" })),
    fruit: Type.Optional(Type.Boolean({ description: "Whether it's a fruit" })),
    herbOrSpice: Type.Optional(Type.Boolean({ description: "Whether it's an herb or a spice" })),
    sauce: Type.Optional(Type.Boolean({ description: "Whether it's a sauce" })),
    soup: Type.Optional(Type.Boolean({ description: "Whether it's a soup" })),
    beverage: Type.Optional(Type.Boolean({ description: "Whether it's a beverage" })),
    alcoholicBeverage: Type.Optional(
      Type.Boolean({ description: "Whether it's an alcoholic beverage" }),
    ),
    juice: Type.Optional(Type.Boolean({ description: "Whether it's a juice" })),
    tea: Type.Optional(Type.Boolean({ description: "Whether it's a tea" })),
  },
  { description: 'Full food, returned when queried using UID' },
)

export type FoodFull = Static<typeof FoodFullSchema>

export const FoodBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    foods: Type.Optional(
      Type.Array(FoodBaseSchema, { description: 'List of foods matching given criteria' }),
    ),
  },
  { description: 'Response object for foods search' },
)

export type FoodBaseResponse = Static<typeof FoodBaseResponseSchema>

export const FoodFullResponseSchema = Type.Object(
  { food: Type.Optional(FoodFullSchema) },
  { description: 'Response object for single food query' },
)

export type FoodFullResponse = Static<typeof FoodFullResponseSchema>

export const GenreSchema = Type.Object(
  {
    uid: Type.Optional(Type.String({ description: 'Genre unique ID' })),
    name: Type.Optional(Type.String({ description: 'Genre name' })),
  },
  { description: 'Genre of video games' },
)

export type Genre = Static<typeof GenreSchema>

export const LiteratureHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Literature unique ID' }),
    title: Type.String({ description: 'Literature title' }),
  },
  { description: 'Header literature, embedded in other objects' },
)

export type LiteratureHeader = Static<typeof LiteratureHeaderSchema>

export const LiteratureBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Literature unique ID' }),
    title: Type.String({ description: 'Literature title' }),
    earthlyOrigin: Type.Optional(Type.Boolean({ description: "Whether it's of earthly origin" })),
    shakespeareanWork: Type.Optional(
      Type.Boolean({ description: "Whether it's a Shakespearean work" }),
    ),
    report: Type.Optional(Type.Boolean({ description: "Whether it's a report" })),
    scientificLiterature: Type.Optional(
      Type.Boolean({ description: "Whether it's a scientific literature" }),
    ),
    technicalManual: Type.Optional(
      Type.Boolean({ description: "Whether it's a technical manual" }),
    ),
    religiousLiterature: Type.Optional(
      Type.Boolean({ description: "Whether it's a religious literature" }),
    ),
  },
  { description: 'Base literature, returned in search results' },
)

export type LiteratureBase = Static<typeof LiteratureBaseSchema>

export const LiteratureFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Literature unique ID' }),
    title: Type.String({ description: 'Literature title' }),
    earthlyOrigin: Type.Optional(Type.Boolean({ description: "Whether it's of earthly origin" })),
    shakespeareanWork: Type.Optional(
      Type.Boolean({ description: "Whether it's a Shakespearean work" }),
    ),
    report: Type.Optional(Type.Boolean({ description: "Whether it's a report" })),
    scientificLiterature: Type.Optional(
      Type.Boolean({ description: "Whether it's a scientific literature" }),
    ),
    technicalManual: Type.Optional(
      Type.Boolean({ description: "Whether it's a technical manual" }),
    ),
    religiousLiterature: Type.Optional(
      Type.Boolean({ description: "Whether it's a religious literature" }),
    ),
  },
  { description: 'Full literature, returned when queried using UID' },
)

export type LiteratureFull = Static<typeof LiteratureFullSchema>

export const LiteratureBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    literature: Type.Optional(
      Type.Array(LiteratureBaseSchema, {
        description: 'List of literature matching given criteria',
      }),
    ),
  },
  { description: 'Response object for literature search' },
)

export type LiteratureBaseResponse = Static<typeof LiteratureBaseResponseSchema>

export const LiteratureFullResponseSchema = Type.Object(
  { literature: Type.Optional(LiteratureFullSchema) },
  { description: 'Response object for single literature query' },
)

export type LiteratureFullResponse = Static<typeof LiteratureFullResponseSchema>

export const LocationHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Location unique ID' }),
    name: Type.String({ description: 'Location name' }),
  },
  { description: 'Header location, embedded in other objects' },
)

export type LocationHeader = Static<typeof LocationHeaderSchema>

export const LocationFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Location unique ID' }),
    name: Type.String({ description: 'Location name' }),
    earthlyLocation: Type.Optional(
      Type.Boolean({ description: "Whether it's an earthly location" }),
    ),
    fictionalLocation: Type.Optional(
      Type.Boolean({ description: "Whether it's a fictional location" }),
    ),
    religiousLocation: Type.Optional(
      Type.Boolean({ description: "Whether it's a religious location" }),
    ),
    geographicalLocation: Type.Optional(
      Type.Boolean({ description: "Whether it's a geographical location" }),
    ),
    bodyOfWater: Type.Optional(Type.Boolean({ description: "Whether it's a body of water" })),
    country: Type.Optional(Type.Boolean({ description: "Whether it's a country" })),
    subnationalEntity: Type.Optional(
      Type.Boolean({ description: "Whether it's a subnational entity" }),
    ),
    settlement: Type.Optional(Type.Boolean({ description: "Whether it's a settlement" })),
    usSettlement: Type.Optional(Type.Boolean({ description: "Whether it's a US settlement" })),
    bajoranSettlement: Type.Optional(
      Type.Boolean({ description: "Whether it's a Bajoran settlement" }),
    ),
    colony: Type.Optional(Type.Boolean({ description: "Whether it's a colony" })),
    landform: Type.Optional(Type.Boolean({ description: "Whether it's a landform" })),
    landmark: Type.Optional(Type.Boolean({ description: "Whether it's a landmark" })),
    road: Type.Optional(Type.Boolean({ description: "Whether it's a road" })),
    structure: Type.Optional(Type.Boolean({ description: "Whether it's a structure" })),
    shipyard: Type.Optional(Type.Boolean({ description: "Whether it's a shipyard" })),
    buildingInterior: Type.Optional(
      Type.Boolean({ description: "Whether it's a building interior" }),
    ),
    establishment: Type.Optional(Type.Boolean({ description: "Whether it's a establishment" })),
    medicalEstablishment: Type.Optional(
      Type.Boolean({ description: "Whether it's a medical establishment" }),
    ),
    ds9Establishment: Type.Optional(
      Type.Boolean({ description: "Whether it's a DS9 establishment" }),
    ),
    school: Type.Optional(Type.Boolean({ description: "Whether it's a school" })),
    mirror: Type.Optional(
      Type.Boolean({ description: 'Whether this location is from mirror universe' }),
    ),
    alternateReality: Type.Optional(
      Type.Boolean({ description: 'Whether this location is from alternate reality' }),
    ),
  },
  { description: 'Full location, returned when queried using UID' },
)

export type LocationFull = Static<typeof LocationFullSchema>

export const LocationBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    locations: Type.Optional(
      Type.Array(LocationBaseSchema, { description: 'List of locations matching given criteria' }),
    ),
  },
  { description: 'Response object for locations search' },
)

export type LocationBaseResponse = Static<typeof LocationBaseResponseSchema>

export const LocationFullResponseSchema = Type.Object(
  { location: Type.Optional(LocationFullSchema) },
  { description: 'Response object for single location query' },
)

export type LocationFullResponse = Static<typeof LocationFullResponseSchema>

export const MagazineHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Magazine unique ID' }),
    title: Type.String({ description: 'Magazine title' }),
  },
  { description: 'Header magazine, embedded in other objects' },
)

export type MagazineHeader = Static<typeof MagazineHeaderSchema>

export const MagazineBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Magazine unique ID' }),
    title: Type.String({ description: 'Magazine title' }),
    publishedYear: Type.Optional(Type.Integer({ description: 'Year the magazine was published' })),
    publishedMonth: Type.Optional(
      Type.Integer({ description: 'Month the magazine was published' }),
    ),
    publishedDay: Type.Optional(Type.Integer({ description: 'Day the magazine was published' })),
    coverYear: Type.Optional(Type.Integer({ description: 'Cover publication year' })),
    coverMonth: Type.Optional(Type.Integer({ description: 'Cover publication month' })),
    coverDay: Type.Optional(Type.Integer({ description: 'Cover publication day' })),
    numberOfPages: Type.Optional(Type.Integer({ description: 'Number of pages' })),
    issueNumber: Type.Optional(Type.String({ description: 'Magazine issue number' })),
  },
  { description: 'Base magazine, returned in search results' },
)

export type MagazineBase = Static<typeof MagazineBaseSchema>

export const MagazineSeriesBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Magazine series unique ID' }),
    title: Type.String({ description: 'Magazine series title' }),
    publishedYearFrom: Type.Optional(
      Type.Integer({ description: 'Year from which the magazine series was published' }),
    ),
    publishedMonthFrom: Type.Optional(
      Type.Integer({ description: 'Month from which the magazine series was published' }),
    ),
    publishedYearTo: Type.Optional(
      Type.Integer({ description: 'Year to which the magazine series was published' }),
    ),
    publishedMonthTo: Type.Optional(
      Type.Integer({ description: 'Month to which the magazine series was published' }),
    ),
    numberOfIssues: Type.Optional(Type.Integer({ description: 'Number of issues' })),
  },
  { description: 'Base magazine series, returned in search results' },
)

export type MagazineSeriesBase = Static<typeof MagazineSeriesBaseSchema>

export const MagazineFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Magazine unique ID' }),
    title: Type.String({ description: 'Magazine title' }),
    publishedYear: Type.Optional(Type.Integer({ description: 'Year the magazine was published' })),
    publishedMonth: Type.Optional(
      Type.Integer({ description: 'Month the magazine was published' }),
    ),
    publishedDay: Type.Optional(Type.Integer({ description: 'Day the magazine was published' })),
    coverYear: Type.Optional(Type.Integer({ description: 'Cover publication year' })),
    coverMonth: Type.Optional(Type.Integer({ description: 'Cover publication month' })),
    coverDay: Type.Optional(Type.Integer({ description: 'Cover publication day' })),
    numberOfPages: Type.Optional(Type.Integer({ description: 'Number of pages' })),
    issueNumber: Type.Optional(Type.String({ description: 'Magazine issue number' })),
    magazineSeries: Type.Optional(
      Type.Array(MagazineSeriesBaseSchema, {
        description: 'Magazine series this magazine is included in',
      }),
    ),
    editors: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Editors involved in the magazine' }),
    ),
    publishers: Type.Optional(
      Type.Array(CompanyBaseSchema, { description: 'Magazine publishers' }),
    ),
  },
  { description: 'Full magazine, returned when queried using UID' },
)

export type MagazineFull = Static<typeof MagazineFullSchema>

export const MagazineBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    magazines: Type.Optional(
      Type.Array(MagazineBaseSchema, { description: 'List of magazines matching given criteria' }),
    ),
  },
  { description: 'Response object for magazine search' },
)

export type MagazineBaseResponse = Static<typeof MagazineBaseResponseSchema>

export const MagazineFullResponseSchema = Type.Object(
  { magazine: Type.Optional(MagazineFullSchema) },
  { description: 'Response object for single magazine query' },
)

export type MagazineFullResponse = Static<typeof MagazineFullResponseSchema>

export const MagazineSeriesHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Magazine series unique ID' }),
    title: Type.String({ description: 'Magazine series title' }),
  },
  { description: 'Header book series, embedded in other objects' },
)

export type MagazineSeriesHeader = Static<typeof MagazineSeriesHeaderSchema>

export const MagazineSeriesFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Magazine series unique ID' }),
    title: Type.String({ description: 'Magazine series title' }),
    publishedYearFrom: Type.Optional(
      Type.Integer({ description: 'Year from which the magazine series was published' }),
    ),
    publishedMonthFrom: Type.Optional(
      Type.Integer({ description: 'Month from which the magazine series was published' }),
    ),
    publishedYearTo: Type.Optional(
      Type.Integer({ description: 'Year to which the magazine series was published' }),
    ),
    publishedMonthTo: Type.Optional(
      Type.Integer({ description: 'Month to which the magazine series was published' }),
    ),
    numberOfIssues: Type.Optional(Type.Integer({ description: 'Number of issues' })),
    publishers: Type.Optional(
      Type.Array(CompanyBaseSchema, {
        description: 'Companies that published this magazine series',
      }),
    ),
    editors: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Editors involved in the magazine series' }),
    ),
    magazines: Type.Optional(
      Type.Array(MagazineBaseSchema, { description: 'Magazines included in this magazine series' }),
    ),
  },
  { description: 'Full magazine series, returned when queried using UID' },
)

export type MagazineSeriesFull = Static<typeof MagazineSeriesFullSchema>

export const MagazineSeriesBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    magazineSeries: Type.Optional(
      Type.Array(MagazineSeriesBaseSchema, {
        description: 'List of magazine series matching given criteria',
      }),
    ),
  },
  { description: 'Response object for magazine series search' },
)

export type MagazineSeriesBaseResponse = Static<typeof MagazineSeriesBaseResponseSchema>

export const MagazineSeriesFullResponseSchema = Type.Object(
  { magazineSeries: Type.Optional(MagazineSeriesFullSchema) },
  { description: 'Response object for single magazine series query' },
)

export type MagazineSeriesFullResponse = Static<typeof MagazineSeriesFullResponseSchema>

export const MaterialHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Material unique ID' }),
    name: Type.String({ description: 'Material name' }),
  },
  { description: 'Header material, embedded in other objects' },
)

export type MaterialHeader = Static<typeof MaterialHeaderSchema>

export const MaterialBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Material unique ID' }),
    name: Type.String({ description: 'Material name' }),
    chemicalCompound: Type.Optional(
      Type.Boolean({ description: "Whether it's a chemical compound" }),
    ),
    biochemicalCompound: Type.Optional(
      Type.Boolean({ description: "Whether it's a biochemical compound" }),
    ),
    drug: Type.Optional(Type.Boolean({ description: "Whether it's a drug" })),
    poisonousSubstance: Type.Optional(
      Type.Boolean({ description: "Whether it's a poisonous substance" }),
    ),
    explosive: Type.Optional(Type.Boolean({ description: "Whether it's an explosive" })),
    gemstone: Type.Optional(Type.Boolean({ description: "Whether it's a gemstone" })),
    alloyOrComposite: Type.Optional(
      Type.Boolean({ description: "Whether it's an alloy or a composite" }),
    ),
    fuel: Type.Optional(Type.Boolean({ description: "Whether it's a fuel" })),
    mineral: Type.Optional(Type.Boolean({ description: "Whether it's a mineral" })),
    preciousMaterial: Type.Optional(
      Type.Boolean({ description: "Whether it's a precious material" }),
    ),
  },
  { description: 'Base material, returned in search results' },
)

export type MaterialBase = Static<typeof MaterialBaseSchema>

export const MaterialFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Material unique ID' }),
    name: Type.String({ description: 'Material name' }),
    chemicalCompound: Type.Optional(
      Type.Boolean({ description: "Whether it's a chemical compound" }),
    ),
    biochemicalCompound: Type.Optional(
      Type.Boolean({ description: "Whether it's a biochemical compound" }),
    ),
    drug: Type.Optional(Type.Boolean({ description: "Whether it's a drug" })),
    poisonousSubstance: Type.Optional(
      Type.Boolean({ description: "Whether it's a poisonous substance" }),
    ),
    explosive: Type.Optional(Type.Boolean({ description: "Whether it's an explosive" })),
    gemstone: Type.Optional(Type.Boolean({ description: "Whether it's a gemstone" })),
    alloyOrComposite: Type.Optional(
      Type.Boolean({ description: "Whether it's an alloy or a composite" }),
    ),
    fuel: Type.Optional(Type.Boolean({ description: "Whether it's a fuel" })),
    mineral: Type.Optional(Type.Boolean({ description: "Whether it's a mineral" })),
    preciousMaterial: Type.Optional(
      Type.Boolean({ description: "Whether it's a precious material" }),
    ),
  },
  { description: 'Full material, returned when queried using UID' },
)

export type MaterialFull = Static<typeof MaterialFullSchema>

export const MaterialBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    materials: Type.Optional(
      Type.Array(MaterialBaseSchema, { description: 'List of materials matching given criteria' }),
    ),
  },
  { description: 'Response object for materials search' },
)

export type MaterialBaseResponse = Static<typeof MaterialBaseResponseSchema>

export const MaterialFullResponseSchema = Type.Object(
  { material: Type.Optional(MaterialFullSchema) },
  { description: 'Response object for single material query' },
)

export type MaterialFullResponse = Static<typeof MaterialFullResponseSchema>

export const MedicalConditionHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Medical condition unique ID' }),
    name: Type.String({ description: 'Medical condition name' }),
  },
  { description: 'Header medical condition, embedded in other objects' },
)

export type MedicalConditionHeader = Static<typeof MedicalConditionHeaderSchema>

export const MedicalConditionBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Medical condition unique ID' }),
    name: Type.String({ description: 'Medical condition name' }),
    psychologicalCondition: Type.Optional(
      Type.Boolean({ description: "Whether it's a psychological condition" }),
    ),
  },
  { description: 'Base medical condition, returned in search results' },
)

export type MedicalConditionBase = Static<typeof MedicalConditionBaseSchema>

export const MedicalConditionFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Medical condition unique ID' }),
    name: Type.String({ description: 'Medical condition name' }),
    psychologicalCondition: Type.Optional(
      Type.Boolean({ description: "Whether it's a psychological condition" }),
    ),
  },
  { description: 'Full medical condition, returned when queried using UID' },
)

export type MedicalConditionFull = Static<typeof MedicalConditionFullSchema>

export const MedicalConditionBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    medicalConditions: Type.Optional(
      Type.Array(MedicalConditionBaseSchema, {
        description: 'List of medical conditions matching given criteria',
      }),
    ),
  },
  { description: 'Response object for medical conditions search' },
)

export type MedicalConditionBaseResponse = Static<typeof MedicalConditionBaseResponseSchema>

export const MedicalConditionFullResponseSchema = Type.Object(
  { medicalCondition: Type.Optional(MedicalConditionFullSchema) },
  { description: 'Response object for single medical condition query' },
)

export type MedicalConditionFullResponse = Static<typeof MedicalConditionFullResponseSchema>

export const MovieHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Movie unique ID' }),
    title: Type.String({ description: 'Movie title' }),
  },
  { description: 'Header movie, embedded in other objects' },
)

export type MovieHeader = Static<typeof MovieHeaderSchema>

export const MovieFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Movie unique ID' }),
    title: Type.String({ description: 'Movie title' }),
    mainDirector: Type.Optional(StaffBaseSchema),
    titleBulgarian: Type.Optional(Type.String({ description: 'Movie title in Bulgarian' })),
    titleCatalan: Type.Optional(Type.String({ description: 'Movie title in Catalan' })),
    titleChineseTraditional: Type.Optional(
      Type.String({ description: 'Movie title in Chinese traditional' }),
    ),
    titleGerman: Type.Optional(Type.String({ description: 'Movie title in German' })),
    titleItalian: Type.Optional(Type.String({ description: 'Movie title in Italian' })),
    titleJapanese: Type.Optional(Type.String({ description: 'Movie title in Japanese' })),
    titlePolish: Type.Optional(Type.String({ description: 'Movie title in Polish' })),
    titleRussian: Type.Optional(Type.String({ description: 'Movie title in Russian' })),
    titleSerbian: Type.Optional(Type.String({ description: 'Movie title in Serbian' })),
    titleSpanish: Type.Optional(Type.String({ description: 'Movie title in Spanish' })),
    stardateFrom: Type.Optional(Type.Number({ description: 'Starting stardate of movie story' })),
    stardateTo: Type.Optional(Type.Number({ description: 'Ending stardate of movie story' })),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of movie story' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of movie story' })),
    usReleaseDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Date the movie was first released in the United States',
      }),
    ),
    writers: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Writers involved in the movie' }),
    ),
    screenplayAuthors: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Screenplay authors involved in the movie' }),
    ),
    storyAuthors: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Story authors authors involved in the movie' }),
    ),
    directors: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Directors authors involved in the movie' }),
    ),
    producers: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Producers authors involved in the movie' }),
    ),
    staff: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'Other staff involved in the movie' }),
    ),
    performers: Type.Optional(
      Type.Array(PerformerBaseSchema, { description: 'Performers appearing in the movie' }),
    ),
    stuntPerformers: Type.Optional(
      Type.Array(PerformerBaseSchema, { description: 'Stunt performers appearing in the movie' }),
    ),
    standInPerformers: Type.Optional(
      Type.Array(PerformerBaseSchema, {
        description: 'Stand-in performers appearing in the movie',
      }),
    ),
    characters: Type.Optional(
      Type.Array(CharacterBaseSchema, { description: 'Characters appearing in the movie' }),
    ),
  },
  { description: 'Full movie, returned when queried using UID' },
)

export type MovieFull = Static<typeof MovieFullSchema>

export const MovieBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    movies: Type.Optional(
      Type.Array(MovieBaseSchema, { description: 'List of movies matching given criteria' }),
    ),
  },
  { description: 'Response object for movies search' },
)

export type MovieBaseResponse = Static<typeof MovieBaseResponseSchema>

export const MovieFullResponseSchema = Type.Object(
  { movie: Type.Optional(MovieFullSchema) },
  { description: 'Response object for single movie query' },
)

export type MovieFullResponse = Static<typeof MovieFullResponseSchema>

export const OccupationHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Occupation unique ID' }),
    name: Type.String({ description: 'Occupation name' }),
  },
  { description: 'Header occupation, embedded in other objects' },
)

export type OccupationHeader = Static<typeof OccupationHeaderSchema>

export const OccupationFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Occupation unique ID' }),
    name: Type.String({ description: 'Occupation name' }),
    legalOccupation: Type.Optional(
      Type.Boolean({ description: "Whether it's a legal occupation" }),
    ),
    medicalOccupation: Type.Optional(
      Type.Boolean({ description: "Whether it's a medical occupation" }),
    ),
    scientificOccupation: Type.Optional(
      Type.Boolean({ description: "Whether it's a scientific occupation" }),
    ),
    characters: Type.Optional(
      Type.Array(CharacterBaseSchema, { description: 'Characters with this occupation' }),
    ),
  },
  { description: 'Full occupation, returned when queried using UID' },
)

export type OccupationFull = Static<typeof OccupationFullSchema>

export const OccupationBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    occupations: Type.Optional(
      Type.Array(OccupationBaseSchema, {
        description: 'List of occupations matching given criteria',
      }),
    ),
  },
  { description: 'Response object for occupations search' },
)

export type OccupationBaseResponse = Static<typeof OccupationBaseResponseSchema>

export const OccupationFullResponseSchema = Type.Object(
  { occupation: Type.Optional(OccupationFullSchema) },
  { description: 'Response object for single occupation query' },
)

export type OccupationFullResponse = Static<typeof OccupationFullResponseSchema>

export const OrganizationHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Organization unique ID' }),
    name: Type.String({ description: 'Organization name' }),
  },
  { description: 'Header organization, embedded in other objects' },
)

export type OrganizationHeader = Static<typeof OrganizationHeaderSchema>

export const OrganizationFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Organization unique ID' }),
    name: Type.String({ description: 'Organization name' }),
    government: Type.Optional(Type.Boolean({ description: "Whether it's a government" })),
    intergovernmentalOrganization: Type.Optional(
      Type.Boolean({ description: "Whether it's an intergovernmental organization" }),
    ),
    researchOrganization: Type.Optional(
      Type.Boolean({ description: "Whether it's a research organization" }),
    ),
    sportOrganization: Type.Optional(
      Type.Boolean({ description: "Whether it's a sport organization" }),
    ),
    medicalOrganization: Type.Optional(
      Type.Boolean({ description: "Whether it's a medical organization" }),
    ),
    militaryOrganization: Type.Optional(
      Type.Boolean({ description: "Whether it's a military organization" }),
    ),
    militaryUnit: Type.Optional(Type.Boolean({ description: "Whether it's a military unit" })),
    governmentAgency: Type.Optional(
      Type.Boolean({ description: "Whether it's a government agency" }),
    ),
    lawEnforcementAgency: Type.Optional(
      Type.Boolean({ description: "Whether it's a law enforcement agency" }),
    ),
    prisonOrPenalColony: Type.Optional(
      Type.Boolean({ description: "Whether it's a prison or penal colony" }),
    ),
    mirror: Type.Optional(
      Type.Boolean({ description: 'Whether this organization is from mirror universe' }),
    ),
    alternateReality: Type.Optional(
      Type.Boolean({ description: 'Whether this organization is from alternate reality' }),
    ),
    characters: Type.Optional(
      Type.Array(CharacterBaseSchema, { description: 'Characters belonging to this organization' }),
    ),
  },
  { description: 'Full organization, returned when queried using UID' },
)

export type OrganizationFull = Static<typeof OrganizationFullSchema>

export const OrganizationBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    organizations: Type.Optional(
      Type.Array(OrganizationBaseSchema, {
        description: 'List of organizations matching given criteria',
      }),
    ),
  },
  { description: 'Response object for organizations search' },
)

export type OrganizationBaseResponse = Static<typeof OrganizationBaseResponseSchema>

export const OrganizationFullResponseSchema = Type.Object(
  { organization: Type.Optional(OrganizationFullSchema) },
  { description: 'Response object for single organization query' },
)

export type OrganizationFullResponse = Static<typeof OrganizationFullResponseSchema>

export const PerformerHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Performer unique ID' }),
    name: Type.String({ description: 'Performer name' }),
  },
  { description: 'Header performer, embedded in other objects' },
)

export type PerformerHeader = Static<typeof PerformerHeaderSchema>

export const PerformerFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Performer unique ID' }),
    name: Type.String({ description: 'Performer name' }),
    birthName: Type.Optional(Type.String({ description: 'Performer birth name' })),
    gender: Type.Optional(GenderSchema),
    dateOfBirth: Type.Optional(
      Type.String({ format: 'date', description: 'Date the performer was born' }),
    ),
    placeOfBirth: Type.Optional(Type.String({ description: 'Place the performer was born' })),
    dateOfDeath: Type.Optional(
      Type.String({ format: 'date', description: 'Date the performer died' }),
    ),
    placeOfDeath: Type.Optional(Type.String({ description: 'Place the performer died' })),
    animalPerformer: Type.Optional(
      Type.Boolean({ description: "Whether it's an animal performer" }),
    ),
    disPerformer: Type.Optional(
      Type.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: Discovery",
      }),
    ),
    ds9Performer: Type.Optional(
      Type.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: Deep Space Nine",
      }),
    ),
    entPerformer: Type.Optional(
      Type.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: Enterprise",
      }),
    ),
    filmPerformer: Type.Optional(
      Type.Boolean({ description: "Whether it's a performer that appeared in a Star Trek movie" }),
    ),
    standInPerformer: Type.Optional(
      Type.Boolean({ description: "Whether it's a stand-in performer" }),
    ),
    stuntPerformer: Type.Optional(Type.Boolean({ description: "Whether it's a stunt performer" })),
    tasPerformer: Type.Optional(
      Type.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: The Animated Series",
      }),
    ),
    tngPerformer: Type.Optional(
      Type.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: The Next Generation",
      }),
    ),
    tosPerformer: Type.Optional(
      Type.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: The Original Series",
      }),
    ),
    videoGamePerformer: Type.Optional(
      Type.Boolean({ description: "Whether it's a video game performer" }),
    ),
    voicePerformer: Type.Optional(Type.Boolean({ description: "Whether it's a voice performer" })),
    voyPerformer: Type.Optional(
      Type.Boolean({ description: "Whether it's a performer that appeared in Star Trek: Voyager" }),
    ),
    episodesPerformances: Type.Optional(
      Type.Array(EpisodeBaseSchema, {
        description: 'Episodes in which this person appeared as a performer',
      }),
    ),
    episodesStuntPerformances: Type.Optional(
      Type.Array(EpisodeBaseSchema, {
        description: 'Episodes in which this person appeared as a stunt performer',
      }),
    ),
    episodesStandInPerformances: Type.Optional(
      Type.Array(EpisodeBaseSchema, {
        description: 'Episodes in which this person appeared as a stand-in performer',
      }),
    ),
    moviesPerformances: Type.Optional(
      Type.Array(MovieBaseSchema, {
        description: 'Movies in which this person appeared as a performer',
      }),
    ),
    moviesStuntPerformances: Type.Optional(
      Type.Array(MovieBaseSchema, {
        description: 'Movies in which this person appeared as a stunt performer',
      }),
    ),
    moviesStandInPerformances: Type.Optional(
      Type.Array(MovieBaseSchema, {
        description: 'Movies in which this person appeared as a stand-in performer',
      }),
    ),
    characters: Type.Optional(
      Type.Array(CharacterBaseSchema, { description: 'Characters played by this performer' }),
    ),
  },
  { description: 'Full performer, returned when queried using UID' },
)

export type PerformerFull = Static<typeof PerformerFullSchema>

export const PerformerBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    performers: Type.Optional(
      Type.Array(PerformerBaseSchema, {
        description: 'List of performers matching given criteria',
      }),
    ),
  },
  { description: 'Response object for performers search' },
)

export type PerformerBaseResponse = Static<typeof PerformerBaseResponseSchema>

export const PerformerFullResponseSchema = Type.Object(
  { performer: Type.Optional(PerformerFullSchema) },
  { description: 'Response object for single performer query' },
)

export type PerformerFullResponse = Static<typeof PerformerFullResponseSchema>

export const PlatformSchema = Type.Object(
  {
    uid: Type.Optional(Type.String({ description: 'Platform unique ID' })),
    name: Type.Optional(Type.String({ description: 'Platform name' })),
  },
  { description: 'Platform of video games' },
)

export type Platform = Static<typeof PlatformSchema>

export const ProductionRunUnitSchema = Type.Union([Type.Literal('BOX'), Type.Literal('SET')], {
  description: 'Production run unit',
})

export type ProductionRunUnit = Static<typeof ProductionRunUnitSchema>

export const SeasonFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Season unique ID' }),
    title: Type.String({ description: 'Season title' }),
    series: Type.Optional(SeriesBaseSchema),
    seasonNumber: Type.Optional(Type.Integer({ description: 'Season number in series' })),
    numberOfEpisodes: Type.Optional(
      Type.Integer({ description: 'Number of episodes in this season' }),
    ),
    episodes: Type.Optional(
      Type.Array(EpisodeBaseSchema, { description: 'Episodes in this season' }),
    ),
  },
  { description: 'Full location, returned when queried using UID' },
)

export type SeasonFull = Static<typeof SeasonFullSchema>

export const SeasonBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    seasons: Type.Optional(
      Type.Array(SeasonBaseSchema, { description: 'List of seasons matching given criteria' }),
    ),
  },
  { description: 'Response object for seasons search' },
)

export type SeasonBaseResponse = Static<typeof SeasonBaseResponseSchema>

export const SeasonFullResponseSchema = Type.Object(
  { season: Type.Optional(SeasonFullSchema) },
  { description: 'Response object for single season query' },
)

export type SeasonFullResponse = Static<typeof SeasonFullResponseSchema>

export const SeriesFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Series unique ID' }),
    title: Type.String({ description: 'Series title' }),
    abbreviation: Type.String({ description: 'Series abbreviation' }),
    productionStartYear: Type.Optional(
      Type.Integer({ description: 'Year the series production started' }),
    ),
    productionEndYear: Type.Optional(
      Type.Integer({ description: 'Year the series production ended' }),
    ),
    originalRunStartDate: Type.Optional(
      Type.String({ format: 'date', description: 'Date the series originally ran from' }),
    ),
    originalRunEndDate: Type.Optional(
      Type.String({ format: 'date', description: 'Date the series originally ran to' }),
    ),
    seasonsCount: Type.Optional(Type.Integer({ description: 'Number of seasons' })),
    episodesCount: Type.Optional(Type.Integer({ description: 'Number of episodes' })),
    featureLengthEpisodesCount: Type.Optional(
      Type.Integer({ description: 'Number of feature length episodes' }),
    ),
    productionCompany: Type.Optional(CompanyBaseSchema),
    originalBroadcaster: Type.Optional(CompanyBaseSchema),
    episodes: Type.Optional(
      Type.Array(EpisodeBaseSchema, { description: 'Episodes in the series' }),
    ),
    seasons: Type.Optional(Type.Array(SeasonBaseSchema, { description: 'Seasons in the series' })),
  },
  { description: 'Full series, returned when queried using UID' },
)

export type SeriesFull = Static<typeof SeriesFullSchema>

export const SeriesBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    series: Type.Optional(
      Type.Array(SeriesBaseSchema, { description: 'List of series matching given criteria' }),
    ),
  },
  { description: 'Response object for series search' },
)

export type SeriesBaseResponse = Static<typeof SeriesBaseResponseSchema>

export const SeriesFullResponseSchema = Type.Object(
  { series: Type.Optional(SeriesFullSchema) },
  { description: 'Response object for single series query' },
)

export type SeriesFullResponse = Static<typeof SeriesFullResponseSchema>

export const SoundtrackHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Soundtrack unique ID' }),
    title: Type.String({ description: 'Soundtrack title' }),
  },
  { description: 'Header soundtrack, embedded in other objects' },
)

export type SoundtrackHeader = Static<typeof SoundtrackHeaderSchema>

export const SoundtrackBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Soundtrack unique ID' }),
    title: Type.String({ description: 'Soundtrack title' }),
    releaseDate: Type.Optional(Type.String({ format: 'date', description: 'Release date' })),
    length: Type.Optional(Type.Integer({ description: 'Length, in seconds' })),
  },
  { description: 'Base soundtrack, returned in search results' },
)

export type SoundtrackBase = Static<typeof SoundtrackBaseSchema>

export const SoundtrackFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Soundtrack unique ID' }),
    title: Type.String({ description: 'Soundtrack title' }),
    releaseDate: Type.Optional(Type.String({ format: 'date', description: 'Release date' })),
    length: Type.Optional(Type.Integer({ description: 'Length, in seconds' })),
    labels: Type.Optional(
      Type.Array(CompanyBaseSchema, { description: 'Labels this soundtrack was relesed by' }),
    ),
    composers: Type.Optional(Type.Array(StaffBaseSchema, { description: 'Composers' })),
    contributors: Type.Optional(
      Type.Array(StaffBaseSchema, {
        description: 'Other musicians that contributed to this soundtrack',
      }),
    ),
    orchestrators: Type.Optional(Type.Array(StaffBaseSchema, { description: 'Orchestrators' })),
    references: Type.Optional(Type.Array(ReferenceSchema, { description: 'References' })),
  },
  { description: 'Full soundtrack, returned when queried using UID' },
)

export type SoundtrackFull = Static<typeof SoundtrackFullSchema>

export const SoundtrackBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    soundtracks: Type.Optional(
      Type.Array(SoundtrackBaseSchema, {
        description: 'List of soundtracks matching given criteria',
      }),
    ),
  },
  { description: 'Response object for soundtracks search' },
)

export type SoundtrackBaseResponse = Static<typeof SoundtrackBaseResponseSchema>

export const SoundtrackFullResponseSchema = Type.Object(
  { soundtrack: Type.Optional(SoundtrackFullSchema) },
  { description: 'Response object for single soundtrack query' },
)

export type SoundtrackFullResponse = Static<typeof SoundtrackFullResponseSchema>

export const SpacecraftHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Spacecraft unique ID' }),
    name: Type.String({ description: 'Spacecraft name' }),
  },
  { description: 'Header spacecraft, embedded in other objects' },
)

export type SpacecraftHeader = Static<typeof SpacecraftHeaderSchema>

export const SpacecraftClassHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Spacecraft class unique ID' }),
    name: Type.String({ description: 'Spacecraft class name' }),
  },
  { description: 'Header spacecraft class, embedded in other objects' },
)

export type SpacecraftClassHeader = Static<typeof SpacecraftClassHeaderSchema>

export const SpacecraftBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Spacecraft unique ID' }),
    name: Type.String({ description: 'Spacecraft name' }),
    registry: Type.Optional(Type.String({ description: 'Spacecraft registry' })),
    status: Type.Optional(
      Type.String({
        description:
          'Status of a spacecraft (in prime reality, if spacecraft was in more than one realities)',
      }),
    ),
    dateStatus: Type.Optional(
      Type.String({ description: 'Date the spacecraft status was last known' }),
    ),
    spacecraftClass: Type.Optional(SpacecraftClassHeaderSchema),
    owner: Type.Optional(OrganizationHeaderSchema),
    operator: Type.Optional(OrganizationHeaderSchema),
  },
  { description: 'Base spacecraft, returned in search results' },
)

export type SpacecraftBase = Static<typeof SpacecraftBaseSchema>

export const SpeciesHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Species unique ID' }),
    name: Type.String({ description: 'Species name' }),
  },
  { description: 'Header species, embedded in other objects' },
)

export type SpeciesHeader = Static<typeof SpeciesHeaderSchema>

export const SpacecraftClassBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Spacecraft class unique ID' }),
    name: Type.String({ description: 'Spacecraft class name' }),
    numberOfDecks: Type.Optional(Type.Integer({ description: 'Number of decks' })),
    warpCapable: Type.Optional(
      Type.Boolean({ description: "Whether it's a warp-capable spacecraft class" }),
    ),
    alternateReality: Type.Optional(
      Type.Boolean({ description: 'Whether this spacecraft class is from alternate reality' }),
    ),
    activeFrom: Type.Optional(
      Type.String({ description: 'Starting period when this spacecraft class was in use' }),
    ),
    activeTo: Type.Optional(
      Type.String({ description: 'Ending period when this spacecraft class was in use' }),
    ),
    species: Type.Optional(SpeciesHeaderSchema),
    owner: Type.Optional(OrganizationHeaderSchema),
    operator: Type.Optional(OrganizationHeaderSchema),
    affiliation: Type.Optional(OrganizationHeaderSchema),
  },
  { description: 'Base spacecraft class, returned in search results' },
)

export type SpacecraftClassBase = Static<typeof SpacecraftClassBaseSchema>

export const SpacecraftTypeSchema = Type.Object(
  {
    uid: Type.Optional(Type.String({ description: 'Spacecraft type unique ID' })),
    name: Type.Optional(Type.String({ description: 'Spacecraft type name' })),
  },
  { description: 'Rating of video release, etc.' },
)

export type SpacecraftType = Static<typeof SpacecraftTypeSchema>

export const SpacecraftFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Spacecraft unique ID' }),
    name: Type.String({ description: 'Spacecraft name' }),
    registry: Type.Optional(Type.String({ description: 'Spacecraft registry' })),
    status: Type.Optional(
      Type.String({
        description:
          'Status of a spacecraft (in prime reality, if spacecraft was in more than one realities)',
      }),
    ),
    dateStatus: Type.Optional(
      Type.String({ description: 'Date the spacecraft status was last known' }),
    ),
    spacecraftClass: Type.Optional(SpacecraftClassBaseSchema),
    owner: Type.Optional(OrganizationBaseSchema),
    operator: Type.Optional(OrganizationBaseSchema),
    spacecraftTypes: Type.Optional(
      Type.Array(SpacecraftTypeSchema, { description: 'Spacecraft types' }),
    ),
  },
  { description: 'Full spacecraft, returned when queried using UID' },
)

export type SpacecraftFull = Static<typeof SpacecraftFullSchema>

export const SpacecraftBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    spacecrafts: Type.Optional(
      Type.Array(SpacecraftBaseSchema, {
        description: 'List of spacecrafts matching given criteria',
      }),
    ),
  },
  { description: 'Response object for spacecrafts search' },
)

export type SpacecraftBaseResponse = Static<typeof SpacecraftBaseResponseSchema>

export const SpacecraftFullResponseSchema = Type.Object(
  { spacecraft: Type.Optional(SpacecraftFullSchema) },
  { description: 'Response object for single spacecraft query' },
)

export type SpacecraftFullResponse = Static<typeof SpacecraftFullResponseSchema>

export const SpacecraftClassFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Spacecraft class unique ID' }),
    name: Type.String({ description: 'Spacecraft class name' }),
    numberOfDecks: Type.Optional(Type.Integer({ description: 'Number of decks' })),
    warpCapable: Type.Optional(
      Type.Boolean({ description: "Whether it's a warp-capable spacecraft class" }),
    ),
    alternateReality: Type.Optional(
      Type.Boolean({ description: 'Whether this spacecraft class is from alternate reality' }),
    ),
    activeFrom: Type.Optional(
      Type.String({ description: 'Starting period when this spacecraft class was in use' }),
    ),
    activeTo: Type.Optional(
      Type.String({ description: 'Ending period when this spacecraft class was in use' }),
    ),
    species: Type.Optional(SpeciesHeaderSchema),
    owner: Type.Optional(OrganizationBaseSchema),
    operator: Type.Optional(OrganizationBaseSchema),
    affiliation: Type.Optional(OrganizationBaseSchema),
    spacecraftTypes: Type.Optional(
      Type.Array(SpacecraftTypeSchema, { description: 'Spacecraft types' }),
    ),
    spacecrafts: Type.Optional(Type.Array(SpacecraftBaseSchema, { description: 'Spacecrafts' })),
  },
  { description: 'Full spacecraft class, returned when queried using UID' },
)

export type SpacecraftClassFull = Static<typeof SpacecraftClassFullSchema>

export const SpacecraftClassBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    spacecraftClasses: Type.Optional(
      Type.Array(SpacecraftClassBaseSchema, {
        description: 'List of spacecraft classes matching given criteria',
      }),
    ),
  },
  { description: 'Response object for spacecraft classes search' },
)

export type SpacecraftClassBaseResponse = Static<typeof SpacecraftClassBaseResponseSchema>

export const SpacecraftClassFullResponseSchema = Type.Object(
  { spacecraftClass: Type.Optional(SpacecraftClassFullSchema) },
  { description: 'Response object for single spacecraft class query' },
)

export type SpacecraftClassFullResponse = Static<typeof SpacecraftClassFullResponseSchema>

export const SpeciesBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Species unique ID' }),
    name: Type.String({ description: 'Species name' }),
    homeworld: Type.Optional(AstronomicalObjectHeaderSchema),
    quadrant: Type.Optional(AstronomicalObjectHeaderSchema),
    extinctSpecies: Type.Optional(Type.Boolean({ description: "Whether it's an extinct species" })),
    warpCapableSpecies: Type.Optional(
      Type.Boolean({ description: "Whether it's a warp-capable species" }),
    ),
    extraGalacticSpecies: Type.Optional(
      Type.Boolean({ description: "Whether it's an extra-galactic species" }),
    ),
    humanoidSpecies: Type.Optional(
      Type.Boolean({ description: "Whether it's a humanoid species" }),
    ),
    reptilianSpecies: Type.Optional(
      Type.Boolean({ description: "Whether it's a reptilian species" }),
    ),
    nonCorporealSpecies: Type.Optional(
      Type.Boolean({ description: "Whether it's a non-corporeal species" }),
    ),
    shapeshiftingSpecies: Type.Optional(
      Type.Boolean({ description: "Whether it's a shapeshifting species" }),
    ),
    spaceborneSpecies: Type.Optional(
      Type.Boolean({ description: "Whether it's a spaceborne species" }),
    ),
    telepathicSpecies: Type.Optional(
      Type.Boolean({ description: "Whether it's a telepathic species" }),
    ),
    transDimensionalSpecies: Type.Optional(
      Type.Boolean({ description: "Whether it's a trans-dimensional species" }),
    ),
    unnamedSpecies: Type.Optional(Type.Boolean({ description: "Whether it's a unnamed species" })),
    alternateReality: Type.Optional(
      Type.Boolean({ description: 'Whether this species is from alternate reality' }),
    ),
  },
  { description: 'Base species, returned in search results' },
)

export type SpeciesBase = Static<typeof SpeciesBaseSchema>

export const SpeciesFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Species unique ID' }),
    name: Type.String({ description: 'Species name' }),
    homeworld: Type.Optional(AstronomicalObjectBaseSchema),
    quadrant: Type.Optional(AstronomicalObjectBaseSchema),
    extinctSpecies: Type.Optional(Type.Boolean({ description: "Whether it's an extinct species" })),
    warpCapableSpecies: Type.Optional(
      Type.Boolean({ description: "Whether it's a warp-capable species" }),
    ),
    extraGalacticSpecies: Type.Optional(
      Type.Boolean({ description: "Whether it's an extra-galactic species" }),
    ),
    humanoidSpecies: Type.Optional(
      Type.Boolean({ description: "Whether it's a humanoid species" }),
    ),
    reptilianSpecies: Type.Optional(
      Type.Boolean({ description: "Whether it's a reptilian species" }),
    ),
    nonCorporealSpecies: Type.Optional(
      Type.Boolean({ description: "Whether it's a non-corporeal species" }),
    ),
    shapeshiftingSpecies: Type.Optional(
      Type.Boolean({ description: "Whether it's a shapeshifting species" }),
    ),
    spaceborneSpecies: Type.Optional(
      Type.Boolean({ description: "Whether it's a spaceborne species" }),
    ),
    telepathicSpecies: Type.Optional(
      Type.Boolean({ description: "Whether it's a telepathic species" }),
    ),
    transDimensionalSpecies: Type.Optional(
      Type.Boolean({ description: "Whether it's a trans-dimensional species" }),
    ),
    unnamedSpecies: Type.Optional(Type.Boolean({ description: "Whether it's a unnamed species" })),
    alternateReality: Type.Optional(
      Type.Boolean({ description: 'Whether this species is from alternate reality' }),
    ),
    characters: Type.Optional(
      Type.Array(CharacterBaseSchema, { description: 'Characters belonging to the species' }),
    ),
  },
  { description: 'Full species, returned when queried using UID' },
)

export type SpeciesFull = Static<typeof SpeciesFullSchema>

export const SpeciesBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    species: Type.Optional(
      Type.Array(SpeciesBaseSchema, { description: 'List of species matching given criteria' }),
    ),
  },
  { description: 'Response object for species search' },
)

export type SpeciesBaseResponse = Static<typeof SpeciesBaseResponseSchema>

export const SpeciesFullResponseSchema = Type.Object(
  { species: Type.Optional(SpeciesFullSchema) },
  { description: 'Response object for single species query' },
)

export type SpeciesFullResponse = Static<typeof SpeciesFullResponseSchema>

export const StaffFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Staff unique ID' }),
    name: Type.String({ description: 'Staff name' }),
    birthName: Type.Optional(Type.String({ description: 'Staff birth name' })),
    gender: Type.Optional(GenderSchema),
    dateOfBirth: Type.Optional(
      Type.String({ format: 'date', description: 'Date the staff was born' }),
    ),
    placeOfBirth: Type.Optional(Type.String({ description: 'Place the staff was born' })),
    dateOfDeath: Type.Optional(Type.String({ format: 'date', description: 'Date the staff died' })),
    placeOfDeath: Type.Optional(Type.String({ description: 'Place the staff died' })),
    artDepartment: Type.Optional(
      Type.Boolean({ description: 'Whether this person is from art department' }),
    ),
    artDirector: Type.Optional(
      Type.Boolean({ description: 'Whether this person is an art director' }),
    ),
    productionDesigner: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a production designer' }),
    ),
    cameraAndElectricalDepartment: Type.Optional(
      Type.Boolean({ description: 'Whether this person is from camera and electrical department' }),
    ),
    cinematographer: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a cinematographer' }),
    ),
    castingDepartment: Type.Optional(
      Type.Boolean({ description: 'Whether this person is from casting department' }),
    ),
    costumeDepartment: Type.Optional(
      Type.Boolean({ description: 'Whether this person is from costume department' }),
    ),
    costumeDesigner: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a custume designer' }),
    ),
    director: Type.Optional(Type.Boolean({ description: 'Whether this person is a director' })),
    assistantOrSecondUnitDirector: Type.Optional(
      Type.Boolean({
        description: 'Whether this person is an assistant or secound unit director director',
      }),
    ),
    exhibitAndAttractionStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is an exhibit and attraction staff' }),
    ),
    filmEditor: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a film editor' }),
    ),
    linguist: Type.Optional(Type.Boolean({ description: 'Whether this person is a linguist' })),
    locationStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a location staff' }),
    ),
    makeupStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a make-up staff' }),
    ),
    musicDepartment: Type.Optional(
      Type.Boolean({ description: 'Whether this person is from music department' }),
    ),
    composer: Type.Optional(Type.Boolean({ description: 'Whether this person is a composer' })),
    personalAssistant: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a personal assistant' }),
    ),
    producer: Type.Optional(Type.Boolean({ description: 'Whether this person is a producer' })),
    productionAssociate: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a production associate' }),
    ),
    productionStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a production staff' }),
    ),
    publicationStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a publication staff' }),
    ),
    scienceConsultant: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a science consultant' }),
    ),
    soundDepartment: Type.Optional(
      Type.Boolean({ description: 'Whether this person is from sound department' }),
    ),
    specialAndVisualEffectsStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a special and visual effects staff' }),
    ),
    author: Type.Optional(Type.Boolean({ description: 'Whether this person is an author' })),
    audioAuthor: Type.Optional(
      Type.Boolean({ description: 'Whether this person is an audio author' }),
    ),
    calendarArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a calendar artist' }),
    ),
    comicArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a comic artist' }),
    ),
    comicAuthor: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a comic author' }),
    ),
    comicColorArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a comic color artist' }),
    ),
    comicInteriorArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a comic interior artist' }),
    ),
    comicInkArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a comic ink artist' }),
    ),
    comicPencilArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a comic pencil artist' }),
    ),
    comicLetterArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a comic letter artist' }),
    ),
    comicStripArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a comic strip artist' }),
    ),
    gameArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a game artist' }),
    ),
    gameAuthor: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a game author' }),
    ),
    novelArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a novel artist' }),
    ),
    novelAuthor: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a novel author' }),
    ),
    referenceArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a reference artist' }),
    ),
    referenceAuthor: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a reference author' }),
    ),
    publicationArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a publication artist' }),
    ),
    publicationDesigner: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a publication designer' }),
    ),
    publicationEditor: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a publication editor' }),
    ),
    publicityArtist: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a publicity artist' }),
    ),
    cbsDigitalStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a part of CBS digital staff' }),
    ),
    ilmProductionStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a part of ILM production staff' }),
    ),
    specialFeaturesStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a special features artist' }),
    ),
    storyEditor: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a story editor' }),
    ),
    studioExecutive: Type.Optional(
      Type.Boolean({ description: 'Whether this person is a studio executive' }),
    ),
    stuntDepartment: Type.Optional(
      Type.Boolean({ description: 'Whether this person is from stunt department' }),
    ),
    transportationDepartment: Type.Optional(
      Type.Boolean({ description: 'Whether this person is from transportation department' }),
    ),
    videoGameProductionStaff: Type.Optional(
      Type.Boolean({ description: 'Whether this person is video game production staff' }),
    ),
    writer: Type.Optional(Type.Boolean({ description: 'Whether this person is a writer' })),
    writtenEpisodes: Type.Optional(
      Type.Array(EpisodeBaseSchema, { description: 'Episodes written by this person' }),
    ),
    teleplayAuthoredEpisodes: Type.Optional(
      Type.Array(EpisodeBaseSchema, {
        description: 'Episodes to which this person has written teleplay',
      }),
    ),
    storyAuthoredEpisodes: Type.Optional(
      Type.Array(EpisodeBaseSchema, {
        description: 'Episodes to which this person has written story',
      }),
    ),
    directedEpisodes: Type.Optional(
      Type.Array(EpisodeBaseSchema, { description: 'Episodes directed by this person' }),
    ),
    episodes: Type.Optional(
      Type.Array(EpisodeBaseSchema, { description: 'Episodes on which this person worked' }),
    ),
    writtenMovies: Type.Optional(
      Type.Array(MovieBaseSchema, { description: 'Movies written by this person' }),
    ),
    screenplayAuthoredMovies: Type.Optional(
      Type.Array(MovieBaseSchema, {
        description: 'Movies to which this person has written screenplay',
      }),
    ),
    storyAuthoredMovies: Type.Optional(
      Type.Array(MovieBaseSchema, { description: 'Movies to which this person has written story' }),
    ),
    directedMovies: Type.Optional(
      Type.Array(MovieBaseSchema, { description: 'Movies directed by this person' }),
    ),
    producedMovies: Type.Optional(
      Type.Array(MovieBaseSchema, { description: 'Movies produced by this person' }),
    ),
    movies: Type.Optional(
      Type.Array(MovieBaseSchema, { description: 'Movies on which this person worked' }),
    ),
  },
  { description: 'Full staff, returned when queried using UID' },
)

export type StaffFull = Static<typeof StaffFullSchema>

export const StaffBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    staff: Type.Optional(
      Type.Array(StaffBaseSchema, { description: 'List of staff matching given criteria' }),
    ),
  },
  { description: 'Response object for staff search' },
)

export type StaffBaseResponse = Static<typeof StaffBaseResponseSchema>

export const StaffFullResponseSchema = Type.Object(
  { staff: Type.Optional(StaffFullSchema) },
  { description: 'Response object for single staff query' },
)

export type StaffFullResponse = Static<typeof StaffFullResponseSchema>

export const TechnologyHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Technology unique ID' }),
    name: Type.String({ description: 'Technology name' }),
  },
  { description: 'Header technology, embedded in other objects' },
)

export type TechnologyHeader = Static<typeof TechnologyHeaderSchema>

export const TechnologyBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Technology unique ID' }),
    name: Type.String({ description: 'Technology name' }),
    borgTechnology: Type.Optional(Type.Boolean({ description: "Whether it's a Borg technology" })),
    borgComponent: Type.Optional(Type.Boolean({ description: "Whether it's a Borg component" })),
    communicationsTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a communications technology" }),
    ),
    computerTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a computer technology" }),
    ),
    computerProgramming: Type.Optional(
      Type.Boolean({ description: "Whether it's a technology related to computer programming" }),
    ),
    subroutine: Type.Optional(Type.Boolean({ description: "Whether it's a subroutine" })),
    database: Type.Optional(Type.Boolean({ description: "Whether it's a database" })),
    energyTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a energy technology" }),
    ),
    fictionalTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a fictional technology" }),
    ),
    holographicTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a holographic technology" }),
    ),
    identificationTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a identification technology" }),
    ),
    lifeSupportTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a life support technology" }),
    ),
    sensorTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a sensor technology" }),
    ),
    shieldTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a shield technology" }),
    ),
    tool: Type.Optional(Type.Boolean({ description: "Whether it's a tool" })),
    culinaryTool: Type.Optional(Type.Boolean({ description: "Whether it's a culinary tool" })),
    engineeringTool: Type.Optional(
      Type.Boolean({ description: "Whether it's a engineering tool" }),
    ),
    householdTool: Type.Optional(Type.Boolean({ description: "Whether it's a household tool" })),
    medicalEquipment: Type.Optional(
      Type.Boolean({ description: "Whether it's a medical equipment" }),
    ),
    transporterTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a transporter technology" }),
    ),
  },
  { description: 'Base technology, returned in search results' },
)

export type TechnologyBase = Static<typeof TechnologyBaseSchema>

export const TechnologyFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Technology unique ID' }),
    name: Type.String({ description: 'Technology name' }),
    borgTechnology: Type.Optional(Type.Boolean({ description: "Whether it's a Borg technology" })),
    borgComponent: Type.Optional(Type.Boolean({ description: "Whether it's a Borg component" })),
    communicationsTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a communications technology" }),
    ),
    computerTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a computer technology" }),
    ),
    computerProgramming: Type.Optional(
      Type.Boolean({ description: "Whether it's a technology related to computer programming" }),
    ),
    subroutine: Type.Optional(Type.Boolean({ description: "Whether it's a subroutine" })),
    database: Type.Optional(Type.Boolean({ description: "Whether it's a database" })),
    energyTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a energy technology" }),
    ),
    fictionalTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a fictional technology" }),
    ),
    holographicTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a holographic technology" }),
    ),
    identificationTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a identification technology" }),
    ),
    lifeSupportTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a life support technology" }),
    ),
    sensorTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a sensor technology" }),
    ),
    shieldTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a shield technology" }),
    ),
    tool: Type.Optional(Type.Boolean({ description: "Whether it's a tool" })),
    culinaryTool: Type.Optional(Type.Boolean({ description: "Whether it's a culinary tool" })),
    engineeringTool: Type.Optional(
      Type.Boolean({ description: "Whether it's a engineering tool" }),
    ),
    householdTool: Type.Optional(Type.Boolean({ description: "Whether it's a household tool" })),
    medicalEquipment: Type.Optional(
      Type.Boolean({ description: "Whether it's a medical equipment" }),
    ),
    transporterTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a transporter technology" }),
    ),
  },
  { description: 'Full technology, returned when queried using UID' },
)

export type TechnologyFull = Static<typeof TechnologyFullSchema>

export const TechnologyBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    technology: Type.Optional(
      Type.Array(TechnologyBaseSchema, {
        description: 'List of technology matching given criteria',
      }),
    ),
  },
  { description: 'Response object for technology search' },
)

export type TechnologyBaseResponse = Static<typeof TechnologyBaseResponseSchema>

export const TechnologyFullResponseSchema = Type.Object(
  { technology: Type.Optional(TechnologyFullSchema) },
  { description: 'Response object for single technology query' },
)

export type TechnologyFullResponse = Static<typeof TechnologyFullResponseSchema>

export const TitleHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Title unique ID' }),
    name: Type.String({ description: 'Title name' }),
  },
  { description: 'Header title, embedded in other objects' },
)

export type TitleHeader = Static<typeof TitleHeaderSchema>

export const TitleFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Title unique ID' }),
    name: Type.String({ description: 'Title name' }),
    militaryRank: Type.Optional(Type.Boolean({ description: "Whether it's a military rank" })),
    fleetRank: Type.Optional(Type.Boolean({ description: "Whether it's a fleet rank" })),
    religiousTitle: Type.Optional(Type.Boolean({ description: "Whether it's a religious title" })),
    position: Type.Optional(Type.Boolean({ description: "Whether it's a position" })),
    mirror: Type.Optional(
      Type.Boolean({ description: 'Whether this title is from mirror universe' }),
    ),
    characters: Type.Optional(
      Type.Array(CharacterBaseSchema, { description: 'Characters that holds this title' }),
    ),
  },
  { description: 'Full title, returned when queried using UID' },
)

export type TitleFull = Static<typeof TitleFullSchema>

export const TitleBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    titles: Type.Optional(
      Type.Array(TitleBaseSchema, { description: 'List of titles matching given criteria' }),
    ),
  },
  { description: 'Response object for titles search' },
)

export type TitleBaseResponse = Static<typeof TitleBaseResponseSchema>

export const TitleFullResponseSchema = Type.Object(
  { title: Type.Optional(TitleFullSchema) },
  { description: 'Response object for single title query' },
)

export type TitleFullResponse = Static<typeof TitleFullResponseSchema>

export const TradingCardHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Trading card unique ID' }),
    name: Type.String({ description: 'Trading card name' }),
  },
  { description: 'Header trading card, embedded in other objects' },
)

export type TradingCardHeader = Static<typeof TradingCardHeaderSchema>

export const TradingCardSetHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Trading card set unique ID' }),
    name: Type.String({ description: 'Trading card set name' }),
  },
  { description: 'Header trading card set, embedded in other objects' },
)

export type TradingCardSetHeader = Static<typeof TradingCardSetHeaderSchema>

export const TradingCardDeckHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Trading card deck unique ID' }),
    name: Type.String({ description: 'Trading card deck name' }),
  },
  { description: 'Header trading card deck, embedded in other objects' },
)

export type TradingCardDeckHeader = Static<typeof TradingCardDeckHeaderSchema>

export const TradingCardBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Trading card unique ID' }),
    name: Type.String({ description: 'Trading card name' }),
    number: Type.Optional(Type.String({ description: 'Trading card number' })),
    releaseYear: Type.Optional(
      Type.Integer({ description: 'Release year, if set was releases over multiple years' }),
    ),
    productionRun: Type.Optional(
      Type.Integer({
        description: 'Production run, if different from trading card set production run',
      }),
    ),
    tradingCardSet: Type.Optional(TradingCardSetHeaderSchema),
    tradingCardDeck: Type.Optional(TradingCardDeckHeaderSchema),
  },
  { description: 'Base trading card, returned in search results' },
)

export type TradingCardBase = Static<typeof TradingCardBaseSchema>

export const TradingCardSetBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Trading card set unique ID' }),
    name: Type.String({ description: 'Trading card set name' }),
    releaseYear: Type.Optional(Type.Integer({ description: 'Release year' })),
    releaseMonth: Type.Optional(Type.Integer({ description: 'Release month' })),
    releaseDay: Type.Optional(Type.Integer({ description: 'Release day' })),
    cardsPerPack: Type.Optional(Type.Integer({ description: 'Cards per deck' })),
    packsPerBox: Type.Optional(Type.Integer({ description: 'Packs per box' })),
    boxesPerCase: Type.Optional(Type.Integer({ description: 'Boxes per case' })),
    productionRun: Type.Optional(Type.Integer({ description: 'Production run' })),
    productionRunUnit: Type.Optional(ProductionRunUnitSchema),
    cardWidth: Type.Optional(Type.Number({ description: 'Card width, in inches' })),
    cardHeight: Type.Optional(Type.Number({ description: 'Card height, in inches' })),
  },
  { description: 'Base trading card set, returned in search results' },
)

export type TradingCardSetBase = Static<typeof TradingCardSetBaseSchema>

export const TradingCardDeckBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Trading card deck unique ID' }),
    name: Type.String({ description: 'Trading card deck name' }),
    frequency: Type.Optional(
      Type.String({ description: "Frequency with which this deck occur in it's set" }),
    ),
    tradingCardSet: Type.Optional(TradingCardSetHeaderSchema),
  },
  { description: 'Base trading card deck, returned in search results' },
)

export type TradingCardDeckBase = Static<typeof TradingCardDeckBaseSchema>

export const TradingCardFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Trading card unique ID' }),
    name: Type.String({ description: 'Trading card name' }),
    tradingCardSet: Type.Optional(TradingCardSetBaseSchema),
    tradingCardDeck: Type.Optional(TradingCardDeckBaseSchema),
    number: Type.Optional(Type.String({ description: 'Trading card number' })),
    releaseYear: Type.Optional(
      Type.Integer({ description: 'Release year, if set was releases over multiple years' }),
    ),
    productionRun: Type.Optional(
      Type.Integer({
        description: 'Production run, if different from trading card set production run',
      }),
    ),
  },
  { description: 'Full trading card, returned when queried using UID' },
)

export type TradingCardFull = Static<typeof TradingCardFullSchema>

export const TradingCardBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    tradingCards: Type.Optional(
      Type.Array(TradingCardBaseSchema, {
        description: 'List of trading cards matching given criteria',
      }),
    ),
  },
  { description: 'Response object for trading cards search' },
)

export type TradingCardBaseResponse = Static<typeof TradingCardBaseResponseSchema>

export const TradingCardFullResponseSchema = Type.Object(
  { tradingCard: Type.Optional(TradingCardFullSchema) },
  { description: 'Response object for single trading card query' },
)

export type TradingCardFullResponse = Static<typeof TradingCardFullResponseSchema>

export const TradingCardDeckFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Trading card deck unique ID' }),
    name: Type.String({ description: 'Trading card deck name' }),
    frequency: Type.Optional(
      Type.String({ description: "Frequency with which this deck occur in it's set" }),
    ),
    tradingCardSet: Type.Optional(TradingCardSetHeaderSchema),
    tradingCards: Type.Optional(
      Type.Array(TradingCardBaseSchema, { description: 'Trading cards in this deck' }),
    ),
  },
  { description: 'Full trading card deck, returned when queried using UID' },
)

export type TradingCardDeckFull = Static<typeof TradingCardDeckFullSchema>

export const TradingCardDeckBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    tradingCardDecks: Type.Optional(
      Type.Array(TradingCardDeckBaseSchema, {
        description: 'List of trading card decks matching given criteria',
      }),
    ),
  },
  { description: 'Response object for trading card decks search' },
)

export type TradingCardDeckBaseResponse = Static<typeof TradingCardDeckBaseResponseSchema>

export const TradingCardDeckFullResponseSchema = Type.Object(
  { tradingCardDeck: Type.Optional(TradingCardDeckFullSchema) },
  { description: 'Response object for single trading card deck query' },
)

export type TradingCardDeckFullResponse = Static<typeof TradingCardDeckFullResponseSchema>

export const TradingCardSetFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Trading card set unique ID' }),
    name: Type.String({ description: 'Trading card set name' }),
    releaseYear: Type.Optional(Type.Integer({ description: 'Release year' })),
    releaseMonth: Type.Optional(Type.Integer({ description: 'Release month' })),
    releaseDay: Type.Optional(Type.Integer({ description: 'Release day' })),
    cardsPerPack: Type.Optional(Type.Integer({ description: 'Cards per deck' })),
    packsPerBox: Type.Optional(Type.Integer({ description: 'Packs per box' })),
    boxesPerCase: Type.Optional(Type.Integer({ description: 'Boxes per case' })),
    productionRun: Type.Optional(Type.Integer({ description: 'Production run' })),
    productionRunUnit: Type.Optional(ProductionRunUnitSchema),
    cardWidth: Type.Optional(Type.Number({ description: 'Card width, in inches' })),
    cardHeight: Type.Optional(Type.Number({ description: 'Card height, in inches' })),
    manufacturers: Type.Optional(Type.Array(CompanyBaseSchema, { description: 'Manufacturers' })),
    tradingCardDecks: Type.Optional(
      Type.Array(TradingCardDeckBaseSchema, { description: 'Trading card decks in this set' }),
    ),
    tradingCards: Type.Optional(
      Type.Array(TradingCardBaseSchema, { description: 'Trading cards in this set' }),
    ),
    countriesOfOrigin: Type.Optional(
      Type.Array(CountrySchema, { description: 'Countries of origin' }),
    ),
  },
  { description: 'Full trading card set, returned when queried using UID' },
)

export type TradingCardSetFull = Static<typeof TradingCardSetFullSchema>

export const TradingCardSetBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    tradingCardSets: Type.Optional(
      Type.Array(TradingCardSetBaseSchema, {
        description: 'List of trading card sets matching given criteria',
      }),
    ),
  },
  { description: 'Response object for trading card sets search' },
)

export type TradingCardSetBaseResponse = Static<typeof TradingCardSetBaseResponseSchema>

export const TradingCardSetFullResponseSchema = Type.Object(
  { tradingCardSet: Type.Optional(TradingCardSetFullSchema) },
  { description: 'Response object for single trading card set query' },
)

export type TradingCardSetFullResponse = Static<typeof TradingCardSetFullResponseSchema>

export const VideoGameHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Video game unique ID' }),
    title: Type.String({ description: 'Video game title' }),
  },
  { description: 'Header video game, embedded in other objects' },
)

export type VideoGameHeader = Static<typeof VideoGameHeaderSchema>

export const VideoGameBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Video game unique ID' }),
    title: Type.String({ description: 'Video game title' }),
    releaseDate: Type.Optional(Type.String({ format: 'date', description: 'Release date' })),
    stardateFrom: Type.Optional(
      Type.Number({ description: 'Starting stardate of video game story' }),
    ),
    stardateTo: Type.Optional(Type.Number({ description: 'Ending stardate of video game story' })),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of video game story' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of video game story' })),
    systemRequirements: Type.Optional(Type.String({ description: 'System requirements' })),
  },
  { description: 'Base video game, returned in search results' },
)

export type VideoGameBase = Static<typeof VideoGameBaseSchema>

export const VideoGameFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Video game unique ID' }),
    title: Type.String({ description: 'Video game title' }),
    releaseDate: Type.Optional(Type.String({ format: 'date', description: 'Release date' })),
    stardateFrom: Type.Optional(
      Type.Number({ description: 'Starting stardate of video game story' }),
    ),
    stardateTo: Type.Optional(Type.Number({ description: 'Ending stardate of video game story' })),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of video game story' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of video game story' })),
    systemRequirements: Type.Optional(Type.String({ description: 'System requirements' })),
    publishers: Type.Optional(Type.Array(CompanyBaseSchema, { description: 'Publishers' })),
    developers: Type.Optional(Type.Array(CompanyBaseSchema, { description: 'Developers' })),
    platforms: Type.Optional(Type.Array(PlatformSchema, { description: 'Platforms' })),
    genres: Type.Optional(Type.Array(GenreSchema, { description: 'Genres' })),
    ratings: Type.Optional(Type.Array(ContentRatingSchema, { description: 'Ratings' })),
    references: Type.Optional(Type.Array(ReferenceSchema, { description: 'References' })),
  },
  { description: 'Full video game, returned when queried using UID' },
)

export type VideoGameFull = Static<typeof VideoGameFullSchema>

export const VideoGameBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    videoGames: Type.Optional(
      Type.Array(VideoGameBaseSchema, {
        description: 'List of video games matching given criteria',
      }),
    ),
  },
  { description: 'Response object for video games search' },
)

export type VideoGameBaseResponse = Static<typeof VideoGameBaseResponseSchema>

export const VideoGameFullResponseSchema = Type.Object(
  { videoGame: Type.Optional(VideoGameFullSchema) },
  { description: 'Response object for single video game query' },
)

export type VideoGameFullResponse = Static<typeof VideoGameFullResponseSchema>

export const VideoReleaseHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Video release unique ID' }),
    title: Type.String({ description: 'Video release title' }),
  },
  { description: 'Header video release, embedded in other objects' },
)

export type VideoReleaseHeader = Static<typeof VideoReleaseHeaderSchema>

export const VideoReleaseFormatSchema = Type.Union(
  [
    Type.Literal('SUPER_8'),
    Type.Literal('BETAMAX'),
    Type.Literal('VHS'),
    Type.Literal('CED'),
    Type.Literal('LD'),
    Type.Literal('VHD'),
    Type.Literal('VCD'),
    Type.Literal('VIDEO_8'),
    Type.Literal('DVD'),
    Type.Literal('UMD'),
    Type.Literal('HD_DVD'),
    Type.Literal('BLU_RAY'),
    Type.Literal('BLU_RAY_4K_UHD'),
    Type.Literal('DIGITAL_FORMAT'),
  ],
  { description: 'Video release format' },
)

export type VideoReleaseFormat = Static<typeof VideoReleaseFormatSchema>

export const VideoReleaseBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Video release unique ID' }),
    title: Type.String({ description: 'Video release title' }),
    series: Type.Optional(SeriesHeaderSchema),
    season: Type.Optional(SeasonHeaderSchema),
    format: Type.Optional(VideoReleaseFormatSchema),
    numberOfEpisodes: Type.Optional(Type.Integer({ description: 'Number of episodes' })),
    numberOfFeatureLengthEpisodes: Type.Optional(
      Type.Integer({ description: 'Number of feature-length episodes' }),
    ),
    numberOfDataCarriers: Type.Optional(
      Type.Integer({ description: 'Number of data carriers (like DVD, VCD, VHS etc.)' }),
    ),
    runTime: Type.Optional(Type.Integer({ description: 'Run time, in minutes' })),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of video release story' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of video release story' })),
    regionFreeReleaseDate: Type.Optional(
      Type.String({ format: 'date', description: 'Region free release date' }),
    ),
    region1AReleaseDate: Type.Optional(
      Type.String({ format: 'date', description: 'Region 1/A release date' }),
    ),
    region1SlimlineReleaseDate: Type.Optional(
      Type.String({ format: 'date', description: 'Region 1 slimline release date' }),
    ),
    region2BReleaseDate: Type.Optional(
      Type.String({ format: 'date', description: 'Region 2/B release date' }),
    ),
    region2SlimlineReleaseDate: Type.Optional(
      Type.String({ format: 'date', description: 'Region 2 slimline release date' }),
    ),
    region4AReleaseDate: Type.Optional(
      Type.String({ format: 'date', description: 'Region 4 release date' }),
    ),
    region4SlimlineReleaseDate: Type.Optional(
      Type.String({ format: 'date', description: 'Region 4 slimline release date' }),
    ),
    amazonDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on Amazon.com' }),
    ),
    dailymotionDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on Dailymotion' }),
    ),
    googlePlayDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on Google Play' }),
    ),
    iTunesDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on iTunes' }),
    ),
    ultraVioletDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on UltraViolet' }),
    ),
    vimeoDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on Vimeo' }),
    ),
    vuduDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on VUDU' }),
    ),
    xboxSmartGlassDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on Xbox SmartGlass' }),
    ),
    youTubeDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on YouTube' }),
    ),
    netflixDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on Netflix' }),
    ),
  },
  { description: 'Base video release, returned in search results' },
)

export type VideoReleaseBase = Static<typeof VideoReleaseBaseSchema>

export const VideoReleaseFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Video release unique ID' }),
    title: Type.String({ description: 'Video release title' }),
    series: Type.Optional(SeriesBaseSchema),
    season: Type.Optional(SeasonBaseSchema),
    format: Type.Optional(VideoReleaseFormatSchema),
    numberOfEpisodes: Type.Optional(Type.Integer({ description: 'Number of episodes' })),
    numberOfFeatureLengthEpisodes: Type.Optional(
      Type.Integer({ description: 'Number of feature-length episodes' }),
    ),
    numberOfDataCarriers: Type.Optional(
      Type.Integer({ description: 'Number of data carriers (like DVD, VCD, VHS etc.)' }),
    ),
    runTime: Type.Optional(Type.Integer({ description: 'Run time, in minutes' })),
    yearFrom: Type.Optional(Type.Integer({ description: 'Starting year of video release story' })),
    yearTo: Type.Optional(Type.Integer({ description: 'Ending year of video release story' })),
    regionFreeReleaseDate: Type.Optional(
      Type.String({ format: 'date', description: 'Region free release date' }),
    ),
    region1AReleaseDate: Type.Optional(
      Type.String({ format: 'date', description: 'Region 1/A release date' }),
    ),
    region1SlimlineReleaseDate: Type.Optional(
      Type.String({ format: 'date', description: 'Region 1 slimline release date' }),
    ),
    region2BReleaseDate: Type.Optional(
      Type.String({ format: 'date', description: 'Region 2/B release date' }),
    ),
    region2SlimlineReleaseDate: Type.Optional(
      Type.String({ format: 'date', description: 'Region 2 slimline release date' }),
    ),
    region4AReleaseDate: Type.Optional(
      Type.String({ format: 'date', description: 'Region 4 release date' }),
    ),
    region4SlimlineReleaseDate: Type.Optional(
      Type.String({ format: 'date', description: 'Region 4 slimline release date' }),
    ),
    amazonDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on Amazon.com' }),
    ),
    dailymotionDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on Dailymotion' }),
    ),
    googlePlayDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on Google Play' }),
    ),
    iTunesDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on iTunes' }),
    ),
    ultraVioletDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on UltraViolet' }),
    ),
    vimeoDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on Vimeo' }),
    ),
    vuduDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on VUDU' }),
    ),
    xboxSmartGlassDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on Xbox SmartGlass' }),
    ),
    youTubeDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on YouTube' }),
    ),
    netflixDigitalRelease: Type.Optional(
      Type.Boolean({ description: 'Whether this video has been release on Netflix' }),
    ),
    references: Type.Optional(Type.Array(ReferenceSchema, { description: 'References' })),
    ratings: Type.Optional(Type.Array(ContentRatingSchema, { description: 'Ratings' })),
    languages: Type.Optional(
      Type.Array(ContentLanguageSchema, { description: 'Languages of audio track' }),
    ),
    languagesSubtitles: Type.Optional(
      Type.Array(ContentLanguageSchema, { description: 'Languages of subtitles' }),
    ),
    languagesDubbed: Type.Optional(
      Type.Array(ContentLanguageSchema, {
        description: 'Languages that are available with dubbing',
      }),
    ),
  },
  { description: 'Full video release, returned when queried using UID' },
)

export type VideoReleaseFull = Static<typeof VideoReleaseFullSchema>

export const VideoReleaseBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    videoReleases: Type.Optional(
      Type.Array(VideoReleaseBaseSchema, {
        description: 'List of video releases matching given criteria',
      }),
    ),
  },
  { description: 'Response object for video releases search' },
)

export type VideoReleaseBaseResponse = Static<typeof VideoReleaseBaseResponseSchema>

export const VideoReleaseFullResponseSchema = Type.Object(
  { videoRelease: Type.Optional(VideoReleaseFullSchema) },
  { description: 'Response object for single video release query' },
)

export type VideoReleaseFullResponse = Static<typeof VideoReleaseFullResponseSchema>

export const WeaponHeaderSchema = Type.Object(
  {
    uid: Type.String({ description: 'Weapon unique ID' }),
    name: Type.String({ description: 'Weapon name' }),
  },
  { description: 'Header weapon, embedded in other objects' },
)

export type WeaponHeader = Static<typeof WeaponHeaderSchema>

export const WeaponBaseSchema = Type.Object(
  {
    uid: Type.String({ description: 'Weapon unique ID' }),
    name: Type.String({ description: 'Weapon name' }),
    handHeldWeapon: Type.Optional(Type.Boolean({ description: "Whether it's hand-help weapon" })),
    laserTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a laser technology" }),
    ),
    plasmaTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a plasma technology" }),
    ),
    photonicTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a photonic technology" }),
    ),
    phaserTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a phaser technology" }),
    ),
    mirror: Type.Optional(
      Type.Boolean({ description: 'Whether this weapon is from mirror universe' }),
    ),
    alternateReality: Type.Optional(
      Type.Boolean({ description: 'Whether this weapon is from alternate reality' }),
    ),
  },
  { description: 'Base weapon, returned in search results' },
)

export type WeaponBase = Static<typeof WeaponBaseSchema>

export const WeaponFullSchema = Type.Object(
  {
    uid: Type.String({ description: 'Weapon unique ID' }),
    name: Type.String({ description: 'Weapon name' }),
    handHeldWeapon: Type.Optional(Type.Boolean({ description: "Whether it's a hand-help weapon" })),
    laserTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a laser technology" }),
    ),
    plasmaTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a plasma technology" }),
    ),
    photonicTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a photonic technology" }),
    ),
    phaserTechnology: Type.Optional(
      Type.Boolean({ description: "Whether it's a phaser technology" }),
    ),
    mirror: Type.Optional(
      Type.Boolean({ description: 'Whether this weapon is from mirror universe' }),
    ),
    alternateReality: Type.Optional(
      Type.Boolean({ description: 'Whether this weapon is from alternate reality' }),
    ),
  },
  { description: 'Full weapon, returned when queried using UID' },
)

export type WeaponFull = Static<typeof WeaponFullSchema>

export const WeaponBaseResponseSchema = Type.Object(
  {
    page: Type.Optional(ResponsePageSchema),
    sort: Type.Optional(ResponseSortSchema),
    weapons: Type.Optional(
      Type.Array(WeaponBaseSchema, { description: 'List of weapons matching given criteria' }),
    ),
  },
  { description: 'Response object for weapons search' },
)

export type WeaponBaseResponse = Static<typeof WeaponBaseResponseSchema>

export const WeaponFullResponseSchema = Type.Object(
  { weapon: Type.Optional(WeaponFullSchema) },
  { description: 'Response object for single weapon query' },
)

export type WeaponFullResponse = Static<typeof WeaponFullResponseSchema>
