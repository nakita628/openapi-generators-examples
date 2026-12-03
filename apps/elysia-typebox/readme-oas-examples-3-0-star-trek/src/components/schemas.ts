import { t } from 'elysia'

export const AnimalHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Animal unique ID' }),
    name: t.String({ description: 'Animal name' }),
  },
  { description: 'Header animal, embedded in other objects' },
)

export const AnimalBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Animal unique ID' }),
    name: t.String({ description: 'Animal name' }),
    earthAnimal: t.Optional(t.Boolean({ description: "Whether it's an earth animal" })),
    earthInsect: t.Optional(t.Boolean({ description: "Whether it's an earth insect" })),
    avian: t.Optional(t.Boolean({ description: "Whether it's an avian" })),
    canine: t.Optional(t.Boolean({ description: "Whether it's a canine" })),
    feline: t.Optional(t.Boolean({ description: "Whether it's a feline" })),
  },
  { description: 'Base animal, returned in search results' },
)

export const AnimalFullSchema = t.Object(
  {
    uid: t.String({ description: 'Animal unique ID' }),
    name: t.String({ description: 'Animal name' }),
    earthAnimal: t.Optional(t.Boolean({ description: "Whether it's an earth animal" })),
    earthInsect: t.Optional(t.Boolean({ description: "Whether it's an earth insect" })),
    avian: t.Optional(t.Boolean({ description: "Whether it's an avian" })),
    canine: t.Optional(t.Boolean({ description: "Whether it's a canine" })),
    feline: t.Optional(t.Boolean({ description: "Whether it's a feline" })),
  },
  { description: 'Full animal, returned when queried using UID' },
)

export const ResponsePageSchema = t.Object(
  {
    pageNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Zero-based page number',
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Page size',
      }),
    ),
    numberOfElements: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of elements in page',
      }),
    ),
    totalElements: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total elements found',
      }),
    ),
    totalPages: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total pages found',
      }),
    ),
    firstPage: t.Optional(t.Boolean({ description: 'Whether it is the first page' })),
    lastPage: t.Optional(t.Boolean({ description: 'Whether it is the last page' })),
  },
  { description: 'Object describing response page' },
)

export const ResponseSortDirectionSchema = t.UnionEnum(['ASC', 'DESC'], {
  description: 'Sort direction',
  default: undefined,
})

export const ResponseSortClauseSchema = t.Object(
  {
    name: t.String({ description: 'Field name results are sorted by' }),
    direction: ResponseSortDirectionSchema,
    clauseOrder: t.Integer({
      maximum: 9007199254740991,
      description: 'Order in which this clause was applied',
    }),
  },
  { description: 'Single response sort clause' },
)

export const ResponseSortSchema = t.Object(
  {
    clauses: t.Optional(
      t.Array(ResponseSortClauseSchema, { description: 'List of response sort rules' }),
    ),
  },
  { description: 'Response sort' },
)

export const AnimalBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    animals: t.Optional(
      t.Array(AnimalBaseSchema, { description: 'List of animals matching given criteria' }),
    ),
  },
  { description: 'Response object for animals search' },
)

export const AnimalFullResponseSchema = t.Object(
  { animal: t.Optional(AnimalFullSchema) },
  { description: 'Response object for single animal query' },
)

export const AstronomicalObjectHeaderSchema = t.Object(
  {
    uid: t.String({ description: "Astronomical object's unique ID" }),
    name: t.String({ description: 'Astronomical object name' }),
  },
  { description: 'Header astronomical object, embedded in other objects' },
)

export const AstronomicalObjectTypeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Astronomical object type', default: undefined },
)

export const AstronomicalObjectBaseSchema = t.Object(
  {
    uid: t.String({ description: "Astronomical object's unique ID" }),
    name: t.String({ description: 'Astronomical object name' }),
    astronomicalObjectType: AstronomicalObjectTypeSchema,
    location: t.Optional(AstronomicalObjectHeaderSchema),
  },
  { description: 'Base astronomical object, returned in search results' },
)

export const AstronomicalObjectFullSchema = t.Object(
  {
    uid: t.String({ description: "Astronomical object's unique ID" }),
    name: t.String({ description: 'Astronomical object name' }),
    astronomicalObjectType: AstronomicalObjectTypeSchema,
    location: t.Optional(AstronomicalObjectBaseSchema),
    astronomicalObjects: t.Optional(
      t.Array(AstronomicalObjectBaseSchema, {
        description:
          'Astronomical objects located in this astronomical object, like planets in a star system',
      }),
    ),
  },
  { description: 'Full astronomical object, returned when queried using UID' },
)

export const AstronomicalObjectBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    astronomicalObjects: t.Optional(
      t.Array(AstronomicalObjectBaseSchema, {
        description: 'List of astronomical objects matching given criteria',
      }),
    ),
  },
  { description: 'Response object for astronomical objects search' },
)

export const AstronomicalObjectFullResponseSchema = t.Object(
  { astronomicalObject: t.Optional(AstronomicalObjectFullSchema) },
  { description: 'Response object for single astronomical object query' },
)

export const BloodTypeSchema = t.UnionEnum(['B_NEGATIVE', 'O_NEGATIVE', 'T_NEGATIVE'], {
  description: 'Blood type',
  default: undefined,
})

export const BookHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Book unique ID' }),
    title: t.String({ description: 'Book title' }),
  },
  { description: 'Header book, embedded in other objects' },
)

export const BookBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Book unique ID' }),
    title: t.String({ description: 'Book title' }),
    publishedYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year the book was published' }),
    ),
    publishedMonth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Month the book was published' }),
    ),
    publishedDay: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Day the book was published' }),
    ),
    numberOfPages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of pages' }),
    ),
    stardateFrom: t.Optional(
      t.Number({ format: 'float', description: 'Starting stardate of book story' }),
    ),
    stardateTo: t.Optional(
      t.Number({ format: 'float', description: 'Ending stardate of book story' }),
    ),
    yearFrom: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Starting year of book story' }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of book story' }),
    ),
    novel: t.Boolean({ description: "Whether it's a novel" }),
    referenceBook: t.Boolean({ description: "Whether it's a reference book" }),
    biographyBook: t.Boolean({ description: "Whether it's a biography book" }),
    rolePlayingBook: t.Boolean({ description: "Whether it's a role playing book" }),
    eBook: t.Boolean({ description: "Whether it's an eBook" }),
    anthology: t.Boolean({ description: "Whether it's an anthology" }),
    novelization: t.Boolean({ description: "Whether it's a novelization" }),
    audiobook: t.Boolean({
      description:
        "Whether it's an audiobook, or has been release as an audiobook in addition to other form",
    }),
    audiobookAbridged: t.Boolean({
      description: "If it's an audiobook, whether it's been abridged",
    }),
    audiobookPublishedYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year the audiobook was published' }),
    ),
    audiobookPublishedMonth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Month the audiobook was published' }),
    ),
    audiobookPublishedDay: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Day the audiobook was published' }),
    ),
    audiobookRunTime: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Audiobook run time, in minutes' }),
    ),
    productionNumber: t.Optional(t.String({ description: "Book's production number" })),
  },
  { description: 'Base book, returned in search results' },
)

export const BookSeriesBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Book series unique ID' }),
    title: t.String({ description: 'Book series title' }),
    publishedYearFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year from which the book series was published',
      }),
    ),
    publishedMonthFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month from which the book series was published',
      }),
    ),
    publishedYearTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year to which the book series was published',
      }),
    ),
    publishedMonthTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month to which the book series was published',
      }),
    ),
    numberOfBooks: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of pages' }),
    ),
    yearFrom: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Starting year of book series stories' }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of book series stories' }),
    ),
    miniseries: t.Optional(t.Boolean({ description: "Whether it's a miniseries" })),
    eBookSeries: t.Optional(t.Boolean({ description: "Whether it's a e-book series" })),
  },
  { description: 'Base book series, returned in search results' },
)

export const GenderSchema = t.UnionEnum(['F', 'M'], { description: 'Gender', default: undefined })

export const StaffBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Staff unique ID' }),
    name: t.String({ description: 'Staff name' }),
    birthName: t.Optional(t.String({ description: 'Staff birth name' })),
    gender: t.Optional(GenderSchema),
    dateOfBirth: t.Optional(t.Date({ description: 'Date the staff was born' })),
    placeOfBirth: t.Optional(t.String({ description: 'Place the staff was born' })),
    dateOfDeath: t.Optional(t.Date({ description: 'Date the staff died' })),
    placeOfDeath: t.Optional(t.String({ description: 'Place the staff died' })),
    artDepartment: t.Optional(
      t.Boolean({ description: 'Whether this person if from art department' }),
    ),
    artDirector: t.Optional(t.Boolean({ description: 'Whether this person is an art director' })),
    productionDesigner: t.Optional(
      t.Boolean({ description: 'Whether this person is a production designer' }),
    ),
    cameraAndElectricalDepartment: t.Optional(
      t.Boolean({ description: 'Whether this person is from camera and electrical department' }),
    ),
    cinematographer: t.Optional(
      t.Boolean({ description: 'Whether this person is a cinematographer' }),
    ),
    castingDepartment: t.Optional(
      t.Boolean({ description: 'Whether this person is from casting department' }),
    ),
    costumeDepartment: t.Optional(
      t.Boolean({ description: 'Whether this person is from costume department' }),
    ),
    costumeDesigner: t.Optional(
      t.Boolean({ description: 'Whether this person is a custume designer' }),
    ),
    director: t.Optional(t.Boolean({ description: 'Whether this person is a director' })),
    assistantOrSecondUnitDirector: t.Optional(
      t.Boolean({
        description: 'Whether this person is an assistant or secound unit director director',
      }),
    ),
    exhibitAndAttractionStaff: t.Optional(
      t.Boolean({ description: 'Whether this person is an exhibit and tttraction staff' }),
    ),
    filmEditor: t.Optional(t.Boolean({ description: 'Whether this person is a film editor' })),
    linguist: t.Optional(t.Boolean({ description: 'Whether this person is a linguist' })),
    locationStaff: t.Optional(
      t.Boolean({ description: 'Whether this person is a location staff' }),
    ),
    makeupStaff: t.Optional(t.Boolean({ description: 'Whether this person is a make-up staff' })),
    musicDepartment: t.Optional(
      t.Boolean({ description: 'Whether this person is from music department' }),
    ),
    composer: t.Optional(t.Boolean({ description: 'Whether this person is a composer' })),
    personalAssistant: t.Optional(
      t.Boolean({ description: 'Whether this person is a personal assistant' }),
    ),
    producer: t.Optional(t.Boolean({ description: 'Whether this person is a producer' })),
    productionAssociate: t.Optional(
      t.Boolean({ description: 'Whether this person is a production associate' }),
    ),
    productionStaff: t.Optional(
      t.Boolean({ description: 'Whether this person is a production staff' }),
    ),
    publicationStaff: t.Optional(
      t.Boolean({ description: 'Whether this person is a publication staff' }),
    ),
    scienceConsultant: t.Optional(
      t.Boolean({ description: 'Whether this person is a science consultant' }),
    ),
    soundDepartment: t.Optional(
      t.Boolean({ description: 'Whether this person is from sound department' }),
    ),
    specialAndVisualEffectsStaff: t.Optional(
      t.Boolean({ description: 'Whether this person is a special and visual effects staff' }),
    ),
    author: t.Optional(t.Boolean({ description: 'Whether this person is an author' })),
    audioAuthor: t.Optional(t.Boolean({ description: 'Whether this person is an audio author' })),
    calendarArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a calendar artist' }),
    ),
    comicArtist: t.Optional(t.Boolean({ description: 'Whether this person is a comic artist' })),
    comicAuthor: t.Optional(t.Boolean({ description: 'Whether this person is a comic author' })),
    comicColorArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a comic color artist' }),
    ),
    comicInteriorArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a comic interior artist' }),
    ),
    comicInkArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a comic ink artist' }),
    ),
    comicPencilArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a comic pencil artist' }),
    ),
    comicLetterArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a comic letter artist' }),
    ),
    comicStripArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a comic strip artist' }),
    ),
    gameArtist: t.Optional(t.Boolean({ description: 'Whether this person is a game artist' })),
    gameAuthor: t.Optional(t.Boolean({ description: 'Whether this person is a game author' })),
    novelArtist: t.Optional(t.Boolean({ description: 'Whether this person is a novel artist' })),
    novelAuthor: t.Optional(t.Boolean({ description: 'Whether this person is a novel author' })),
    referenceArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a reference artist' }),
    ),
    referenceAuthor: t.Optional(
      t.Boolean({ description: 'Whether this person is a reference author' }),
    ),
    publicationArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a publication artist' }),
    ),
    publicationDesigner: t.Optional(
      t.Boolean({ description: 'Whether this person is a publication designer' }),
    ),
    publicationEditor: t.Optional(
      t.Boolean({ description: 'Whether this person is a publication editor' }),
    ),
    publicityArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a publication artist' }),
    ),
    cbsDigitalStaff: t.Optional(
      t.Boolean({ description: 'Whether this person is a part of CBS digital staff' }),
    ),
    ilmProductionStaff: t.Optional(
      t.Boolean({ description: 'Whether this person is a part of ILM production staff' }),
    ),
    specialFeaturesStaff: t.Optional(
      t.Boolean({ description: 'Whether this person is a special features artist' }),
    ),
    storyEditor: t.Optional(t.Boolean({ description: 'Whether this person is a story editor' })),
    studioExecutive: t.Optional(
      t.Boolean({ description: 'Whether this person is a studio executive' }),
    ),
    stuntDepartment: t.Optional(
      t.Boolean({ description: 'Whether this person is from stunt department' }),
    ),
    transportationDepartment: t.Optional(
      t.Boolean({ description: 'Whether this person is from transportation department' }),
    ),
    videoGameProductionStaff: t.Optional(
      t.Boolean({ description: 'Whether this person is video game production staff' }),
    ),
    writer: t.Optional(t.Boolean({ description: 'Whether this person is a writer' })),
  },
  { description: 'Base staff, returned in search results' },
)

export const CompanyBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Company unique ID' }),
    name: t.String({ description: 'Company name' }),
    broadcaster: t.Optional(t.Boolean({ description: "Whether it's a broadcaster" })),
    collectibleCompany: t.Optional(
      t.Boolean({ description: "Whether it's a collectible company" }),
    ),
    conglomerate: t.Optional(t.Boolean({ description: "Whether it's a conglomerate" })),
    digitalVisualEffectsCompany: t.Optional(
      t.Boolean({ description: "Whether it's a digital visual effects company" }),
    ),
    distributor: t.Optional(t.Boolean({ description: "Whether it's a distributor" })),
    gameCompany: t.Optional(t.Boolean({ description: "Whether it's a game company" })),
    filmEquipmentCompany: t.Optional(
      t.Boolean({ description: "Whether it's a film equipment company" }),
    ),
    makeUpEffectsStudio: t.Optional(
      t.Boolean({ description: "Whether it's a make-up effects studio" }),
    ),
    mattePaintingCompany: t.Optional(
      t.Boolean({ description: "Whether it's a matte painting company" }),
    ),
    modelAndMiniatureEffectsCompany: t.Optional(
      t.Boolean({ description: "Whether it's a model and miniature effects company" }),
    ),
    postProductionCompany: t.Optional(
      t.Boolean({ description: "Whether it's a post-production company" }),
    ),
    productionCompany: t.Optional(t.Boolean({ description: "Whether it's a production company" })),
    propCompany: t.Optional(t.Boolean({ description: "Whether it's a prop company" })),
    recordLabel: t.Optional(t.Boolean({ description: "Whether it's a record label" })),
    specialEffectsCompany: t.Optional(
      t.Boolean({ description: "Whether it's a special effects company" }),
    ),
    tvAndFilmProductionCompany: t.Optional(
      t.Boolean({ description: "Whether it's a TV and film production company" }),
    ),
    videoGameCompany: t.Optional(t.Boolean({ description: "Whether it's a video game company" })),
  },
  { description: 'Base company, returned in search results' },
)

export const MaritalStatusSchema = t.UnionEnum(
  [
    'SINGLE',
    'ENGAGED',
    'MARRIED',
    'DIVORCED',
    'REMARRIED',
    'SEPARATED',
    'WIDOWED',
    'CAPTAINS_WOMAN',
  ],
  { description: 'Marital status', default: undefined },
)

export const CharacterBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Character unique ID' }),
    name: t.String({ description: 'Character name' }),
    gender: t.Optional(GenderSchema),
    yearOfBirth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year the character was born' }),
    ),
    monthOfBirth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Month the character was born' }),
    ),
    dayOfBirth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Day the character was born' }),
    ),
    placeOfBirth: t.Optional(t.String({ description: 'Place of birth' })),
    yearOfDeath: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year the character died' }),
    ),
    monthOfDeath: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Month the character died' }),
    ),
    dayOfDeath: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Day the character died' }),
    ),
    placeOfDeath: t.Optional(t.String({ description: 'Place of death' })),
    height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Height in centimeters' }),
    ),
    weight: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Weight in kilograms' }),
    ),
    deceased: t.Optional(t.Boolean({ description: 'Whether this character is deceased' })),
    bloodType: t.Optional(BloodTypeSchema),
    maritalStatus: t.Optional(MaritalStatusSchema),
    serialNumber: t.Optional(t.String({ description: 'Serial number' })),
    hologramActivationDate: t.Optional(t.String({ description: 'Hologram activation date' })),
    hologramStatus: t.Optional(t.String({ description: 'Hologram status' })),
    hologramDateStatus: t.Optional(t.String({ description: 'Hologram date status' })),
    hologram: t.Optional(t.Boolean({ description: 'Whether this character is a hologram' })),
    fictionalCharacter: t.Optional(
      t.Boolean({
        description:
          'Whether this character is a fictional character (from universe point of view)',
      }),
    ),
    mirror: t.Optional(
      t.Boolean({ description: 'Whether this character is from mirror universe' }),
    ),
    alternateReality: t.Optional(
      t.Boolean({ description: 'Whether this character is from alternate reality' }),
    ),
  },
  { description: 'Base character, returned in search results' },
)

export const ReferenceTypeSchema = t.UnionEnum(['ASIN', 'ISBN'], {
  description: 'Reference type',
  default: undefined,
})

export const ReferenceSchema = t.Object(
  {
    uid: t.Optional(t.String({ description: 'Reference unique ID' })),
    referenceType: t.Optional(ReferenceTypeSchema),
    referenceNumber: t.Optional(t.String({ description: 'Reference number' })),
  },
  { description: 'Reference of book, comics, video release, etc.' },
)

export const BookCollectionBaseSchema = t.Object(
  {
    uid: t.Optional(t.String({ description: 'Book collection unique ID' })),
    title: t.Optional(t.String({ description: 'Book collection title' })),
    publishedYear: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year the book collection was published',
      }),
    ),
    publishedMonth: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month the book collection was published',
      }),
    ),
    publishedDay: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Day the book collection was published',
      }),
    ),
    numberOfPages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of pages' }),
    ),
    stardateFrom: t.Optional(
      t.Number({ format: 'float', description: 'Starting stardate of book collection stories' }),
    ),
    stardateTo: t.Optional(
      t.Number({ format: 'float', description: 'Ending stardate of book collection stories' }),
    ),
    yearFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Starting year of book collection stories',
      }),
    ),
    yearTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Ending year of book collection stories',
      }),
    ),
  },
  { description: 'Base book collection, returned in search results' },
)

export const BookFullSchema = t.Object(
  {
    uid: t.String({ description: 'Book unique ID' }),
    title: t.String({ description: 'Book title' }),
    publishedYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year the book was published' }),
    ),
    publishedMonth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Month the book was published' }),
    ),
    publishedDay: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Day the book was published' }),
    ),
    numberOfPages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of pages' }),
    ),
    stardateFrom: t.Optional(
      t.Number({ format: 'float', description: 'Starting stardate of book story' }),
    ),
    stardateTo: t.Optional(
      t.Number({ format: 'float', description: 'Ending stardate of book story' }),
    ),
    yearFrom: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Starting year of book story' }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of book story' }),
    ),
    novel: t.Boolean({ description: "Whether it's a novel" }),
    referenceBook: t.Boolean({ description: "Whether it's a reference book" }),
    biographyBook: t.Boolean({ description: "Whether it's a biography book" }),
    rolePlayingBook: t.Boolean({ description: "Whether it's a role playing book" }),
    eBook: t.Boolean({ description: "Whether it's an e-book" }),
    anthology: t.Boolean({ description: "Whether it's an anthology" }),
    novelization: t.Boolean({ description: "Whether it's a novelization" }),
    audiobook: t.Boolean({
      description:
        "Whether it's an audiobook, or has been release as an audiobook in addition to other form",
    }),
    audiobookAbridged: t.Boolean({
      description: "If it's an audiobook, whether it's been abridged",
    }),
    audiobookPublishedYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year the audiobook was published' }),
    ),
    audiobookPublishedMonth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Month the audiobook was published' }),
    ),
    audiobookPublishedDay: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Day the audiobook was published' }),
    ),
    audiobookRunTime: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Audiobook run time, in minutes' }),
    ),
    productionNumber: t.Optional(t.String({ description: 'Book production number' })),
    bookSeries: t.Optional(
      t.Array(BookSeriesBaseSchema, { description: 'Book series this book is included in' }),
    ),
    authors: t.Optional(t.Array(StaffBaseSchema, { description: 'Authors of the book' })),
    artists: t.Optional(t.Array(StaffBaseSchema, { description: 'Artists involved in the book' })),
    editors: t.Optional(t.Array(StaffBaseSchema, { description: 'Editors involved in the book' })),
    audiobookNarrators: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Audiobook narrators' }),
    ),
    publishers: t.Optional(t.Array(CompanyBaseSchema, { description: 'Book publishers' })),
    audiobookPublishers: t.Optional(
      t.Array(CompanyBaseSchema, { description: 'Audiobook publishers' }),
    ),
    characters: t.Optional(
      t.Array(CharacterBaseSchema, { description: 'Characters appearing the book' }),
    ),
    references: t.Optional(t.Array(ReferenceSchema, { description: 'References' })),
    audiobookReferences: t.Optional(
      t.Array(ReferenceSchema, { description: 'Audiobook references' }),
    ),
    bookCollections: t.Optional(
      t.Array(BookCollectionBaseSchema, {
        description: 'Book collections this book is included in',
      }),
    ),
  },
  { description: 'Full book, returned when queried using UID' },
)

export const BookBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    books: t.Optional(
      t.Array(BookBaseSchema, { description: 'List of books matching given criteria' }),
    ),
  },
  { description: 'Response object for books search' },
)

export const BookFullResponseSchema = t.Object(
  { book: t.Optional(BookFullSchema) },
  { description: 'Response object for single book query' },
)

export const BookCollectionHeaderSchema = t.Object(
  {
    uid: t.Optional(t.String({ description: 'Book collection unique ID' })),
    title: t.Optional(t.String({ description: 'Book collection title' })),
  },
  { description: 'Header book collection, embedded in other objects' },
)

export const BookCollectionFullSchema = t.Object(
  {
    uid: t.Optional(t.String({ description: 'Book collection unique ID' })),
    title: t.Optional(t.String({ description: 'Book collection title' })),
    publishedYear: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year the book collection was published',
      }),
    ),
    publishedMonth: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month the book collection was published',
      }),
    ),
    publishedDay: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Day the book collection was published',
      }),
    ),
    numberOfPages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of pages' }),
    ),
    stardateFrom: t.Optional(
      t.Number({ format: 'float', description: 'Starting stardate of book collection stories' }),
    ),
    stardateTo: t.Optional(
      t.Number({ format: 'float', description: 'Ending stardate of book collection stories' }),
    ),
    yearFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Starting year of book collection stories',
      }),
    ),
    yearTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Ending year of book collection stories',
      }),
    ),
    bookSeries: t.Optional(
      t.Array(BookSeriesBaseSchema, {
        description: 'Book series this book collection is included in',
      }),
    ),
    authors: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Authors of the book collection' }),
    ),
    artists: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Artists involved in the book collection' }),
    ),
    editors: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Editors involved in the book collection' }),
    ),
    publishers: t.Optional(
      t.Array(CompanyBaseSchema, { description: 'Book collection publishers' }),
    ),
    characters: t.Optional(
      t.Array(CharacterBaseSchema, { description: 'Characters appearing in the book collection' }),
    ),
    references: t.Optional(t.Array(ReferenceSchema, { description: 'References' })),
    books: t.Optional(
      t.Array(BookBaseSchema, { description: 'Books included in this book collection' }),
    ),
  },
  { description: 'Full book collection, returned when queried using UID' },
)

export const BookCollectionBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    bookCollections: t.Optional(
      t.Array(BookCollectionBaseSchema, {
        description: 'List of book collections matching given criteria',
      }),
    ),
  },
  { description: 'Response object for book collections search' },
)

export const BookCollectionFullResponseSchema = t.Object(
  { bookCollection: t.Optional(BookCollectionFullSchema) },
  { description: 'Response object for single book collection query' },
)

export const BookSeriesHeaderSchema = t.Object(
  {
    uid: t.Optional(t.String({ description: 'Book series unique ID' })),
    title: t.Optional(t.String({ description: 'Book series title' })),
  },
  { description: 'Header book series, embedded in other objects' },
)

export const BookSeriesFullSchema = t.Object(
  {
    uid: t.String({ description: 'Book series unique ID' }),
    title: t.String({ description: 'Book series title' }),
    publishedYearFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year from which the book series was published',
      }),
    ),
    publishedMonthFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month from which the book series was published',
      }),
    ),
    publishedYearTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year to which the book series was published',
      }),
    ),
    publishedMonthTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month to which the book series was published',
      }),
    ),
    numberOfBooks: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of books in book series' }),
    ),
    yearFrom: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Starting year of book series stories' }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of book series stories' }),
    ),
    miniseries: t.Optional(t.Boolean({ description: "Whether it's a miniseries" })),
    eBookSeries: t.Optional(t.Boolean({ description: "Whether it's a e-book series" })),
    parentSeries: t.Optional(
      t.Array(BookSeriesBaseSchema, { description: 'Book series this book series is included in' }),
    ),
    childSeries: t.Optional(
      t.Array(BookSeriesBaseSchema, {
        description: 'Child book series included in this book series',
      }),
    ),
    publishers: t.Optional(
      t.Array(CompanyBaseSchema, { description: 'Companies that published this book series' }),
    ),
    books: t.Optional(
      t.Array(BookBaseSchema, { description: 'Books included in this book series' }),
    ),
  },
  { description: 'Full book series, returned when queried using UID' },
)

export const BookSeriesBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    bookSeries: t.Optional(
      t.Array(BookSeriesBaseSchema, { description: 'List of book series matching given criteria' }),
    ),
  },
  { description: 'Response object for book series search' },
)

export const BookSeriesFullResponseSchema = t.Object(
  { bookSeries: t.Optional(BookSeriesFullSchema) },
  { description: 'Response object for single book series query' },
)

export const CharacterHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Character unique ID' }),
    name: t.String({ description: 'Character name' }),
  },
  { description: 'Header character, embedded in other objects' },
)

export const PerformerBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Performer unique ID' }),
    name: t.String({ description: 'Performer name' }),
    birthName: t.Optional(t.String({ description: 'Performer birth name' })),
    gender: t.Optional(GenderSchema),
    dateOfBirth: t.Optional(t.Date({ description: 'Date the performer was born' })),
    placeOfBirth: t.Optional(t.String({ description: 'Place the performer was born' })),
    dateOfDeath: t.Optional(t.Date({ description: 'Date the performer died' })),
    placeOfDeath: t.Optional(t.String({ description: 'Place the performer died' })),
    animalPerformer: t.Optional(t.Boolean({ description: "Whether it's an animal performer" })),
    disPerformer: t.Optional(
      t.Boolean({ description: "Whether it's a performer that appeared in Star Trek: Discovery" }),
    ),
    ds9Performer: t.Optional(
      t.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: Deep Space Nine",
      }),
    ),
    entPerformer: t.Optional(
      t.Boolean({ description: "Whether it's a performer that appeared in Star Trek: Enterprise" }),
    ),
    filmPerformer: t.Optional(
      t.Boolean({ description: "Whether it's a performer that appeared in a Star Trek movie" }),
    ),
    standInPerformer: t.Optional(t.Boolean({ description: "Whether it's a stand-in performer" })),
    stuntPerformer: t.Optional(t.Boolean({ description: "Whether it's a stunt performer" })),
    tasPerformer: t.Optional(
      t.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: The Animated Series",
      }),
    ),
    tngPerformer: t.Optional(
      t.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: The Next Generation",
      }),
    ),
    tosPerformer: t.Optional(
      t.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: The Original Series",
      }),
    ),
    videoGamePerformer: t.Optional(
      t.Boolean({ description: "Whether it's a video game performer" }),
    ),
    voicePerformer: t.Optional(t.Boolean({ description: "Whether it's a voice performer" })),
    voyPerformer: t.Optional(
      t.Boolean({ description: "Whether it's a performer that appeared in Star Trek: Voyager" }),
    ),
  },
  { description: 'Base performer, returned in search results' },
)

export const SeriesHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Series unique ID' }),
    title: t.String({ description: 'Series title' }),
  },
  { description: 'Header series, embedded in other objects' },
)

export const SeasonHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Season unique ID' }),
    title: t.String({ description: 'Season title' }),
  },
  { description: 'Header season, embedded in other objects' },
)

export const EpisodeBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Episode unique ID' }),
    title: t.String({ description: 'Episode title' }),
    titleGerman: t.Optional(t.String({ description: 'Episode title in German' })),
    titleItalian: t.Optional(t.String({ description: 'Episode title in Italian' })),
    titleJapanese: t.Optional(t.String({ description: 'Episode title in Japanese' })),
    series: t.Optional(SeriesHeaderSchema),
    season: t.Optional(SeasonHeaderSchema),
    seasonNumber: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Season number' }),
    ),
    episodeNumber: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Episode number in season' }),
    ),
    productionSerialNumber: t.Optional(t.String({ description: 'Production serial number' })),
    featureLength: t.Optional(t.Boolean({ description: "Whether it's a feature length episode" })),
    stardateFrom: t.Optional(
      t.Number({ format: 'float', description: 'Starting stardate of episode story' }),
    ),
    stardateTo: t.Optional(
      t.Number({ format: 'float', description: 'Ending stardate of episode story' }),
    ),
    yearFrom: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Starting year of episode story' }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of episode story' }),
    ),
    usAirDate: t.Optional(
      t.Date({ description: 'Date the episode was first aired in the United States' }),
    ),
    finalScriptDate: t.Optional(t.Date({ description: 'Date the episode script was completed' })),
  },
  { description: 'Base episode, returned in search results' },
)

export const StaffHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Staff unique ID' }),
    name: t.String({ description: 'Staff name' }),
  },
  { description: 'Header staff, embedded in other objects' },
)

export const MovieBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Movie unique ID' }),
    title: t.String({ description: 'Movie title' }),
    mainDirector: t.Optional(StaffHeaderSchema),
    titleBulgarian: t.Optional(t.String({ description: 'Movie title in Bulgarian' })),
    titleCatalan: t.Optional(t.String({ description: 'Movie title in Catalan' })),
    titleChineseTraditional: t.Optional(
      t.String({ description: 'Movie title in Chinese traditional' }),
    ),
    titleGerman: t.Optional(t.String({ description: 'Movie title in German' })),
    titleItalian: t.Optional(t.String({ description: 'Movie title in Italian' })),
    titleJapanese: t.Optional(t.String({ description: 'Movie title in Japanese' })),
    titlePolish: t.Optional(t.String({ description: 'Movie title in Polish' })),
    titleRussian: t.Optional(t.String({ description: 'Movie title in Russian' })),
    titleSerbian: t.Optional(t.String({ description: 'Movie title in Serbian' })),
    titleSpanish: t.Optional(t.String({ description: 'Movie title in Spanish' })),
    stardateFrom: t.Optional(
      t.Number({ format: 'float', description: 'Starting stardate of movie story' }),
    ),
    stardateTo: t.Optional(
      t.Number({ format: 'float', description: 'Ending stardate of movie story' }),
    ),
    yearFrom: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Starting year of movie story' }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of movie story' }),
    ),
    usReleaseDate: t.Optional(
      t.Date({ description: 'Date the movie was first released in the United States' }),
    ),
  },
  { description: 'Base movie, returned in search results' },
)

export const CharacterSpeciesSchema = t.Object(
  {
    uid: t.Optional(t.String({ description: 'Entity unique ID' })),
    name: t.Optional(t.String({ description: 'Species name' })),
    numerator: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Numerator' })),
    denominator: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Denominator' })),
  },
  { description: 'Species a character belongs to' },
)

export const CharacterRelationSchema = t.Object(
  {
    type: t.Optional(t.String({ description: 'Relation type' })),
    source: t.Optional(CharacterHeaderSchema),
    target: t.Optional(CharacterHeaderSchema),
  },
  { description: 'Relation between characters' },
)

export const TitleBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Title unique ID' }),
    name: t.String({ description: 'Title name' }),
    militaryRank: t.Optional(t.Boolean({ description: "Whether it's a military rank" })),
    fleetRank: t.Optional(t.Boolean({ description: "Whether it's a fleet rank" })),
    religiousTitle: t.Optional(t.Boolean({ description: "Whether it's a religious title" })),
    position: t.Optional(t.Boolean({ description: "Whether it's a position" })),
    mirror: t.Optional(t.Boolean({ description: 'Whether this title is from mirror universe' })),
  },
  { description: 'Base title, returned in search results' },
)

export const OccupationBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Occupation unique ID' }),
    name: t.String({ description: 'Occupation name' }),
    legalOccupation: t.Optional(t.Boolean({ description: "Whether it's a legal occupation" })),
    medicalOccupation: t.Optional(t.Boolean({ description: "Whether it's a medical occupation" })),
    scientificOccupation: t.Optional(
      t.Boolean({ description: "Whether it's a scientific occupation" }),
    ),
  },
  { description: 'Base occupations, returned in search results' },
)

export const OrganizationBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Organization unique ID' }),
    name: t.String({ description: 'Organization name' }),
    government: t.Optional(t.Boolean({ description: "Whether it's a government" })),
    intergovernmentalOrganization: t.Optional(
      t.Boolean({ description: "Whether it's an intergovernmental organization" }),
    ),
    researchOrganization: t.Optional(
      t.Boolean({ description: "Whether it's a research organization" }),
    ),
    sportOrganization: t.Optional(t.Boolean({ description: "Whether it's a sport organization" })),
    medicalOrganization: t.Optional(
      t.Boolean({ description: "Whether it's a medical organization" }),
    ),
    militaryOrganization: t.Optional(
      t.Boolean({ description: "Whether it's a military organization" }),
    ),
    militaryUnit: t.Optional(t.Boolean({ description: "Whether it's a military unit" })),
    governmentAgency: t.Optional(t.Boolean({ description: "Whether it's a government agency" })),
    lawEnforcementAgency: t.Optional(
      t.Boolean({ description: "Whether it's a law enforcement agency" }),
    ),
    prisonOrPenalColony: t.Optional(
      t.Boolean({ description: "Whether it's a prison or penal colony" }),
    ),
    mirror: t.Optional(
      t.Boolean({ description: 'Whether this organization is from mirror universe' }),
    ),
    alternateReality: t.Optional(
      t.Boolean({ description: 'Whether this location is from alternate reality' }),
    ),
  },
  { description: 'Base organization, returned in search results' },
)

export const CharacterFullSchema = t.Object(
  {
    uid: t.String({ description: 'Character unique ID' }),
    name: t.String({ description: 'Character name' }),
    gender: t.Optional(GenderSchema),
    yearOfBirth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year the character was born' }),
    ),
    monthOfBirth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Month the character was born' }),
    ),
    dayOfBirth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Day the character was born' }),
    ),
    placeOfBirth: t.Optional(t.String({ description: 'Place of birth' })),
    yearOfDeath: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year the character died' }),
    ),
    monthOfDeath: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Month the character died' }),
    ),
    dayOfDeath: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Day the character died' }),
    ),
    placeOfDeath: t.Optional(t.String({ description: 'Place of death' })),
    height: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Height in centimeters' }),
    ),
    weight: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Weight in kilograms' }),
    ),
    deceased: t.Optional(t.Boolean({ description: 'Whether this character is deceased' })),
    bloodType: t.Optional(BloodTypeSchema),
    maritalStatus: t.Optional(MaritalStatusSchema),
    serialNumber: t.Optional(t.String({ description: 'Serial number' })),
    hologramActivationDate: t.Optional(t.String({ description: 'Hologram activation date' })),
    hologramStatus: t.Optional(t.String({ description: 'Hologram status' })),
    hologramDateStatus: t.Optional(t.String({ description: 'Hologram date status' })),
    hologram: t.Optional(t.Boolean({ description: 'Whether this character is a hologram' })),
    fictionalCharacter: t.Optional(
      t.Boolean({
        description:
          'Whether this character is a fictional character (from universe point of view)',
      }),
    ),
    mirror: t.Optional(
      t.Boolean({ description: 'Whether this character is from mirror universe' }),
    ),
    alternateReality: t.Optional(
      t.Boolean({ description: 'Whether this character is from alternate reality' }),
    ),
    performers: t.Optional(
      t.Array(PerformerBaseSchema, { description: 'Performers who played this character' }),
    ),
    episodes: t.Optional(
      t.Array(EpisodeBaseSchema, { description: 'Episodes in which this character appeared' }),
    ),
    movies: t.Optional(
      t.Array(MovieBaseSchema, { description: 'Movies in which this character appeared' }),
    ),
    characterSpecies: t.Optional(
      t.Array(CharacterSpeciesSchema, { description: 'Species this character belongs to' }),
    ),
    characterRelations: t.Optional(
      t.Array(CharacterRelationSchema, { description: 'Relations with other characters' }),
    ),
    titles: t.Optional(t.Array(TitleBaseSchema, { description: 'Titles this character holds' })),
    occupations: t.Optional(
      t.Array(OccupationBaseSchema, { description: 'Occupations of this character' }),
    ),
    organizations: t.Optional(
      t.Array(OrganizationBaseSchema, {
        description: 'Organizations this character has affiliation with',
      }),
    ),
  },
  { description: 'Full character, returned when queried using UID' },
)

export const CharacterBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    characters: t.Optional(
      t.Array(CharacterBaseSchema, { description: 'List of characters matching given criteria' }),
    ),
  },
  { description: 'Response object for characters search' },
)

export const CharacterFullResponseSchema = t.Object(
  { character: t.Optional(CharacterFullSchema) },
  { description: 'Response object for single character query' },
)

export const ComicsHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Comics unique ID' }),
    title: t.String({ description: 'Comics title' }),
  },
  { description: 'Header comics, embedded in other objects' },
)

export const ComicsBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Comics unique ID' }),
    title: t.String({ description: 'Comics title' }),
    publishedYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year the comics was published' }),
    ),
    publishedMonth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Month the comics was published' }),
    ),
    publishedDay: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Day the comics was published' }),
    ),
    coverYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cover publication year' }),
    ),
    coverMonth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cover publication month' }),
    ),
    coverDay: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cover publication day' }),
    ),
    numberOfPages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of pages' }),
    ),
    stardateFrom: t.Optional(
      t.Number({ format: 'float', description: 'Starting stardate of comic story' }),
    ),
    stardateTo: t.Optional(
      t.Number({ format: 'float', description: 'Ending stardate of comic story' }),
    ),
    yearFrom: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Starting year of comic story' }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of comic story' }),
    ),
    photonovel: t.Optional(t.Boolean({ description: "Whether it's a photonovel" })),
    adaptation: t.Optional(
      t.Boolean({ description: "Whether it's an adaptation of an episode or a movie" }),
    ),
  },
  { description: 'Base comics, returned in search results' },
)

export const ComicSeriesBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Comic series unique ID' }),
    title: t.String({ description: 'Comic series title' }),
    publishedYearFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year from which the comic series was published',
      }),
    ),
    publishedMonthFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month from which the comic series was published',
      }),
    ),
    publishedDayFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Day from which the comic series was published',
      }),
    ),
    publishedYearTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year to which the comic series was published',
      }),
    ),
    publishedMonthTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month to which the comic series was published',
      }),
    ),
    publishedDayTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Day to which the comic series was published',
      }),
    ),
    numberOfIssues: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of issues' }),
    ),
    stardateFrom: t.Optional(
      t.Number({ format: 'float', description: 'Starting stardate of comic series stories' }),
    ),
    stardateTo: t.Optional(
      t.Number({ format: 'float', description: 'Ending stardate of comic series stories' }),
    ),
    yearFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Starting year of comic series stories',
      }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of comic series stories' }),
    ),
    miniseries: t.Optional(t.Boolean({ description: "Whether it's a miniseries" })),
    photonovelSeries: t.Optional(t.Boolean({ description: "Whether it's a photonovel series" })),
  },
  { description: 'Base comic series, returned in search results' },
)

export const ComicCollectionBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Comic collection unique ID' }),
    title: t.String({ description: 'Comic collection title' }),
    publishedYear: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year the comic collection was published',
      }),
    ),
    publishedMonth: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month the comic collection was published',
      }),
    ),
    publishedDay: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Day the comic collection was published',
      }),
    ),
    coverYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cover publication year' }),
    ),
    coverMonth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cover publication month' }),
    ),
    coverDay: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cover publication day' }),
    ),
    numberOfPages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of pages' }),
    ),
    stardateFrom: t.Optional(
      t.Number({ format: 'float', description: 'Starting stardate of comic collection stories' }),
    ),
    stardateTo: t.Optional(
      t.Number({ format: 'float', description: 'Ending stardate of comic collection stories' }),
    ),
    yearFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Starting year of comic collection stories',
      }),
    ),
    yearTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Ending year of comic collection stories',
      }),
    ),
    photonovel: t.Optional(t.Boolean({ description: "Whether it's a photonovel collection" })),
  },
  { description: 'Base comic collection, returned in search results' },
)

export const ComicsFullSchema = t.Object(
  {
    uid: t.String({ description: 'Comics unique ID' }),
    title: t.String({ description: 'Comics title' }),
    publishedYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year the comics was published' }),
    ),
    publishedMonth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Month the comics was published' }),
    ),
    publishedDay: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Day the comics was published' }),
    ),
    coverYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cover publication year' }),
    ),
    coverMonth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cover publication month' }),
    ),
    coverDay: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cover publication day' }),
    ),
    numberOfPages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of pages' }),
    ),
    stardateFrom: t.Optional(
      t.Number({ format: 'float', description: 'Starting stardate of comic story' }),
    ),
    stardateTo: t.Optional(
      t.Number({ format: 'float', description: 'Ending stardate of comic story' }),
    ),
    yearFrom: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Starting year of comic  story' }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of comic story' }),
    ),
    photonovel: t.Optional(t.Boolean({ description: "Whether it's a photonovel" })),
    adaptation: t.Optional(
      t.Boolean({ description: "Whether it's an adaptation of an episode or a movie" }),
    ),
    comicSeries: t.Optional(
      t.Array(ComicSeriesBaseSchema, { description: 'Comic series this comics is included in' }),
    ),
    writers: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Writers involved in the comics' }),
    ),
    artists: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Artists involved in the comics' }),
    ),
    editors: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Editors involved in the comics' }),
    ),
    staff: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Other staff involved in the comics' }),
    ),
    publishers: t.Optional(t.Array(CompanyBaseSchema, { description: 'Comics publishers' })),
    characters: t.Optional(
      t.Array(CharacterBaseSchema, { description: 'Characters appearing in the comics' }),
    ),
    references: t.Optional(t.Array(ReferenceSchema, { description: 'References' })),
    comicCollections: t.Optional(
      t.Array(ComicCollectionBaseSchema, {
        description: 'Comic collections this comics is included in',
      }),
    ),
  },
  { description: 'Full comics, returned when queried using UID' },
)

export const ComicsBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    comics: t.Optional(
      t.Array(ComicsBaseSchema, { description: 'List of comics matching given criteria' }),
    ),
  },
  { description: 'Response object for comics search' },
)

export const ComicsFullResponseSchema = t.Object(
  { comics: t.Optional(ComicsFullSchema) },
  { description: 'Response object for single comics query' },
)

export const ComicCollectionHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Comic collection unique ID' }),
    title: t.String({ description: 'Comic collection title' }),
  },
  { description: 'Header comic collection, embedded in other objects' },
)

export const ComicCollectionFullSchema = t.Object(
  {
    uid: t.String({ description: 'Comic collection unique ID' }),
    title: t.String({ description: 'Comic collection title' }),
    publishedYear: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year the comic collection was published',
      }),
    ),
    publishedMonth: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month the comic collection was published',
      }),
    ),
    publishedDay: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Day the comic collection was published',
      }),
    ),
    coverYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cover publication year' }),
    ),
    coverMonth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cover publication month' }),
    ),
    coverDay: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cover publication day' }),
    ),
    numberOfPages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of pages' }),
    ),
    stardateFrom: t.Optional(
      t.Number({ format: 'float', description: 'Starting stardate of comic collection stories' }),
    ),
    stardateTo: t.Optional(
      t.Number({ format: 'float', description: 'Ending stardate of comic collection stories' }),
    ),
    yearFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Starting year of comic collection stories',
      }),
    ),
    yearTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Ending year of comic collection stories',
      }),
    ),
    photonovel: t.Optional(t.Boolean({ description: "Whether it's a photonovel collection" })),
    comicSeries: t.Optional(
      t.Array(ComicSeriesBaseSchema, {
        description: 'Comic series this comic collection is included in',
      }),
    ),
    writers: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Writers involved in the comic collection' }),
    ),
    artists: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Artists involved in the comic collection' }),
    ),
    editors: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Editors involved in the comic collection' }),
    ),
    staff: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Other staff involved in the comic collection' }),
    ),
    publishers: t.Optional(
      t.Array(CompanyBaseSchema, { description: 'Comic collection publishers' }),
    ),
    characters: t.Optional(
      t.Array(CharacterBaseSchema, { description: 'Characters appearing in the comic collection' }),
    ),
    references: t.Optional(t.Array(ReferenceSchema, { description: 'References' })),
    comics: t.Optional(
      t.Array(ComicsBaseSchema, { description: 'Comics included in this comic collection' }),
    ),
  },
  { description: 'Full comic collection, returned when queried using UID' },
)

export const ComicCollectionBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    comicCollections: t.Optional(
      t.Array(ComicCollectionBaseSchema, {
        description: 'List of comic collections matching given criteria',
      }),
    ),
  },
  { description: 'Response object for comic collections search' },
)

export const ComicCollectionFullResponseSchema = t.Object(
  { comicCollection: t.Optional(ComicCollectionFullSchema) },
  { description: 'Response object for single comic collection query' },
)

export const ComicSeriesHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Comic series unique ID' }),
    title: t.String({ description: 'Comic series title' }),
  },
  { description: 'Header book series, embedded in other objects' },
)

export const ComicSeriesFullSchema = t.Object(
  {
    uid: t.String({ description: 'Comic series unique ID' }),
    title: t.String({ description: 'Comic series title' }),
    publishedYearFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year from which the comic series was published',
      }),
    ),
    publishedMonthFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month from which the comic series was published',
      }),
    ),
    publishedDayFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Day from which the comic series was published',
      }),
    ),
    publishedYearTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year to which the comic series was published',
      }),
    ),
    publishedMonthTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month to which the comic series was published',
      }),
    ),
    publishedDayTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Day to which the comic series was published',
      }),
    ),
    numberOfIssues: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of issues' }),
    ),
    stardateFrom: t.Optional(
      t.Number({ format: 'float', description: 'Starting stardate of comic series stories' }),
    ),
    stardateTo: t.Optional(
      t.Number({ format: 'float', description: 'Ending stardate of comic series stories' }),
    ),
    yearFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Starting year of comic series stories',
      }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of comic series stories' }),
    ),
    miniseries: t.Optional(t.Boolean({ description: "Whether it's a miniseries" })),
    photonovelSeries: t.Optional(t.Boolean({ description: "Whether it's a photonovel series" })),
    parentSeries: t.Optional(
      t.Array(ComicSeriesBaseSchema, {
        description: 'Comic series this comic series is included in',
      }),
    ),
    childSeries: t.Optional(
      t.Array(ComicSeriesBaseSchema, {
        description: 'Child comic series included in this comic series',
      }),
    ),
    publishers: t.Optional(
      t.Array(CompanyBaseSchema, { description: 'Companies that published this comic series' }),
    ),
    comics: t.Optional(
      t.Array(ComicsBaseSchema, { description: 'Comics included in this comic series' }),
    ),
  },
  { description: 'Full comic series, returned when queried using UID' },
)

export const ComicSeriesBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    comicSeries: t.Optional(
      t.Array(ComicSeriesBaseSchema, {
        description: 'List of comic series matching given criteria',
      }),
    ),
  },
  { description: 'Response object for comic series search' },
)

export const ComicSeriesFullResponseSchema = t.Object(
  { comicSeries: t.Optional(ComicSeriesFullSchema) },
  { description: 'Response object for single comic series query' },
)

export const ComicStripHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Comic strip unique ID' }),
    title: t.String({ description: 'Comic strip title' }),
  },
  { description: 'Header comic strip, embedded in other objects' },
)

export const ComicStripBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Comic strip unique ID' }),
    title: t.String({ description: 'Comic strip title' }),
    periodical: t.Optional(
      t.String({ description: 'Title of the periodical the comic strip was published in' }),
    ),
    publishedYearFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year from which the comic strip was published',
      }),
    ),
    publishedMonthFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month from which the comic strip was published',
      }),
    ),
    publishedDayFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Day from which the comic strip was published',
      }),
    ),
    publishedYearTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year to which the comic strip was published',
      }),
    ),
    publishedMonthTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month to which the comic strip was published',
      }),
    ),
    publishedDayTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Day to which the comic strip was published',
      }),
    ),
    numberOfPages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of pages' }),
    ),
    yearFrom: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Starting year of comic strip story' }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of comic strip story' }),
    ),
  },
  { description: 'Base comic strip, returned in search results' },
)

export const ComicStripFullSchema = t.Object(
  {
    uid: t.String({ description: 'Comic strip unique ID' }),
    title: t.String({ description: 'Comic strip title' }),
    periodical: t.Optional(
      t.String({ description: 'Title of the periodical the comic strip was published in' }),
    ),
    publishedYearFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year from which the comic strip was published',
      }),
    ),
    publishedMonthFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month from which the comic strip was published',
      }),
    ),
    publishedDayFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Day from which the comic strip was published',
      }),
    ),
    publishedYearTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year to which the comic strip was published',
      }),
    ),
    publishedMonthTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month to which the comic strip was published',
      }),
    ),
    publishedDayTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Day to which the comic strip was published',
      }),
    ),
    numberOfPages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of pages' }),
    ),
    yearFrom: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Starting year of comic strip stories' }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of comic strip stories' }),
    ),
    comicSeries: t.Optional(
      t.Array(ComicSeriesBaseSchema, {
        description: 'Comic series this comic strip is included in',
      }),
    ),
    writers: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Writers involved in the comic strip' }),
    ),
    artists: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Artists involved in the comic strip' }),
    ),
    characters: t.Optional(
      t.Array(CharacterBaseSchema, { description: 'Characters appearing in the comic strip' }),
    ),
  },
  { description: 'Full comic strip, returned when queried using UID' },
)

export const ComicStripBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    comicStrips: t.Optional(
      t.Array(ComicStripBaseSchema, {
        description: 'List of comic strips matching given criteria',
      }),
    ),
  },
  { description: 'Response object for comic strip search' },
)

export const ComicStripFullResponseSchema = t.Object(
  { comicStrip: t.Optional(ComicStripFullSchema) },
  { description: 'Response object for single comic strip query' },
)

export const CompanyFullSchema = t.Object(
  {
    uid: t.String({ description: 'Company unique ID' }),
    name: t.String({ description: 'Company name' }),
    broadcaster: t.Optional(t.Boolean({ description: "Whether it's a broadcaster" })),
    collectibleCompany: t.Optional(
      t.Boolean({ description: "Whether it's a collectible company" }),
    ),
    conglomerate: t.Optional(t.Boolean({ description: "Whether it's a conglomerate" })),
    digitalVisualEffectsCompany: t.Optional(
      t.Boolean({ description: "Whether it's a digital visual effects company" }),
    ),
    distributor: t.Optional(t.Boolean({ description: "Whether it's a distributor" })),
    gameCompany: t.Optional(t.Boolean({ description: "Whether it's a game company" })),
    filmEquipmentCompany: t.Optional(
      t.Boolean({ description: "Whether it's a film equipment company" }),
    ),
    makeUpEffectsStudio: t.Optional(
      t.Boolean({ description: "Whether it's a make-up effects studio" }),
    ),
    mattePaintingCompany: t.Optional(
      t.Boolean({ description: "Whether it's a matte painting company" }),
    ),
    modelAndMiniatureEffectsCompany: t.Optional(
      t.Boolean({ description: "Whether it's a model and miniature effects company" }),
    ),
    postProductionCompany: t.Optional(
      t.Boolean({ description: "Whether it's a post-production company" }),
    ),
    productionCompany: t.Optional(t.Boolean({ description: "Whether it's a production company" })),
    propCompany: t.Optional(t.Boolean({ description: "Whether it's a prop company" })),
    recordLabel: t.Optional(t.Boolean({ description: "Whether it's a record label" })),
    specialEffectsCompany: t.Optional(
      t.Boolean({ description: "Whether it's a special effects company" }),
    ),
    tvAndFilmProductionCompany: t.Optional(
      t.Boolean({ description: "Whether it's a TV and film production company" }),
    ),
    videoGameCompany: t.Optional(t.Boolean({ description: "Whether it's a video game company" })),
  },
  { description: 'Full company, returned when queried using UID' },
)

export const CompanyHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Company unique ID' }),
    name: t.String({ description: 'Company title' }),
  },
  { description: 'Header company, embedded in other objects' },
)

export const CompanyBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    companies: t.Optional(
      t.Array(CompanyBaseSchema, { description: 'List of companies matching given criteria' }),
    ),
  },
  { description: 'Response object for companies search' },
)

export const CompanyFullResponseSchema = t.Object(
  { company: t.Optional(CompanyFullSchema) },
  { description: 'Response object for single company query' },
)

export const ConflictBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Conflict unique ID' }),
    name: t.String({ description: 'Conflict name' }),
    yearFrom: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Starting year of the conflict' }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of the conflict' }),
    ),
    earthConflict: t.Optional(t.Boolean({ description: 'Whether it was an Earth conflict' })),
    federationWar: t.Optional(
      t.Boolean({ description: 'Whether this conflict is part of war involving Federation' }),
    ),
    klingonWar: t.Optional(
      t.Boolean({ description: 'Whether this conflict is part of war involving the Klingons' }),
    ),
    dominionWarBattle: t.Optional(
      t.Boolean({ description: 'Whether this conflict is a Dominion war battle' }),
    ),
    alternateReality: t.Optional(
      t.Boolean({ description: 'Whether this conflict is from alternate reality' }),
    ),
  },
  { description: 'Base conflict, returned in search results' },
)

export const LocationBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Location unique ID' }),
    name: t.String({ description: 'Location name' }),
    earthlyLocation: t.Optional(t.Boolean({ description: "Whether it's an earthly location" })),
    fictionalLocation: t.Optional(t.Boolean({ description: "Whether it's a fictional location" })),
    religiousLocation: t.Optional(t.Boolean({ description: "Whether it's a religious location" })),
    geographicalLocation: t.Optional(
      t.Boolean({ description: "Whether it's a geographical location" }),
    ),
    bodyOfWater: t.Optional(t.Boolean({ description: "Whether it's a body of water" })),
    country: t.Optional(t.Boolean({ description: "Whether it's a country" })),
    subnationalEntity: t.Optional(t.Boolean({ description: "Whether it's a subnational entity" })),
    settlement: t.Optional(t.Boolean({ description: "Whether it's a settlement" })),
    usSettlement: t.Optional(t.Boolean({ description: "Whether it's a US settlement" })),
    bajoranSettlement: t.Optional(t.Boolean({ description: "Whether it's a Bajoran settlement" })),
    colony: t.Optional(t.Boolean({ description: "Whether it's a colony" })),
    landform: t.Optional(t.Boolean({ description: "Whether it's a landform" })),
    landmark: t.Optional(t.Boolean({ description: "Whether it's a landmark" })),
    road: t.Optional(t.Boolean({ description: "Whether it's a road" })),
    structure: t.Optional(t.Boolean({ description: "Whether it's a structure" })),
    shipyard: t.Optional(t.Boolean({ description: "Whether it's a shipyard" })),
    buildingInterior: t.Optional(t.Boolean({ description: "Whether it's a building interior" })),
    establishment: t.Optional(t.Boolean({ description: "Whether it's a establishment" })),
    medicalEstablishment: t.Optional(
      t.Boolean({ description: "Whether it's a medical establishment" }),
    ),
    ds9Establishment: t.Optional(t.Boolean({ description: "Whether it's a DS9 establishment" })),
    school: t.Optional(t.Boolean({ description: "Whether it's a school" })),
    mirror: t.Optional(t.Boolean({ description: 'Whether this location is from mirror universe' })),
    alternateReality: t.Optional(
      t.Boolean({ description: 'Whether this location is from alternate reality' }),
    ),
  },
  { description: 'Base location, returned in search results' },
)

export const ConflictFullSchema = t.Object(
  {
    uid: t.String({ description: 'Conflict unique ID' }),
    name: t.String({ description: 'Conflict name' }),
    yearFrom: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Starting year of the conflict' }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of the conflict' }),
    ),
    earthConflict: t.Optional(t.Boolean({ description: 'Whether it is an Earth conflict' })),
    federationWar: t.Optional(
      t.Boolean({ description: 'Whether this conflict is a part of war involving Federation' }),
    ),
    klingonWar: t.Optional(
      t.Boolean({ description: 'Whether this conflict is a part of war involving the Klingons' }),
    ),
    dominionWarBattle: t.Optional(
      t.Boolean({ description: 'Whether this conflict is a Dominion war battle' }),
    ),
    alternateReality: t.Optional(
      t.Boolean({ description: 'Whether this conflict is from alternate reality' }),
    ),
    locations: t.Optional(
      t.Array(LocationBaseSchema, { description: 'Locations this conflict occurred at' }),
    ),
    firstSideBelligerents: t.Optional(
      t.Array(OrganizationBaseSchema, {
        description: 'Organization involved in conflict on first side',
      }),
    ),
    firstSideCommanders: t.Optional(
      t.Array(CharacterBaseSchema, {
        description: 'Commanders involved in conflict on first side',
      }),
    ),
    secondSideBelligerents: t.Optional(
      t.Array(OrganizationBaseSchema, {
        description: 'Organization involved in conflict on second side',
      }),
    ),
    secondSideCommanders: t.Optional(
      t.Array(CharacterBaseSchema, {
        description: 'Commanders involved in conflict on second side',
      }),
    ),
  },
  { description: 'Base conflict, returned in search results' },
)

export const ConflictHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Conflict unique ID' }),
    name: t.String({ description: 'Conflict name' }),
  },
  { description: 'Header conflict, embedded in other objects' },
)

export const ConflictBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    conflicts: t.Optional(
      t.Array(ConflictBaseSchema, { description: 'List of conflicts matching given criteria' }),
    ),
  },
  { description: 'Response object for conflicts search' },
)

export const ConflictFullResponseSchema = t.Object(
  { conflict: t.Optional(ConflictFullSchema) },
  { description: 'Response object for single conflict query' },
)

export const ContentLanguageSchema = t.Object(
  {
    uid: t.Optional(t.String({ description: 'Language unique ID' })),
    name: t.Optional(t.String({ description: 'Language name' })),
    iso6391Code: t.Optional(t.String({ description: 'ISO 639-1 code' })),
  },
  { description: 'Rating of video release, etc.' },
)

export const ContentRatingSystemSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Content rating system', default: undefined },
)

export const ContentRatingSchema = t.Object(
  {
    uid: t.Optional(t.String({ description: 'Rating unique ID' })),
    contentRatingSystem: t.Optional(ContentRatingSystemSchema),
    rating: t.Optional(t.String({ description: 'Rating within specified content rating system' })),
  },
  { description: 'Rating of video release, etc.' },
)

export const CountrySchema = t.Object(
  {
    uid: t.Optional(t.String({ description: 'Country unique ID' })),
    name: t.Optional(t.String({ description: 'Country name' })),
    iso31661Alpha2Code: t.Optional(t.String({ description: 'ISO 3166-1 alpha-2 code' })),
  },
  { description: 'Real-world country' },
)

export const ElementHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Element unique ID' }),
    name: t.String({ description: 'Element name' }),
  },
  { description: 'Header element, embedded in other objects' },
)

export const ElementBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Element unique ID' }),
    name: t.String({ description: 'Element name' }),
    symbol: t.Optional(t.String({ description: 'Element symbol' })),
    atomicNumber: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Element atomic number' }),
    ),
    atomicWeight: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Element atomic weight' }),
    ),
    transuranium: t.Optional(t.Boolean({ description: "Whether it's a transuranium" })),
    gammaSeries: t.Optional(t.Boolean({ description: 'Whether it belongs to Gamma series' })),
    hypersonicSeries: t.Optional(
      t.Boolean({ description: 'Whether it belongs to Hypersonic series' }),
    ),
    megaSeries: t.Optional(t.Boolean({ description: 'Whether it belongs to Mega series' })),
    omegaSeries: t.Optional(t.Boolean({ description: 'Whether it belongs to Omega series' })),
    transonicSeries: t.Optional(
      t.Boolean({ description: 'Whether it belongs to Transonic series' }),
    ),
    worldSeries: t.Optional(t.Boolean({ description: 'Whether it belongs to World series' })),
  },
  { description: 'Base element, returned in search results' },
)

export const ElementFullSchema = t.Object(
  {
    uid: t.String({ description: 'Element unique ID' }),
    name: t.String({ description: 'Element name' }),
    symbol: t.Optional(t.String({ description: 'Element symbol' })),
    atomicNumber: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Element atomic number' }),
    ),
    atomicWeight: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Element atomic weight' }),
    ),
    transuranium: t.Optional(t.Boolean({ description: "Whether it's a transuranium" })),
    gammaSeries: t.Optional(t.Boolean({ description: 'Whether it belongs to Gamma series' })),
    hypersonicSeries: t.Optional(
      t.Boolean({ description: 'Whether it belongs to Hypersonic series' }),
    ),
    megaSeries: t.Optional(t.Boolean({ description: 'Whether it belongs to Mega series' })),
    omegaSeries: t.Optional(t.Boolean({ description: 'Whether it belongs to Omega series' })),
    transonicSeries: t.Optional(
      t.Boolean({ description: 'Whether it belongs to Transonic series' }),
    ),
    worldSeries: t.Optional(t.Boolean({ description: 'Whether it belongs to World series' })),
  },
  { description: 'Full element, returned when queried using UID' },
)

export const ElementBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    elements: t.Optional(
      t.Array(ElementBaseSchema, { description: 'List of elements matching given criteria' }),
    ),
  },
  { description: 'Response object for elements search' },
)

export const ElementFullResponseSchema = t.Object(
  { element: t.Optional(ElementFullSchema) },
  { description: 'Response object for single element query' },
)

export const EpisodeHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Episode unique ID' }),
    title: t.String({ description: 'Episode title' }),
  },
  { description: 'Header episode, embedded in other objects' },
)

export const SeriesBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Series unique ID' }),
    title: t.String({ description: 'Series title' }),
    abbreviation: t.String({ description: 'Series abbreviation' }),
    productionStartYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year the series production started' }),
    ),
    productionEndYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year the series production ended' }),
    ),
    originalRunStartDate: t.Optional(
      t.Date({ description: 'Date the series originally ran from' }),
    ),
    originalRunEndDate: t.Optional(t.Date({ description: 'Date the series originally ran to' })),
    seasonsCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of seasons' }),
    ),
    episodesCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of episodes' }),
    ),
    featureLengthEpisodesCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of feature length episodes' }),
    ),
    productionCompany: t.Optional(CompanyHeaderSchema),
    originalBroadcaster: t.Optional(CompanyHeaderSchema),
  },
  { description: 'Base series, returned in search results' },
)

export const SeasonBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Season unique ID' }),
    title: t.String({ description: 'Season title' }),
    series: t.Optional(SeriesHeaderSchema),
    seasonNumber: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Season number in series' }),
    ),
    numberOfEpisodes: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of episodes in this season' }),
    ),
  },
  { description: 'Base season, returned in search results' },
)

export const EpisodeFullSchema = t.Object(
  {
    uid: t.String({ description: 'Episode unique ID' }),
    title: t.String({ description: 'Episode title' }),
    titleGerman: t.Optional(t.String({ description: 'Episode title in German' })),
    titleItalian: t.Optional(t.String({ description: 'Episode title in Italian' })),
    titleJapanese: t.Optional(t.String({ description: 'Episode title in Japanese' })),
    series: t.Optional(SeriesBaseSchema),
    season: t.Optional(SeasonBaseSchema),
    seasonNumber: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Season number' }),
    ),
    episodeNumber: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Episode number in season' }),
    ),
    productionSerialNumber: t.Optional(t.String({ description: 'Production serial number' })),
    featureLength: t.Optional(t.Boolean({ description: "Whether it's a feature length episode" })),
    stardateFrom: t.Optional(
      t.Number({ format: 'float', description: 'Starting stardate of episode story' }),
    ),
    stardateTo: t.Optional(
      t.Number({ format: 'float', description: 'Ending stardate of episode story' }),
    ),
    yearFrom: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Starting year of episode story' }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of episode story' }),
    ),
    usAirDate: t.Optional(
      t.Date({ description: 'Date the episode was first aired in the United States' }),
    ),
    finalScriptDate: t.Optional(t.Date({ description: 'Date the episode script was completed' })),
    writers: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Writers involved in the episode' }),
    ),
    teleplayAuthors: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Teleplay authors involved in the episode' }),
    ),
    storyAuthors: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Story authors involved in the episode' }),
    ),
    directors: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Directors authors involved in the episode' }),
    ),
    performers: t.Optional(
      t.Array(PerformerBaseSchema, { description: 'Performers appearing in the episode' }),
    ),
    stuntPerformers: t.Optional(
      t.Array(PerformerBaseSchema, { description: 'Stunt performers appearing in the episode' }),
    ),
    standInPerformers: t.Optional(
      t.Array(PerformerBaseSchema, { description: 'Stand-in performers appearing in the episode' }),
    ),
    characters: t.Optional(
      t.Array(CharacterBaseSchema, { description: 'Characters appearing in the episode' }),
    ),
  },
  { description: 'Full episode, returned when queried using UID' },
)

export const EpisodeBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    episodes: t.Optional(
      t.Array(EpisodeBaseSchema, { description: 'List of episodes matching given criteria' }),
    ),
  },
  { description: 'Response object for episodes search' },
)

export const EpisodeFullResponseSchema = t.Object(
  { episode: t.Optional(EpisodeFullSchema) },
  { description: 'Response object for single episode query' },
)

export const ErrorSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'Error code' })),
    message: t.Optional(t.String({ description: 'Error message' })),
  },
  { description: 'Error object' },
)

export const FoodHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Food unique ID' }),
    name: t.String({ description: 'Food name' }),
  },
  { description: 'Header food, embedded in other objects' },
)

export const FoodBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Food unique ID' }),
    name: t.String({ description: 'Food name' }),
    earthlyOrigin: t.Optional(t.Boolean({ description: "Whether it's of earthly origin" })),
    dessert: t.Optional(t.Boolean({ description: "Whether it's a dessert" })),
    fruit: t.Optional(t.Boolean({ description: "Whether it's a fruit" })),
    herbOrSpice: t.Optional(t.Boolean({ description: "Whether it's a herb or a spice" })),
    sauce: t.Optional(t.Boolean({ description: "Whether it's a sauce" })),
    soup: t.Optional(t.Boolean({ description: "Whether it's a soup" })),
    beverage: t.Optional(t.Boolean({ description: "Whether it's a beverage" })),
    alcoholicBeverage: t.Optional(t.Boolean({ description: "Whether it's an alcoholic beverage" })),
    juice: t.Optional(t.Boolean({ description: "Whether it's a juice" })),
    tea: t.Optional(t.Boolean({ description: "Whether it's a tea" })),
  },
  { description: 'Base food, returned in search results' },
)

export const FoodFullSchema = t.Object(
  {
    uid: t.String({ description: 'Food unique ID' }),
    name: t.String({ description: 'Food name' }),
    earthlyOrigin: t.Optional(t.Boolean({ description: "Whether it's of earthly origin" })),
    dessert: t.Optional(t.Boolean({ description: "Whether it's a dessert" })),
    fruit: t.Optional(t.Boolean({ description: "Whether it's a fruit" })),
    herbOrSpice: t.Optional(t.Boolean({ description: "Whether it's an herb or a spice" })),
    sauce: t.Optional(t.Boolean({ description: "Whether it's a sauce" })),
    soup: t.Optional(t.Boolean({ description: "Whether it's a soup" })),
    beverage: t.Optional(t.Boolean({ description: "Whether it's a beverage" })),
    alcoholicBeverage: t.Optional(t.Boolean({ description: "Whether it's an alcoholic beverage" })),
    juice: t.Optional(t.Boolean({ description: "Whether it's a juice" })),
    tea: t.Optional(t.Boolean({ description: "Whether it's a tea" })),
  },
  { description: 'Full food, returned when queried using UID' },
)

export const FoodBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    foods: t.Optional(
      t.Array(FoodBaseSchema, { description: 'List of foods matching given criteria' }),
    ),
  },
  { description: 'Response object for foods search' },
)

export const FoodFullResponseSchema = t.Object(
  { food: t.Optional(FoodFullSchema) },
  { description: 'Response object for single food query' },
)

export const GenreSchema = t.Object(
  {
    uid: t.Optional(t.String({ description: 'Genre unique ID' })),
    name: t.Optional(t.String({ description: 'Genre name' })),
  },
  { description: 'Genre of video games' },
)

export const LiteratureHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Literature unique ID' }),
    title: t.String({ description: 'Literature title' }),
  },
  { description: 'Header literature, embedded in other objects' },
)

export const LiteratureBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Literature unique ID' }),
    title: t.String({ description: 'Literature title' }),
    earthlyOrigin: t.Optional(t.Boolean({ description: "Whether it's of earthly origin" })),
    shakespeareanWork: t.Optional(t.Boolean({ description: "Whether it's a Shakespearean work" })),
    report: t.Optional(t.Boolean({ description: "Whether it's a report" })),
    scientificLiterature: t.Optional(
      t.Boolean({ description: "Whether it's a scientific literature" }),
    ),
    technicalManual: t.Optional(t.Boolean({ description: "Whether it's a technical manual" })),
    religiousLiterature: t.Optional(
      t.Boolean({ description: "Whether it's a religious literature" }),
    ),
  },
  { description: 'Base literature, returned in search results' },
)

export const LiteratureFullSchema = t.Object(
  {
    uid: t.String({ description: 'Literature unique ID' }),
    title: t.String({ description: 'Literature title' }),
    earthlyOrigin: t.Optional(t.Boolean({ description: "Whether it's of earthly origin" })),
    shakespeareanWork: t.Optional(t.Boolean({ description: "Whether it's a Shakespearean work" })),
    report: t.Optional(t.Boolean({ description: "Whether it's a report" })),
    scientificLiterature: t.Optional(
      t.Boolean({ description: "Whether it's a scientific literature" }),
    ),
    technicalManual: t.Optional(t.Boolean({ description: "Whether it's a technical manual" })),
    religiousLiterature: t.Optional(
      t.Boolean({ description: "Whether it's a religious literature" }),
    ),
  },
  { description: 'Full literature, returned when queried using UID' },
)

export const LiteratureBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    literature: t.Optional(
      t.Array(LiteratureBaseSchema, { description: 'List of literature matching given criteria' }),
    ),
  },
  { description: 'Response object for literature search' },
)

export const LiteratureFullResponseSchema = t.Object(
  { literature: t.Optional(LiteratureFullSchema) },
  { description: 'Response object for single literature query' },
)

export const LocationHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Location unique ID' }),
    name: t.String({ description: 'Location name' }),
  },
  { description: 'Header location, embedded in other objects' },
)

export const LocationFullSchema = t.Object(
  {
    uid: t.String({ description: 'Location unique ID' }),
    name: t.String({ description: 'Location name' }),
    earthlyLocation: t.Optional(t.Boolean({ description: "Whether it's an earthly location" })),
    fictionalLocation: t.Optional(t.Boolean({ description: "Whether it's a fictional location" })),
    religiousLocation: t.Optional(t.Boolean({ description: "Whether it's a religious location" })),
    geographicalLocation: t.Optional(
      t.Boolean({ description: "Whether it's a geographical location" }),
    ),
    bodyOfWater: t.Optional(t.Boolean({ description: "Whether it's a body of water" })),
    country: t.Optional(t.Boolean({ description: "Whether it's a country" })),
    subnationalEntity: t.Optional(t.Boolean({ description: "Whether it's a subnational entity" })),
    settlement: t.Optional(t.Boolean({ description: "Whether it's a settlement" })),
    usSettlement: t.Optional(t.Boolean({ description: "Whether it's a US settlement" })),
    bajoranSettlement: t.Optional(t.Boolean({ description: "Whether it's a Bajoran settlement" })),
    colony: t.Optional(t.Boolean({ description: "Whether it's a colony" })),
    landform: t.Optional(t.Boolean({ description: "Whether it's a landform" })),
    landmark: t.Optional(t.Boolean({ description: "Whether it's a landmark" })),
    road: t.Optional(t.Boolean({ description: "Whether it's a road" })),
    structure: t.Optional(t.Boolean({ description: "Whether it's a structure" })),
    shipyard: t.Optional(t.Boolean({ description: "Whether it's a shipyard" })),
    buildingInterior: t.Optional(t.Boolean({ description: "Whether it's a building interior" })),
    establishment: t.Optional(t.Boolean({ description: "Whether it's a establishment" })),
    medicalEstablishment: t.Optional(
      t.Boolean({ description: "Whether it's a medical establishment" }),
    ),
    ds9Establishment: t.Optional(t.Boolean({ description: "Whether it's a DS9 establishment" })),
    school: t.Optional(t.Boolean({ description: "Whether it's a school" })),
    mirror: t.Optional(t.Boolean({ description: 'Whether this location is from mirror universe' })),
    alternateReality: t.Optional(
      t.Boolean({ description: 'Whether this location is from alternate reality' }),
    ),
  },
  { description: 'Full location, returned when queried using UID' },
)

export const LocationBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    locations: t.Optional(
      t.Array(LocationBaseSchema, { description: 'List of locations matching given criteria' }),
    ),
  },
  { description: 'Response object for locations search' },
)

export const LocationFullResponseSchema = t.Object(
  { location: t.Optional(LocationFullSchema) },
  { description: 'Response object for single location query' },
)

export const MagazineHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Magazine unique ID' }),
    title: t.String({ description: 'Magazine title' }),
  },
  { description: 'Header magazine, embedded in other objects' },
)

export const MagazineBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Magazine unique ID' }),
    title: t.String({ description: 'Magazine title' }),
    publishedYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year the magazine was published' }),
    ),
    publishedMonth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Month the magazine was published' }),
    ),
    publishedDay: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Day the magazine was published' }),
    ),
    coverYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cover publication year' }),
    ),
    coverMonth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cover publication month' }),
    ),
    coverDay: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cover publication day' }),
    ),
    numberOfPages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of pages' }),
    ),
    issueNumber: t.Optional(t.String({ description: 'Magazine issue number' })),
  },
  { description: 'Base magazine, returned in search results' },
)

export const MagazineSeriesBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Magazine series unique ID' }),
    title: t.String({ description: 'Magazine series title' }),
    publishedYearFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year from which the magazine series was published',
      }),
    ),
    publishedMonthFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month from which the magazine series was published',
      }),
    ),
    publishedYearTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year to which the magazine series was published',
      }),
    ),
    publishedMonthTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month to which the magazine series was published',
      }),
    ),
    numberOfIssues: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of issues' }),
    ),
  },
  { description: 'Base magazine series, returned in search results' },
)

export const MagazineFullSchema = t.Object(
  {
    uid: t.String({ description: 'Magazine unique ID' }),
    title: t.String({ description: 'Magazine title' }),
    publishedYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year the magazine was published' }),
    ),
    publishedMonth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Month the magazine was published' }),
    ),
    publishedDay: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Day the magazine was published' }),
    ),
    coverYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cover publication year' }),
    ),
    coverMonth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cover publication month' }),
    ),
    coverDay: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cover publication day' }),
    ),
    numberOfPages: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of pages' }),
    ),
    issueNumber: t.Optional(t.String({ description: 'Magazine issue number' })),
    magazineSeries: t.Optional(
      t.Array(MagazineSeriesBaseSchema, {
        description: 'Magazine series this magazine is included in',
      }),
    ),
    editors: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Editors involved in the magazine' }),
    ),
    publishers: t.Optional(t.Array(CompanyBaseSchema, { description: 'Magazine publishers' })),
  },
  { description: 'Full magazine, returned when queried using UID' },
)

export const MagazineBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    magazines: t.Optional(
      t.Array(MagazineBaseSchema, { description: 'List of magazines matching given criteria' }),
    ),
  },
  { description: 'Response object for magazine search' },
)

export const MagazineFullResponseSchema = t.Object(
  { magazine: t.Optional(MagazineFullSchema) },
  { description: 'Response object for single magazine query' },
)

export const MagazineSeriesHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Magazine series unique ID' }),
    title: t.String({ description: 'Magazine series title' }),
  },
  { description: 'Header book series, embedded in other objects' },
)

export const MagazineSeriesFullSchema = t.Object(
  {
    uid: t.String({ description: 'Magazine series unique ID' }),
    title: t.String({ description: 'Magazine series title' }),
    publishedYearFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year from which the magazine series was published',
      }),
    ),
    publishedMonthFrom: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month from which the magazine series was published',
      }),
    ),
    publishedYearTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Year to which the magazine series was published',
      }),
    ),
    publishedMonthTo: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Month to which the magazine series was published',
      }),
    ),
    numberOfIssues: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of issues' }),
    ),
    publishers: t.Optional(
      t.Array(CompanyBaseSchema, { description: 'Companies that published this magazine series' }),
    ),
    editors: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Editors involved in the magazine series' }),
    ),
    magazines: t.Optional(
      t.Array(MagazineBaseSchema, { description: 'Magazines included in this magazine series' }),
    ),
  },
  { description: 'Full magazine series, returned when queried using UID' },
)

export const MagazineSeriesBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    magazineSeries: t.Optional(
      t.Array(MagazineSeriesBaseSchema, {
        description: 'List of magazine series matching given criteria',
      }),
    ),
  },
  { description: 'Response object for magazine series search' },
)

export const MagazineSeriesFullResponseSchema = t.Object(
  { magazineSeries: t.Optional(MagazineSeriesFullSchema) },
  { description: 'Response object for single magazine series query' },
)

export const MaterialHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Material unique ID' }),
    name: t.String({ description: 'Material name' }),
  },
  { description: 'Header material, embedded in other objects' },
)

export const MaterialBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Material unique ID' }),
    name: t.String({ description: 'Material name' }),
    chemicalCompound: t.Optional(t.Boolean({ description: "Whether it's a chemical compound" })),
    biochemicalCompound: t.Optional(
      t.Boolean({ description: "Whether it's a biochemical compound" }),
    ),
    drug: t.Optional(t.Boolean({ description: "Whether it's a drug" })),
    poisonousSubstance: t.Optional(
      t.Boolean({ description: "Whether it's a poisonous substance" }),
    ),
    explosive: t.Optional(t.Boolean({ description: "Whether it's an explosive" })),
    gemstone: t.Optional(t.Boolean({ description: "Whether it's a gemstone" })),
    alloyOrComposite: t.Optional(
      t.Boolean({ description: "Whether it's an alloy or a composite" }),
    ),
    fuel: t.Optional(t.Boolean({ description: "Whether it's a fuel" })),
    mineral: t.Optional(t.Boolean({ description: "Whether it's a mineral" })),
    preciousMaterial: t.Optional(t.Boolean({ description: "Whether it's a precious material" })),
  },
  { description: 'Base material, returned in search results' },
)

export const MaterialFullSchema = t.Object(
  {
    uid: t.String({ description: 'Material unique ID' }),
    name: t.String({ description: 'Material name' }),
    chemicalCompound: t.Optional(t.Boolean({ description: "Whether it's a chemical compound" })),
    biochemicalCompound: t.Optional(
      t.Boolean({ description: "Whether it's a biochemical compound" }),
    ),
    drug: t.Optional(t.Boolean({ description: "Whether it's a drug" })),
    poisonousSubstance: t.Optional(
      t.Boolean({ description: "Whether it's a poisonous substance" }),
    ),
    explosive: t.Optional(t.Boolean({ description: "Whether it's an explosive" })),
    gemstone: t.Optional(t.Boolean({ description: "Whether it's a gemstone" })),
    alloyOrComposite: t.Optional(
      t.Boolean({ description: "Whether it's an alloy or a composite" }),
    ),
    fuel: t.Optional(t.Boolean({ description: "Whether it's a fuel" })),
    mineral: t.Optional(t.Boolean({ description: "Whether it's a mineral" })),
    preciousMaterial: t.Optional(t.Boolean({ description: "Whether it's a precious material" })),
  },
  { description: 'Full material, returned when queried using UID' },
)

export const MaterialBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    materials: t.Optional(
      t.Array(MaterialBaseSchema, { description: 'List of materials matching given criteria' }),
    ),
  },
  { description: 'Response object for materials search' },
)

export const MaterialFullResponseSchema = t.Object(
  { material: t.Optional(MaterialFullSchema) },
  { description: 'Response object for single material query' },
)

export const MedicalConditionHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Medical condition unique ID' }),
    name: t.String({ description: 'Medical condition name' }),
  },
  { description: 'Header medical condition, embedded in other objects' },
)

export const MedicalConditionBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Medical condition unique ID' }),
    name: t.String({ description: 'Medical condition name' }),
    psychologicalCondition: t.Optional(
      t.Boolean({ description: "Whether it's a psychological condition" }),
    ),
  },
  { description: 'Base medical condition, returned in search results' },
)

export const MedicalConditionFullSchema = t.Object(
  {
    uid: t.String({ description: 'Medical condition unique ID' }),
    name: t.String({ description: 'Medical condition name' }),
    psychologicalCondition: t.Optional(
      t.Boolean({ description: "Whether it's a psychological condition" }),
    ),
  },
  { description: 'Full medical condition, returned when queried using UID' },
)

export const MedicalConditionBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    medicalConditions: t.Optional(
      t.Array(MedicalConditionBaseSchema, {
        description: 'List of medical conditions matching given criteria',
      }),
    ),
  },
  { description: 'Response object for medical conditions search' },
)

export const MedicalConditionFullResponseSchema = t.Object(
  { medicalCondition: t.Optional(MedicalConditionFullSchema) },
  { description: 'Response object for single medical condition query' },
)

export const MovieHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Movie unique ID' }),
    title: t.String({ description: 'Movie title' }),
  },
  { description: 'Header movie, embedded in other objects' },
)

export const MovieFullSchema = t.Object(
  {
    uid: t.String({ description: 'Movie unique ID' }),
    title: t.String({ description: 'Movie title' }),
    mainDirector: t.Optional(StaffBaseSchema),
    titleBulgarian: t.Optional(t.String({ description: 'Movie title in Bulgarian' })),
    titleCatalan: t.Optional(t.String({ description: 'Movie title in Catalan' })),
    titleChineseTraditional: t.Optional(
      t.String({ description: 'Movie title in Chinese traditional' }),
    ),
    titleGerman: t.Optional(t.String({ description: 'Movie title in German' })),
    titleItalian: t.Optional(t.String({ description: 'Movie title in Italian' })),
    titleJapanese: t.Optional(t.String({ description: 'Movie title in Japanese' })),
    titlePolish: t.Optional(t.String({ description: 'Movie title in Polish' })),
    titleRussian: t.Optional(t.String({ description: 'Movie title in Russian' })),
    titleSerbian: t.Optional(t.String({ description: 'Movie title in Serbian' })),
    titleSpanish: t.Optional(t.String({ description: 'Movie title in Spanish' })),
    stardateFrom: t.Optional(
      t.Number({ format: 'float', description: 'Starting stardate of movie story' }),
    ),
    stardateTo: t.Optional(
      t.Number({ format: 'float', description: 'Ending stardate of movie story' }),
    ),
    yearFrom: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Starting year of movie story' }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of movie story' }),
    ),
    usReleaseDate: t.Optional(
      t.Date({ description: 'Date the movie was first released in the United States' }),
    ),
    writers: t.Optional(t.Array(StaffBaseSchema, { description: 'Writers involved in the movie' })),
    screenplayAuthors: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Screenplay authors involved in the movie' }),
    ),
    storyAuthors: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Story authors authors involved in the movie' }),
    ),
    directors: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Directors authors involved in the movie' }),
    ),
    producers: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Producers authors involved in the movie' }),
    ),
    staff: t.Optional(
      t.Array(StaffBaseSchema, { description: 'Other staff involved in the movie' }),
    ),
    performers: t.Optional(
      t.Array(PerformerBaseSchema, { description: 'Performers appearing in the movie' }),
    ),
    stuntPerformers: t.Optional(
      t.Array(PerformerBaseSchema, { description: 'Stunt performers appearing in the movie' }),
    ),
    standInPerformers: t.Optional(
      t.Array(PerformerBaseSchema, { description: 'Stand-in performers appearing in the movie' }),
    ),
    characters: t.Optional(
      t.Array(CharacterBaseSchema, { description: 'Characters appearing in the movie' }),
    ),
  },
  { description: 'Full movie, returned when queried using UID' },
)

export const MovieBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    movies: t.Optional(
      t.Array(MovieBaseSchema, { description: 'List of movies matching given criteria' }),
    ),
  },
  { description: 'Response object for movies search' },
)

export const MovieFullResponseSchema = t.Object(
  { movie: t.Optional(MovieFullSchema) },
  { description: 'Response object for single movie query' },
)

export const OccupationHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Occupation unique ID' }),
    name: t.String({ description: 'Occupation name' }),
  },
  { description: 'Header occupation, embedded in other objects' },
)

export const OccupationFullSchema = t.Object(
  {
    uid: t.String({ description: 'Occupation unique ID' }),
    name: t.String({ description: 'Occupation name' }),
    legalOccupation: t.Optional(t.Boolean({ description: "Whether it's a legal occupation" })),
    medicalOccupation: t.Optional(t.Boolean({ description: "Whether it's a medical occupation" })),
    scientificOccupation: t.Optional(
      t.Boolean({ description: "Whether it's a scientific occupation" }),
    ),
    characters: t.Optional(
      t.Array(CharacterBaseSchema, { description: 'Characters with this occupation' }),
    ),
  },
  { description: 'Full occupation, returned when queried using UID' },
)

export const OccupationBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    occupations: t.Optional(
      t.Array(OccupationBaseSchema, { description: 'List of occupations matching given criteria' }),
    ),
  },
  { description: 'Response object for occupations search' },
)

export const OccupationFullResponseSchema = t.Object(
  { occupation: t.Optional(OccupationFullSchema) },
  { description: 'Response object for single occupation query' },
)

export const OrganizationHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Organization unique ID' }),
    name: t.String({ description: 'Organization name' }),
  },
  { description: 'Header organization, embedded in other objects' },
)

export const OrganizationFullSchema = t.Object(
  {
    uid: t.String({ description: 'Organization unique ID' }),
    name: t.String({ description: 'Organization name' }),
    government: t.Optional(t.Boolean({ description: "Whether it's a government" })),
    intergovernmentalOrganization: t.Optional(
      t.Boolean({ description: "Whether it's an intergovernmental organization" }),
    ),
    researchOrganization: t.Optional(
      t.Boolean({ description: "Whether it's a research organization" }),
    ),
    sportOrganization: t.Optional(t.Boolean({ description: "Whether it's a sport organization" })),
    medicalOrganization: t.Optional(
      t.Boolean({ description: "Whether it's a medical organization" }),
    ),
    militaryOrganization: t.Optional(
      t.Boolean({ description: "Whether it's a military organization" }),
    ),
    militaryUnit: t.Optional(t.Boolean({ description: "Whether it's a military unit" })),
    governmentAgency: t.Optional(t.Boolean({ description: "Whether it's a government agency" })),
    lawEnforcementAgency: t.Optional(
      t.Boolean({ description: "Whether it's a law enforcement agency" }),
    ),
    prisonOrPenalColony: t.Optional(
      t.Boolean({ description: "Whether it's a prison or penal colony" }),
    ),
    mirror: t.Optional(
      t.Boolean({ description: 'Whether this organization is from mirror universe' }),
    ),
    alternateReality: t.Optional(
      t.Boolean({ description: 'Whether this organization is from alternate reality' }),
    ),
    characters: t.Optional(
      t.Array(CharacterBaseSchema, { description: 'Characters belonging to this organization' }),
    ),
  },
  { description: 'Full organization, returned when queried using UID' },
)

export const OrganizationBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    organizations: t.Optional(
      t.Array(OrganizationBaseSchema, {
        description: 'List of organizations matching given criteria',
      }),
    ),
  },
  { description: 'Response object for organizations search' },
)

export const OrganizationFullResponseSchema = t.Object(
  { organization: t.Optional(OrganizationFullSchema) },
  { description: 'Response object for single organization query' },
)

export const PerformerHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Performer unique ID' }),
    name: t.String({ description: 'Performer name' }),
  },
  { description: 'Header performer, embedded in other objects' },
)

export const PerformerFullSchema = t.Object(
  {
    uid: t.String({ description: 'Performer unique ID' }),
    name: t.String({ description: 'Performer name' }),
    birthName: t.Optional(t.String({ description: 'Performer birth name' })),
    gender: t.Optional(GenderSchema),
    dateOfBirth: t.Optional(t.Date({ description: 'Date the performer was born' })),
    placeOfBirth: t.Optional(t.String({ description: 'Place the performer was born' })),
    dateOfDeath: t.Optional(t.Date({ description: 'Date the performer died' })),
    placeOfDeath: t.Optional(t.String({ description: 'Place the performer died' })),
    animalPerformer: t.Optional(t.Boolean({ description: "Whether it's an animal performer" })),
    disPerformer: t.Optional(
      t.Boolean({ description: "Whether it's a performer that appeared in Star Trek: Discovery" }),
    ),
    ds9Performer: t.Optional(
      t.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: Deep Space Nine",
      }),
    ),
    entPerformer: t.Optional(
      t.Boolean({ description: "Whether it's a performer that appeared in Star Trek: Enterprise" }),
    ),
    filmPerformer: t.Optional(
      t.Boolean({ description: "Whether it's a performer that appeared in a Star Trek movie" }),
    ),
    standInPerformer: t.Optional(t.Boolean({ description: "Whether it's a stand-in performer" })),
    stuntPerformer: t.Optional(t.Boolean({ description: "Whether it's a stunt performer" })),
    tasPerformer: t.Optional(
      t.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: The Animated Series",
      }),
    ),
    tngPerformer: t.Optional(
      t.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: The Next Generation",
      }),
    ),
    tosPerformer: t.Optional(
      t.Boolean({
        description: "Whether it's a performer that appeared in Star Trek: The Original Series",
      }),
    ),
    videoGamePerformer: t.Optional(
      t.Boolean({ description: "Whether it's a video game performer" }),
    ),
    voicePerformer: t.Optional(t.Boolean({ description: "Whether it's a voice performer" })),
    voyPerformer: t.Optional(
      t.Boolean({ description: "Whether it's a performer that appeared in Star Trek: Voyager" }),
    ),
    episodesPerformances: t.Optional(
      t.Array(EpisodeBaseSchema, {
        description: 'Episodes in which this person appeared as a performer',
      }),
    ),
    episodesStuntPerformances: t.Optional(
      t.Array(EpisodeBaseSchema, {
        description: 'Episodes in which this person appeared as a stunt performer',
      }),
    ),
    episodesStandInPerformances: t.Optional(
      t.Array(EpisodeBaseSchema, {
        description: 'Episodes in which this person appeared as a stand-in performer',
      }),
    ),
    moviesPerformances: t.Optional(
      t.Array(MovieBaseSchema, {
        description: 'Movies in which this person appeared as a performer',
      }),
    ),
    moviesStuntPerformances: t.Optional(
      t.Array(MovieBaseSchema, {
        description: 'Movies in which this person appeared as a stunt performer',
      }),
    ),
    moviesStandInPerformances: t.Optional(
      t.Array(MovieBaseSchema, {
        description: 'Movies in which this person appeared as a stand-in performer',
      }),
    ),
    characters: t.Optional(
      t.Array(CharacterBaseSchema, { description: 'Characters played by this performer' }),
    ),
  },
  { description: 'Full performer, returned when queried using UID' },
)

export const PerformerBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    performers: t.Optional(
      t.Array(PerformerBaseSchema, { description: 'List of performers matching given criteria' }),
    ),
  },
  { description: 'Response object for performers search' },
)

export const PerformerFullResponseSchema = t.Object(
  { performer: t.Optional(PerformerFullSchema) },
  { description: 'Response object for single performer query' },
)

export const PlatformSchema = t.Object(
  {
    uid: t.Optional(t.String({ description: 'Platform unique ID' })),
    name: t.Optional(t.String({ description: 'Platform name' })),
  },
  { description: 'Platform of video games' },
)

export const ProductionRunUnitSchema = t.UnionEnum(['BOX', 'SET'], {
  description: 'Production run unit',
  default: undefined,
})

export const SeasonFullSchema = t.Object(
  {
    uid: t.String({ description: 'Season unique ID' }),
    title: t.String({ description: 'Season title' }),
    series: t.Optional(SeriesBaseSchema),
    seasonNumber: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Season number in series' }),
    ),
    numberOfEpisodes: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of episodes in this season' }),
    ),
    episodes: t.Optional(t.Array(EpisodeBaseSchema, { description: 'Episodes in this season' })),
  },
  { description: 'Full location, returned when queried using UID' },
)

export const SeasonBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    seasons: t.Optional(
      t.Array(SeasonBaseSchema, { description: 'List of seasons matching given criteria' }),
    ),
  },
  { description: 'Response object for seasons search' },
)

export const SeasonFullResponseSchema = t.Object(
  { season: t.Optional(SeasonFullSchema) },
  { description: 'Response object for single season query' },
)

export const SeriesFullSchema = t.Object(
  {
    uid: t.String({ description: 'Series unique ID' }),
    title: t.String({ description: 'Series title' }),
    abbreviation: t.String({ description: 'Series abbreviation' }),
    productionStartYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year the series production started' }),
    ),
    productionEndYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Year the series production ended' }),
    ),
    originalRunStartDate: t.Optional(
      t.Date({ description: 'Date the series originally ran from' }),
    ),
    originalRunEndDate: t.Optional(t.Date({ description: 'Date the series originally ran to' })),
    seasonsCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of seasons' }),
    ),
    episodesCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of episodes' }),
    ),
    featureLengthEpisodesCount: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of feature length episodes' }),
    ),
    productionCompany: t.Optional(CompanyBaseSchema),
    originalBroadcaster: t.Optional(CompanyBaseSchema),
    episodes: t.Optional(t.Array(EpisodeBaseSchema, { description: 'Episodes in the series' })),
    seasons: t.Optional(t.Array(SeasonBaseSchema, { description: 'Seasons in the series' })),
  },
  { description: 'Full series, returned when queried using UID' },
)

export const SeriesBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    series: t.Optional(
      t.Array(SeriesBaseSchema, { description: 'List of series matching given criteria' }),
    ),
  },
  { description: 'Response object for series search' },
)

export const SeriesFullResponseSchema = t.Object(
  { series: t.Optional(SeriesFullSchema) },
  { description: 'Response object for single series query' },
)

export const SoundtrackHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Soundtrack unique ID' }),
    title: t.String({ description: 'Soundtrack title' }),
  },
  { description: 'Header soundtrack, embedded in other objects' },
)

export const SoundtrackBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Soundtrack unique ID' }),
    title: t.String({ description: 'Soundtrack title' }),
    releaseDate: t.Optional(t.Date({ description: 'Release date' })),
    length: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Length, in seconds' })),
  },
  { description: 'Base soundtrack, returned in search results' },
)

export const SoundtrackFullSchema = t.Object(
  {
    uid: t.String({ description: 'Soundtrack unique ID' }),
    title: t.String({ description: 'Soundtrack title' }),
    releaseDate: t.Optional(t.Date({ description: 'Release date' })),
    length: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Length, in seconds' })),
    labels: t.Optional(
      t.Array(CompanyBaseSchema, { description: 'Labels this soundtrack was relesed by' }),
    ),
    composers: t.Optional(t.Array(StaffBaseSchema, { description: 'Composers' })),
    contributors: t.Optional(
      t.Array(StaffBaseSchema, {
        description: 'Other musicians that contributed to this soundtrack',
      }),
    ),
    orchestrators: t.Optional(t.Array(StaffBaseSchema, { description: 'Orchestrators' })),
    references: t.Optional(t.Array(ReferenceSchema, { description: 'References' })),
  },
  { description: 'Full soundtrack, returned when queried using UID' },
)

export const SoundtrackBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    soundtracks: t.Optional(
      t.Array(SoundtrackBaseSchema, { description: 'List of soundtracks matching given criteria' }),
    ),
  },
  { description: 'Response object for soundtracks search' },
)

export const SoundtrackFullResponseSchema = t.Object(
  { soundtrack: t.Optional(SoundtrackFullSchema) },
  { description: 'Response object for single soundtrack query' },
)

export const SpacecraftHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Spacecraft unique ID' }),
    name: t.String({ description: 'Spacecraft name' }),
  },
  { description: 'Header spacecraft, embedded in other objects' },
)

export const SpacecraftClassHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Spacecraft class unique ID' }),
    name: t.String({ description: 'Spacecraft class name' }),
  },
  { description: 'Header spacecraft class, embedded in other objects' },
)

export const SpacecraftBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Spacecraft unique ID' }),
    name: t.String({ description: 'Spacecraft name' }),
    registry: t.Optional(t.String({ description: 'Spacecraft registry' })),
    status: t.Optional(
      t.String({
        description:
          'Status of a spacecraft (in prime reality, if spacecraft was in more than one realities)',
      }),
    ),
    dateStatus: t.Optional(t.String({ description: 'Date the spacecraft status was last known' })),
    spacecraftClass: t.Optional(SpacecraftClassHeaderSchema),
    owner: t.Optional(OrganizationHeaderSchema),
    operator: t.Optional(OrganizationHeaderSchema),
  },
  { description: 'Base spacecraft, returned in search results' },
)

export const SpeciesHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Species unique ID' }),
    name: t.String({ description: 'Species name' }),
  },
  { description: 'Header species, embedded in other objects' },
)

export const SpacecraftClassBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Spacecraft class unique ID' }),
    name: t.String({ description: 'Spacecraft class name' }),
    numberOfDecks: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of decks' }),
    ),
    warpCapable: t.Optional(
      t.Boolean({ description: "Whether it's a warp-capable spacecraft class" }),
    ),
    alternateReality: t.Optional(
      t.Boolean({ description: 'Whether this spacecraft class is from alternate reality' }),
    ),
    activeFrom: t.Optional(
      t.String({ description: 'Starting period when this spacecraft class was in use' }),
    ),
    activeTo: t.Optional(
      t.String({ description: 'Ending period when this spacecraft class was in use' }),
    ),
    species: t.Optional(SpeciesHeaderSchema),
    owner: t.Optional(OrganizationHeaderSchema),
    operator: t.Optional(OrganizationHeaderSchema),
    affiliation: t.Optional(OrganizationHeaderSchema),
  },
  { description: 'Base spacecraft class, returned in search results' },
)

export const SpacecraftTypeSchema = t.Object(
  {
    uid: t.Optional(t.String({ description: 'Spacecraft type unique ID' })),
    name: t.Optional(t.String({ description: 'Spacecraft type name' })),
  },
  { description: 'Rating of video release, etc.' },
)

export const SpacecraftFullSchema = t.Object(
  {
    uid: t.String({ description: 'Spacecraft unique ID' }),
    name: t.String({ description: 'Spacecraft name' }),
    registry: t.Optional(t.String({ description: 'Spacecraft registry' })),
    status: t.Optional(
      t.String({
        description:
          'Status of a spacecraft (in prime reality, if spacecraft was in more than one realities)',
      }),
    ),
    dateStatus: t.Optional(t.String({ description: 'Date the spacecraft status was last known' })),
    spacecraftClass: t.Optional(SpacecraftClassBaseSchema),
    owner: t.Optional(OrganizationBaseSchema),
    operator: t.Optional(OrganizationBaseSchema),
    spacecraftTypes: t.Optional(t.Array(SpacecraftTypeSchema, { description: 'Spacecraft types' })),
  },
  { description: 'Full spacecraft, returned when queried using UID' },
)

export const SpacecraftBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    spacecrafts: t.Optional(
      t.Array(SpacecraftBaseSchema, { description: 'List of spacecrafts matching given criteria' }),
    ),
  },
  { description: 'Response object for spacecrafts search' },
)

export const SpacecraftFullResponseSchema = t.Object(
  { spacecraft: t.Optional(SpacecraftFullSchema) },
  { description: 'Response object for single spacecraft query' },
)

export const SpacecraftClassFullSchema = t.Object(
  {
    uid: t.String({ description: 'Spacecraft class unique ID' }),
    name: t.String({ description: 'Spacecraft class name' }),
    numberOfDecks: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of decks' }),
    ),
    warpCapable: t.Optional(
      t.Boolean({ description: "Whether it's a warp-capable spacecraft class" }),
    ),
    alternateReality: t.Optional(
      t.Boolean({ description: 'Whether this spacecraft class is from alternate reality' }),
    ),
    activeFrom: t.Optional(
      t.String({ description: 'Starting period when this spacecraft class was in use' }),
    ),
    activeTo: t.Optional(
      t.String({ description: 'Ending period when this spacecraft class was in use' }),
    ),
    species: t.Optional(SpeciesHeaderSchema),
    owner: t.Optional(OrganizationBaseSchema),
    operator: t.Optional(OrganizationBaseSchema),
    affiliation: t.Optional(OrganizationBaseSchema),
    spacecraftTypes: t.Optional(t.Array(SpacecraftTypeSchema, { description: 'Spacecraft types' })),
    spacecrafts: t.Optional(t.Array(SpacecraftBaseSchema, { description: 'Spacecrafts' })),
  },
  { description: 'Full spacecraft class, returned when queried using UID' },
)

export const SpacecraftClassBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    spacecraftClasses: t.Optional(
      t.Array(SpacecraftClassBaseSchema, {
        description: 'List of spacecraft classes matching given criteria',
      }),
    ),
  },
  { description: 'Response object for spacecraft classes search' },
)

export const SpacecraftClassFullResponseSchema = t.Object(
  { spacecraftClass: t.Optional(SpacecraftClassFullSchema) },
  { description: 'Response object for single spacecraft class query' },
)

export const SpeciesBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Species unique ID' }),
    name: t.String({ description: 'Species name' }),
    homeworld: t.Optional(AstronomicalObjectHeaderSchema),
    quadrant: t.Optional(AstronomicalObjectHeaderSchema),
    extinctSpecies: t.Optional(t.Boolean({ description: "Whether it's an extinct species" })),
    warpCapableSpecies: t.Optional(
      t.Boolean({ description: "Whether it's a warp-capable species" }),
    ),
    extraGalacticSpecies: t.Optional(
      t.Boolean({ description: "Whether it's an extra-galactic species" }),
    ),
    humanoidSpecies: t.Optional(t.Boolean({ description: "Whether it's a humanoid species" })),
    reptilianSpecies: t.Optional(t.Boolean({ description: "Whether it's a reptilian species" })),
    nonCorporealSpecies: t.Optional(
      t.Boolean({ description: "Whether it's a non-corporeal species" }),
    ),
    shapeshiftingSpecies: t.Optional(
      t.Boolean({ description: "Whether it's a shapeshifting species" }),
    ),
    spaceborneSpecies: t.Optional(t.Boolean({ description: "Whether it's a spaceborne species" })),
    telepathicSpecies: t.Optional(t.Boolean({ description: "Whether it's a telepathic species" })),
    transDimensionalSpecies: t.Optional(
      t.Boolean({ description: "Whether it's a trans-dimensional species" }),
    ),
    unnamedSpecies: t.Optional(t.Boolean({ description: "Whether it's a unnamed species" })),
    alternateReality: t.Optional(
      t.Boolean({ description: 'Whether this species is from alternate reality' }),
    ),
  },
  { description: 'Base species, returned in search results' },
)

export const SpeciesFullSchema = t.Object(
  {
    uid: t.String({ description: 'Species unique ID' }),
    name: t.String({ description: 'Species name' }),
    homeworld: t.Optional(AstronomicalObjectBaseSchema),
    quadrant: t.Optional(AstronomicalObjectBaseSchema),
    extinctSpecies: t.Optional(t.Boolean({ description: "Whether it's an extinct species" })),
    warpCapableSpecies: t.Optional(
      t.Boolean({ description: "Whether it's a warp-capable species" }),
    ),
    extraGalacticSpecies: t.Optional(
      t.Boolean({ description: "Whether it's an extra-galactic species" }),
    ),
    humanoidSpecies: t.Optional(t.Boolean({ description: "Whether it's a humanoid species" })),
    reptilianSpecies: t.Optional(t.Boolean({ description: "Whether it's a reptilian species" })),
    nonCorporealSpecies: t.Optional(
      t.Boolean({ description: "Whether it's a non-corporeal species" }),
    ),
    shapeshiftingSpecies: t.Optional(
      t.Boolean({ description: "Whether it's a shapeshifting species" }),
    ),
    spaceborneSpecies: t.Optional(t.Boolean({ description: "Whether it's a spaceborne species" })),
    telepathicSpecies: t.Optional(t.Boolean({ description: "Whether it's a telepathic species" })),
    transDimensionalSpecies: t.Optional(
      t.Boolean({ description: "Whether it's a trans-dimensional species" }),
    ),
    unnamedSpecies: t.Optional(t.Boolean({ description: "Whether it's a unnamed species" })),
    alternateReality: t.Optional(
      t.Boolean({ description: 'Whether this species is from alternate reality' }),
    ),
    characters: t.Optional(
      t.Array(CharacterBaseSchema, { description: 'Characters belonging to the species' }),
    ),
  },
  { description: 'Full species, returned when queried using UID' },
)

export const SpeciesBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    species: t.Optional(
      t.Array(SpeciesBaseSchema, { description: 'List of species matching given criteria' }),
    ),
  },
  { description: 'Response object for species search' },
)

export const SpeciesFullResponseSchema = t.Object(
  { species: t.Optional(SpeciesFullSchema) },
  { description: 'Response object for single species query' },
)

export const StaffFullSchema = t.Object(
  {
    uid: t.String({ description: 'Staff unique ID' }),
    name: t.String({ description: 'Staff name' }),
    birthName: t.Optional(t.String({ description: 'Staff birth name' })),
    gender: t.Optional(GenderSchema),
    dateOfBirth: t.Optional(t.Date({ description: 'Date the staff was born' })),
    placeOfBirth: t.Optional(t.String({ description: 'Place the staff was born' })),
    dateOfDeath: t.Optional(t.Date({ description: 'Date the staff died' })),
    placeOfDeath: t.Optional(t.String({ description: 'Place the staff died' })),
    artDepartment: t.Optional(
      t.Boolean({ description: 'Whether this person is from art department' }),
    ),
    artDirector: t.Optional(t.Boolean({ description: 'Whether this person is an art director' })),
    productionDesigner: t.Optional(
      t.Boolean({ description: 'Whether this person is a production designer' }),
    ),
    cameraAndElectricalDepartment: t.Optional(
      t.Boolean({ description: 'Whether this person is from camera and electrical department' }),
    ),
    cinematographer: t.Optional(
      t.Boolean({ description: 'Whether this person is a cinematographer' }),
    ),
    castingDepartment: t.Optional(
      t.Boolean({ description: 'Whether this person is from casting department' }),
    ),
    costumeDepartment: t.Optional(
      t.Boolean({ description: 'Whether this person is from costume department' }),
    ),
    costumeDesigner: t.Optional(
      t.Boolean({ description: 'Whether this person is a custume designer' }),
    ),
    director: t.Optional(t.Boolean({ description: 'Whether this person is a director' })),
    assistantOrSecondUnitDirector: t.Optional(
      t.Boolean({
        description: 'Whether this person is an assistant or secound unit director director',
      }),
    ),
    exhibitAndAttractionStaff: t.Optional(
      t.Boolean({ description: 'Whether this person is an exhibit and attraction staff' }),
    ),
    filmEditor: t.Optional(t.Boolean({ description: 'Whether this person is a film editor' })),
    linguist: t.Optional(t.Boolean({ description: 'Whether this person is a linguist' })),
    locationStaff: t.Optional(
      t.Boolean({ description: 'Whether this person is a location staff' }),
    ),
    makeupStaff: t.Optional(t.Boolean({ description: 'Whether this person is a make-up staff' })),
    musicDepartment: t.Optional(
      t.Boolean({ description: 'Whether this person is from music department' }),
    ),
    composer: t.Optional(t.Boolean({ description: 'Whether this person is a composer' })),
    personalAssistant: t.Optional(
      t.Boolean({ description: 'Whether this person is a personal assistant' }),
    ),
    producer: t.Optional(t.Boolean({ description: 'Whether this person is a producer' })),
    productionAssociate: t.Optional(
      t.Boolean({ description: 'Whether this person is a production associate' }),
    ),
    productionStaff: t.Optional(
      t.Boolean({ description: 'Whether this person is a production staff' }),
    ),
    publicationStaff: t.Optional(
      t.Boolean({ description: 'Whether this person is a publication staff' }),
    ),
    scienceConsultant: t.Optional(
      t.Boolean({ description: 'Whether this person is a science consultant' }),
    ),
    soundDepartment: t.Optional(
      t.Boolean({ description: 'Whether this person is from sound department' }),
    ),
    specialAndVisualEffectsStaff: t.Optional(
      t.Boolean({ description: 'Whether this person is a special and visual effects staff' }),
    ),
    author: t.Optional(t.Boolean({ description: 'Whether this person is an author' })),
    audioAuthor: t.Optional(t.Boolean({ description: 'Whether this person is an audio author' })),
    calendarArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a calendar artist' }),
    ),
    comicArtist: t.Optional(t.Boolean({ description: 'Whether this person is a comic artist' })),
    comicAuthor: t.Optional(t.Boolean({ description: 'Whether this person is a comic author' })),
    comicColorArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a comic color artist' }),
    ),
    comicInteriorArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a comic interior artist' }),
    ),
    comicInkArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a comic ink artist' }),
    ),
    comicPencilArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a comic pencil artist' }),
    ),
    comicLetterArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a comic letter artist' }),
    ),
    comicStripArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a comic strip artist' }),
    ),
    gameArtist: t.Optional(t.Boolean({ description: 'Whether this person is a game artist' })),
    gameAuthor: t.Optional(t.Boolean({ description: 'Whether this person is a game author' })),
    novelArtist: t.Optional(t.Boolean({ description: 'Whether this person is a novel artist' })),
    novelAuthor: t.Optional(t.Boolean({ description: 'Whether this person is a novel author' })),
    referenceArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a reference artist' }),
    ),
    referenceAuthor: t.Optional(
      t.Boolean({ description: 'Whether this person is a reference author' }),
    ),
    publicationArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a publication artist' }),
    ),
    publicationDesigner: t.Optional(
      t.Boolean({ description: 'Whether this person is a publication designer' }),
    ),
    publicationEditor: t.Optional(
      t.Boolean({ description: 'Whether this person is a publication editor' }),
    ),
    publicityArtist: t.Optional(
      t.Boolean({ description: 'Whether this person is a publicity artist' }),
    ),
    cbsDigitalStaff: t.Optional(
      t.Boolean({ description: 'Whether this person is a part of CBS digital staff' }),
    ),
    ilmProductionStaff: t.Optional(
      t.Boolean({ description: 'Whether this person is a part of ILM production staff' }),
    ),
    specialFeaturesStaff: t.Optional(
      t.Boolean({ description: 'Whether this person is a special features artist' }),
    ),
    storyEditor: t.Optional(t.Boolean({ description: 'Whether this person is a story editor' })),
    studioExecutive: t.Optional(
      t.Boolean({ description: 'Whether this person is a studio executive' }),
    ),
    stuntDepartment: t.Optional(
      t.Boolean({ description: 'Whether this person is from stunt department' }),
    ),
    transportationDepartment: t.Optional(
      t.Boolean({ description: 'Whether this person is from transportation department' }),
    ),
    videoGameProductionStaff: t.Optional(
      t.Boolean({ description: 'Whether this person is video game production staff' }),
    ),
    writer: t.Optional(t.Boolean({ description: 'Whether this person is a writer' })),
    writtenEpisodes: t.Optional(
      t.Array(EpisodeBaseSchema, { description: 'Episodes written by this person' }),
    ),
    teleplayAuthoredEpisodes: t.Optional(
      t.Array(EpisodeBaseSchema, {
        description: 'Episodes to which this person has written teleplay',
      }),
    ),
    storyAuthoredEpisodes: t.Optional(
      t.Array(EpisodeBaseSchema, {
        description: 'Episodes to which this person has written story',
      }),
    ),
    directedEpisodes: t.Optional(
      t.Array(EpisodeBaseSchema, { description: 'Episodes directed by this person' }),
    ),
    episodes: t.Optional(
      t.Array(EpisodeBaseSchema, { description: 'Episodes on which this person worked' }),
    ),
    writtenMovies: t.Optional(
      t.Array(MovieBaseSchema, { description: 'Movies written by this person' }),
    ),
    screenplayAuthoredMovies: t.Optional(
      t.Array(MovieBaseSchema, {
        description: 'Movies to which this person has written screenplay',
      }),
    ),
    storyAuthoredMovies: t.Optional(
      t.Array(MovieBaseSchema, { description: 'Movies to which this person has written story' }),
    ),
    directedMovies: t.Optional(
      t.Array(MovieBaseSchema, { description: 'Movies directed by this person' }),
    ),
    producedMovies: t.Optional(
      t.Array(MovieBaseSchema, { description: 'Movies produced by this person' }),
    ),
    movies: t.Optional(
      t.Array(MovieBaseSchema, { description: 'Movies on which this person worked' }),
    ),
  },
  { description: 'Full staff, returned when queried using UID' },
)

export const StaffBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    staff: t.Optional(
      t.Array(StaffBaseSchema, { description: 'List of staff matching given criteria' }),
    ),
  },
  { description: 'Response object for staff search' },
)

export const StaffFullResponseSchema = t.Object(
  { staff: t.Optional(StaffFullSchema) },
  { description: 'Response object for single staff query' },
)

export const TechnologyHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Technology unique ID' }),
    name: t.String({ description: 'Technology name' }),
  },
  { description: 'Header technology, embedded in other objects' },
)

export const TechnologyBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Technology unique ID' }),
    name: t.String({ description: 'Technology name' }),
    borgTechnology: t.Optional(t.Boolean({ description: "Whether it's a Borg technology" })),
    borgComponent: t.Optional(t.Boolean({ description: "Whether it's a Borg component" })),
    communicationsTechnology: t.Optional(
      t.Boolean({ description: "Whether it's a communications technology" }),
    ),
    computerTechnology: t.Optional(
      t.Boolean({ description: "Whether it's a computer technology" }),
    ),
    computerProgramming: t.Optional(
      t.Boolean({ description: "Whether it's a technology related to computer programming" }),
    ),
    subroutine: t.Optional(t.Boolean({ description: "Whether it's a subroutine" })),
    database: t.Optional(t.Boolean({ description: "Whether it's a database" })),
    energyTechnology: t.Optional(t.Boolean({ description: "Whether it's a energy technology" })),
    fictionalTechnology: t.Optional(
      t.Boolean({ description: "Whether it's a fictional technology" }),
    ),
    holographicTechnology: t.Optional(
      t.Boolean({ description: "Whether it's a holographic technology" }),
    ),
    identificationTechnology: t.Optional(
      t.Boolean({ description: "Whether it's a identification technology" }),
    ),
    lifeSupportTechnology: t.Optional(
      t.Boolean({ description: "Whether it's a life support technology" }),
    ),
    sensorTechnology: t.Optional(t.Boolean({ description: "Whether it's a sensor technology" })),
    shieldTechnology: t.Optional(t.Boolean({ description: "Whether it's a shield technology" })),
    tool: t.Optional(t.Boolean({ description: "Whether it's a tool" })),
    culinaryTool: t.Optional(t.Boolean({ description: "Whether it's a culinary tool" })),
    engineeringTool: t.Optional(t.Boolean({ description: "Whether it's a engineering tool" })),
    householdTool: t.Optional(t.Boolean({ description: "Whether it's a household tool" })),
    medicalEquipment: t.Optional(t.Boolean({ description: "Whether it's a medical equipment" })),
    transporterTechnology: t.Optional(
      t.Boolean({ description: "Whether it's a transporter technology" }),
    ),
  },
  { description: 'Base technology, returned in search results' },
)

export const TechnologyFullSchema = t.Object(
  {
    uid: t.String({ description: 'Technology unique ID' }),
    name: t.String({ description: 'Technology name' }),
    borgTechnology: t.Optional(t.Boolean({ description: "Whether it's a Borg technology" })),
    borgComponent: t.Optional(t.Boolean({ description: "Whether it's a Borg component" })),
    communicationsTechnology: t.Optional(
      t.Boolean({ description: "Whether it's a communications technology" }),
    ),
    computerTechnology: t.Optional(
      t.Boolean({ description: "Whether it's a computer technology" }),
    ),
    computerProgramming: t.Optional(
      t.Boolean({ description: "Whether it's a technology related to computer programming" }),
    ),
    subroutine: t.Optional(t.Boolean({ description: "Whether it's a subroutine" })),
    database: t.Optional(t.Boolean({ description: "Whether it's a database" })),
    energyTechnology: t.Optional(t.Boolean({ description: "Whether it's a energy technology" })),
    fictionalTechnology: t.Optional(
      t.Boolean({ description: "Whether it's a fictional technology" }),
    ),
    holographicTechnology: t.Optional(
      t.Boolean({ description: "Whether it's a holographic technology" }),
    ),
    identificationTechnology: t.Optional(
      t.Boolean({ description: "Whether it's a identification technology" }),
    ),
    lifeSupportTechnology: t.Optional(
      t.Boolean({ description: "Whether it's a life support technology" }),
    ),
    sensorTechnology: t.Optional(t.Boolean({ description: "Whether it's a sensor technology" })),
    shieldTechnology: t.Optional(t.Boolean({ description: "Whether it's a shield technology" })),
    tool: t.Optional(t.Boolean({ description: "Whether it's a tool" })),
    culinaryTool: t.Optional(t.Boolean({ description: "Whether it's a culinary tool" })),
    engineeringTool: t.Optional(t.Boolean({ description: "Whether it's a engineering tool" })),
    householdTool: t.Optional(t.Boolean({ description: "Whether it's a household tool" })),
    medicalEquipment: t.Optional(t.Boolean({ description: "Whether it's a medical equipment" })),
    transporterTechnology: t.Optional(
      t.Boolean({ description: "Whether it's a transporter technology" }),
    ),
  },
  { description: 'Full technology, returned when queried using UID' },
)

export const TechnologyBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    technology: t.Optional(
      t.Array(TechnologyBaseSchema, { description: 'List of technology matching given criteria' }),
    ),
  },
  { description: 'Response object for technology search' },
)

export const TechnologyFullResponseSchema = t.Object(
  { technology: t.Optional(TechnologyFullSchema) },
  { description: 'Response object for single technology query' },
)

export const TitleHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Title unique ID' }),
    name: t.String({ description: 'Title name' }),
  },
  { description: 'Header title, embedded in other objects' },
)

export const TitleFullSchema = t.Object(
  {
    uid: t.String({ description: 'Title unique ID' }),
    name: t.String({ description: 'Title name' }),
    militaryRank: t.Optional(t.Boolean({ description: "Whether it's a military rank" })),
    fleetRank: t.Optional(t.Boolean({ description: "Whether it's a fleet rank" })),
    religiousTitle: t.Optional(t.Boolean({ description: "Whether it's a religious title" })),
    position: t.Optional(t.Boolean({ description: "Whether it's a position" })),
    mirror: t.Optional(t.Boolean({ description: 'Whether this title is from mirror universe' })),
    characters: t.Optional(
      t.Array(CharacterBaseSchema, { description: 'Characters that holds this title' }),
    ),
  },
  { description: 'Full title, returned when queried using UID' },
)

export const TitleBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    titles: t.Optional(
      t.Array(TitleBaseSchema, { description: 'List of titles matching given criteria' }),
    ),
  },
  { description: 'Response object for titles search' },
)

export const TitleFullResponseSchema = t.Object(
  { title: t.Optional(TitleFullSchema) },
  { description: 'Response object for single title query' },
)

export const TradingCardHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Trading card unique ID' }),
    name: t.String({ description: 'Trading card name' }),
  },
  { description: 'Header trading card, embedded in other objects' },
)

export const TradingCardSetHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Trading card set unique ID' }),
    name: t.String({ description: 'Trading card set name' }),
  },
  { description: 'Header trading card set, embedded in other objects' },
)

export const TradingCardDeckHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Trading card deck unique ID' }),
    name: t.String({ description: 'Trading card deck name' }),
  },
  { description: 'Header trading card deck, embedded in other objects' },
)

export const TradingCardBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Trading card unique ID' }),
    name: t.String({ description: 'Trading card name' }),
    number: t.Optional(t.String({ description: 'Trading card number' })),
    releaseYear: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Release year, if set was releases over multiple years',
      }),
    ),
    productionRun: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Production run, if different from trading card set production run',
      }),
    ),
    tradingCardSet: t.Optional(TradingCardSetHeaderSchema),
    tradingCardDeck: t.Optional(TradingCardDeckHeaderSchema),
  },
  { description: 'Base trading card, returned in search results' },
)

export const TradingCardSetBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Trading card set unique ID' }),
    name: t.String({ description: 'Trading card set name' }),
    releaseYear: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Release year' })),
    releaseMonth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Release month' }),
    ),
    releaseDay: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Release day' })),
    cardsPerPack: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cards per deck' }),
    ),
    packsPerBox: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Packs per box' })),
    boxesPerCase: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Boxes per case' }),
    ),
    productionRun: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Production run' }),
    ),
    productionRunUnit: t.Optional(ProductionRunUnitSchema),
    cardWidth: t.Optional(t.Number({ format: 'double', description: 'Card width, in inches' })),
    cardHeight: t.Optional(t.Number({ format: 'double', description: 'Card height, in inches' })),
  },
  { description: 'Base trading card set, returned in search results' },
)

export const TradingCardDeckBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Trading card deck unique ID' }),
    name: t.String({ description: 'Trading card deck name' }),
    frequency: t.Optional(
      t.String({ description: "Frequency with which this deck occur in it's set" }),
    ),
    tradingCardSet: t.Optional(TradingCardSetHeaderSchema),
  },
  { description: 'Base trading card deck, returned in search results' },
)

export const TradingCardFullSchema = t.Object(
  {
    uid: t.String({ description: 'Trading card unique ID' }),
    name: t.String({ description: 'Trading card name' }),
    tradingCardSet: t.Optional(TradingCardSetBaseSchema),
    tradingCardDeck: t.Optional(TradingCardDeckBaseSchema),
    number: t.Optional(t.String({ description: 'Trading card number' })),
    releaseYear: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Release year, if set was releases over multiple years',
      }),
    ),
    productionRun: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Production run, if different from trading card set production run',
      }),
    ),
  },
  { description: 'Full trading card, returned when queried using UID' },
)

export const TradingCardBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    tradingCards: t.Optional(
      t.Array(TradingCardBaseSchema, {
        description: 'List of trading cards matching given criteria',
      }),
    ),
  },
  { description: 'Response object for trading cards search' },
)

export const TradingCardFullResponseSchema = t.Object(
  { tradingCard: t.Optional(TradingCardFullSchema) },
  { description: 'Response object for single trading card query' },
)

export const TradingCardDeckFullSchema = t.Object(
  {
    uid: t.String({ description: 'Trading card deck unique ID' }),
    name: t.String({ description: 'Trading card deck name' }),
    frequency: t.Optional(
      t.String({ description: "Frequency with which this deck occur in it's set" }),
    ),
    tradingCardSet: t.Optional(TradingCardSetHeaderSchema),
    tradingCards: t.Optional(
      t.Array(TradingCardBaseSchema, { description: 'Trading cards in this deck' }),
    ),
  },
  { description: 'Full trading card deck, returned when queried using UID' },
)

export const TradingCardDeckBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    tradingCardDecks: t.Optional(
      t.Array(TradingCardDeckBaseSchema, {
        description: 'List of trading card decks matching given criteria',
      }),
    ),
  },
  { description: 'Response object for trading card decks search' },
)

export const TradingCardDeckFullResponseSchema = t.Object(
  { tradingCardDeck: t.Optional(TradingCardDeckFullSchema) },
  { description: 'Response object for single trading card deck query' },
)

export const TradingCardSetFullSchema = t.Object(
  {
    uid: t.String({ description: 'Trading card set unique ID' }),
    name: t.String({ description: 'Trading card set name' }),
    releaseYear: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Release year' })),
    releaseMonth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Release month' }),
    ),
    releaseDay: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Release day' })),
    cardsPerPack: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Cards per deck' }),
    ),
    packsPerBox: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Packs per box' })),
    boxesPerCase: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Boxes per case' }),
    ),
    productionRun: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Production run' }),
    ),
    productionRunUnit: t.Optional(ProductionRunUnitSchema),
    cardWidth: t.Optional(t.Number({ format: 'double', description: 'Card width, in inches' })),
    cardHeight: t.Optional(t.Number({ format: 'double', description: 'Card height, in inches' })),
    manufacturers: t.Optional(t.Array(CompanyBaseSchema, { description: 'Manufacturers' })),
    tradingCardDecks: t.Optional(
      t.Array(TradingCardDeckBaseSchema, { description: 'Trading card decks in this set' }),
    ),
    tradingCards: t.Optional(
      t.Array(TradingCardBaseSchema, { description: 'Trading cards in this set' }),
    ),
    countriesOfOrigin: t.Optional(t.Array(CountrySchema, { description: 'Countries of origin' })),
  },
  { description: 'Full trading card set, returned when queried using UID' },
)

export const TradingCardSetBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    tradingCardSets: t.Optional(
      t.Array(TradingCardSetBaseSchema, {
        description: 'List of trading card sets matching given criteria',
      }),
    ),
  },
  { description: 'Response object for trading card sets search' },
)

export const TradingCardSetFullResponseSchema = t.Object(
  { tradingCardSet: t.Optional(TradingCardSetFullSchema) },
  { description: 'Response object for single trading card set query' },
)

export const VideoGameHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Video game unique ID' }),
    title: t.String({ description: 'Video game title' }),
  },
  { description: 'Header video game, embedded in other objects' },
)

export const VideoGameBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Video game unique ID' }),
    title: t.String({ description: 'Video game title' }),
    releaseDate: t.Optional(t.Date({ description: 'Release date' })),
    stardateFrom: t.Optional(
      t.Number({ format: 'float', description: 'Starting stardate of video game story' }),
    ),
    stardateTo: t.Optional(
      t.Number({ format: 'float', description: 'Ending stardate of video game story' }),
    ),
    yearFrom: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Starting year of video game story' }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of video game story' }),
    ),
    systemRequirements: t.Optional(t.String({ description: 'System requirements' })),
  },
  { description: 'Base video game, returned in search results' },
)

export const VideoGameFullSchema = t.Object(
  {
    uid: t.String({ description: 'Video game unique ID' }),
    title: t.String({ description: 'Video game title' }),
    releaseDate: t.Optional(t.Date({ description: 'Release date' })),
    stardateFrom: t.Optional(
      t.Number({ format: 'float', description: 'Starting stardate of video game story' }),
    ),
    stardateTo: t.Optional(
      t.Number({ format: 'float', description: 'Ending stardate of video game story' }),
    ),
    yearFrom: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Starting year of video game story' }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of video game story' }),
    ),
    systemRequirements: t.Optional(t.String({ description: 'System requirements' })),
    publishers: t.Optional(t.Array(CompanyBaseSchema, { description: 'Publishers' })),
    developers: t.Optional(t.Array(CompanyBaseSchema, { description: 'Developers' })),
    platforms: t.Optional(t.Array(PlatformSchema, { description: 'Platforms' })),
    genres: t.Optional(t.Array(GenreSchema, { description: 'Genres' })),
    ratings: t.Optional(t.Array(ContentRatingSchema, { description: 'Ratings' })),
    references: t.Optional(t.Array(ReferenceSchema, { description: 'References' })),
  },
  { description: 'Full video game, returned when queried using UID' },
)

export const VideoGameBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    videoGames: t.Optional(
      t.Array(VideoGameBaseSchema, { description: 'List of video games matching given criteria' }),
    ),
  },
  { description: 'Response object for video games search' },
)

export const VideoGameFullResponseSchema = t.Object(
  { videoGame: t.Optional(VideoGameFullSchema) },
  { description: 'Response object for single video game query' },
)

export const VideoReleaseHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Video release unique ID' }),
    title: t.String({ description: 'Video release title' }),
  },
  { description: 'Header video release, embedded in other objects' },
)

export const VideoReleaseFormatSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Video release format', default: undefined },
)

export const VideoReleaseBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Video release unique ID' }),
    title: t.String({ description: 'Video release title' }),
    series: t.Optional(SeriesHeaderSchema),
    season: t.Optional(SeasonHeaderSchema),
    format: t.Optional(VideoReleaseFormatSchema),
    numberOfEpisodes: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of episodes' }),
    ),
    numberOfFeatureLengthEpisodes: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of feature-length episodes' }),
    ),
    numberOfDataCarriers: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of data carriers (like DVD, VCD, VHS etc.)',
      }),
    ),
    runTime: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Run time, in minutes' }),
    ),
    yearFrom: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Starting year of video release story' }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of video release story' }),
    ),
    regionFreeReleaseDate: t.Optional(t.Date({ description: 'Region free release date' })),
    region1AReleaseDate: t.Optional(t.Date({ description: 'Region 1/A release date' })),
    region1SlimlineReleaseDate: t.Optional(
      t.Date({ description: 'Region 1 slimline release date' }),
    ),
    region2BReleaseDate: t.Optional(t.Date({ description: 'Region 2/B release date' })),
    region2SlimlineReleaseDate: t.Optional(
      t.Date({ description: 'Region 2 slimline release date' }),
    ),
    region4AReleaseDate: t.Optional(t.Date({ description: 'Region 4 release date' })),
    region4SlimlineReleaseDate: t.Optional(
      t.Date({ description: 'Region 4 slimline release date' }),
    ),
    amazonDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on Amazon.com' }),
    ),
    dailymotionDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on Dailymotion' }),
    ),
    googlePlayDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on Google Play' }),
    ),
    iTunesDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on iTunes' }),
    ),
    ultraVioletDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on UltraViolet' }),
    ),
    vimeoDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on Vimeo' }),
    ),
    vuduDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on VUDU' }),
    ),
    xboxSmartGlassDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on Xbox SmartGlass' }),
    ),
    youTubeDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on YouTube' }),
    ),
    netflixDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on Netflix' }),
    ),
  },
  { description: 'Base video release, returned in search results' },
)

export const VideoReleaseFullSchema = t.Object(
  {
    uid: t.String({ description: 'Video release unique ID' }),
    title: t.String({ description: 'Video release title' }),
    series: t.Optional(SeriesBaseSchema),
    season: t.Optional(SeasonBaseSchema),
    format: t.Optional(VideoReleaseFormatSchema),
    numberOfEpisodes: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of episodes' }),
    ),
    numberOfFeatureLengthEpisodes: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of feature-length episodes' }),
    ),
    numberOfDataCarriers: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of data carriers (like DVD, VCD, VHS etc.)',
      }),
    ),
    runTime: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Run time, in minutes' }),
    ),
    yearFrom: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Starting year of video release story' }),
    ),
    yearTo: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Ending year of video release story' }),
    ),
    regionFreeReleaseDate: t.Optional(t.Date({ description: 'Region free release date' })),
    region1AReleaseDate: t.Optional(t.Date({ description: 'Region 1/A release date' })),
    region1SlimlineReleaseDate: t.Optional(
      t.Date({ description: 'Region 1 slimline release date' }),
    ),
    region2BReleaseDate: t.Optional(t.Date({ description: 'Region 2/B release date' })),
    region2SlimlineReleaseDate: t.Optional(
      t.Date({ description: 'Region 2 slimline release date' }),
    ),
    region4AReleaseDate: t.Optional(t.Date({ description: 'Region 4 release date' })),
    region4SlimlineReleaseDate: t.Optional(
      t.Date({ description: 'Region 4 slimline release date' }),
    ),
    amazonDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on Amazon.com' }),
    ),
    dailymotionDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on Dailymotion' }),
    ),
    googlePlayDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on Google Play' }),
    ),
    iTunesDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on iTunes' }),
    ),
    ultraVioletDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on UltraViolet' }),
    ),
    vimeoDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on Vimeo' }),
    ),
    vuduDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on VUDU' }),
    ),
    xboxSmartGlassDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on Xbox SmartGlass' }),
    ),
    youTubeDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on YouTube' }),
    ),
    netflixDigitalRelease: t.Optional(
      t.Boolean({ description: 'Whether this video has been release on Netflix' }),
    ),
    references: t.Optional(t.Array(ReferenceSchema, { description: 'References' })),
    ratings: t.Optional(t.Array(ContentRatingSchema, { description: 'Ratings' })),
    languages: t.Optional(
      t.Array(ContentLanguageSchema, { description: 'Languages of audio track' }),
    ),
    languagesSubtitles: t.Optional(
      t.Array(ContentLanguageSchema, { description: 'Languages of subtitles' }),
    ),
    languagesDubbed: t.Optional(
      t.Array(ContentLanguageSchema, { description: 'Languages that are available with dubbing' }),
    ),
  },
  { description: 'Full video release, returned when queried using UID' },
)

export const VideoReleaseBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    videoReleases: t.Optional(
      t.Array(VideoReleaseBaseSchema, {
        description: 'List of video releases matching given criteria',
      }),
    ),
  },
  { description: 'Response object for video releases search' },
)

export const VideoReleaseFullResponseSchema = t.Object(
  { videoRelease: t.Optional(VideoReleaseFullSchema) },
  { description: 'Response object for single video release query' },
)

export const WeaponHeaderSchema = t.Object(
  {
    uid: t.String({ description: 'Weapon unique ID' }),
    name: t.String({ description: 'Weapon name' }),
  },
  { description: 'Header weapon, embedded in other objects' },
)

export const WeaponBaseSchema = t.Object(
  {
    uid: t.String({ description: 'Weapon unique ID' }),
    name: t.String({ description: 'Weapon name' }),
    handHeldWeapon: t.Optional(t.Boolean({ description: "Whether it's hand-help weapon" })),
    laserTechnology: t.Optional(t.Boolean({ description: "Whether it's a laser technology" })),
    plasmaTechnology: t.Optional(t.Boolean({ description: "Whether it's a plasma technology" })),
    photonicTechnology: t.Optional(
      t.Boolean({ description: "Whether it's a photonic technology" }),
    ),
    phaserTechnology: t.Optional(t.Boolean({ description: "Whether it's a phaser technology" })),
    mirror: t.Optional(t.Boolean({ description: 'Whether this weapon is from mirror universe' })),
    alternateReality: t.Optional(
      t.Boolean({ description: 'Whether this weapon is from alternate reality' }),
    ),
  },
  { description: 'Base weapon, returned in search results' },
)

export const WeaponFullSchema = t.Object(
  {
    uid: t.String({ description: 'Weapon unique ID' }),
    name: t.String({ description: 'Weapon name' }),
    handHeldWeapon: t.Optional(t.Boolean({ description: "Whether it's a hand-help weapon" })),
    laserTechnology: t.Optional(t.Boolean({ description: "Whether it's a laser technology" })),
    plasmaTechnology: t.Optional(t.Boolean({ description: "Whether it's a plasma technology" })),
    photonicTechnology: t.Optional(
      t.Boolean({ description: "Whether it's a photonic technology" }),
    ),
    phaserTechnology: t.Optional(t.Boolean({ description: "Whether it's a phaser technology" })),
    mirror: t.Optional(t.Boolean({ description: 'Whether this weapon is from mirror universe' })),
    alternateReality: t.Optional(
      t.Boolean({ description: 'Whether this weapon is from alternate reality' }),
    ),
  },
  { description: 'Full weapon, returned when queried using UID' },
)

export const WeaponBaseResponseSchema = t.Object(
  {
    page: t.Optional(ResponsePageSchema),
    sort: t.Optional(ResponseSortSchema),
    weapons: t.Optional(
      t.Array(WeaponBaseSchema, { description: 'List of weapons matching given criteria' }),
    ),
  },
  { description: 'Response object for weapons search' },
)

export const WeaponFullResponseSchema = t.Object(
  { weapon: t.Optional(WeaponFullSchema) },
  { description: 'Response object for single weapon query' },
)
