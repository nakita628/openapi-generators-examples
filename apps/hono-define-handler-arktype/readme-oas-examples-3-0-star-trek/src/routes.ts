import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AnimalHeaderSchema = type({
  uid: type('string').describe('Animal unique ID'),
  name: type('string').describe('Animal name'),
}).describe('Header animal, embedded in other objects')

export type AnimalHeader = typeof AnimalHeaderSchema.infer

export const AnimalBaseSchema = type({
  uid: type('string').describe('Animal unique ID'),
  name: type('string').describe('Animal name'),
  'earthAnimal?': type('boolean').describe("Whether it's an earth animal"),
  'earthInsect?': type('boolean').describe("Whether it's an earth insect"),
  'avian?': type('boolean').describe("Whether it's an avian"),
  'canine?': type('boolean').describe("Whether it's a canine"),
  'feline?': type('boolean').describe("Whether it's a feline"),
}).describe('Base animal, returned in search results')

export type AnimalBase = typeof AnimalBaseSchema.infer

export const AnimalFullSchema = type({
  uid: type('string').describe('Animal unique ID'),
  name: type('string').describe('Animal name'),
  'earthAnimal?': type('boolean').describe("Whether it's an earth animal"),
  'earthInsect?': type('boolean').describe("Whether it's an earth insect"),
  'avian?': type('boolean').describe("Whether it's an avian"),
  'canine?': type('boolean').describe("Whether it's a canine"),
  'feline?': type('boolean').describe("Whether it's a feline"),
}).describe('Full animal, returned when queried using UID')

export type AnimalFull = typeof AnimalFullSchema.infer

export const ResponsePageSchema = type({
  'pageNumber?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Zero-based page number',
  ),
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Page size',
  ),
  'numberOfElements?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of elements in page'),
  'totalElements?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total elements found',
  ),
  'totalPages?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total pages found',
  ),
  'firstPage?': type('boolean').describe('Whether it is the first page'),
  'lastPage?': type('boolean').describe('Whether it is the last page'),
}).describe('Object describing response page')

export type ResponsePage = typeof ResponsePageSchema.infer

export const ResponseSortDirectionSchema = type("'ASC' | 'DESC'").describe('Sort direction')

export type ResponseSortDirection = typeof ResponseSortDirectionSchema.infer

export const ResponseSortClauseSchema = type({
  name: type('string').describe('Field name results are sorted by'),
  direction: ResponseSortDirectionSchema,
  clauseOrder: type('number.integer').describe('Order in which this clause was applied'),
}).describe('Single response sort clause')

export type ResponseSortClause = typeof ResponseSortClauseSchema.infer

export const ResponseSortSchema = type({
  'clauses?': type(ResponseSortClauseSchema).array().describe('List of response sort rules'),
}).describe('Response sort')

export type ResponseSort = typeof ResponseSortSchema.infer

export const AnimalBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'animals?': type(AnimalBaseSchema).array().describe('List of animals matching given criteria'),
}).describe('Response object for animals search')

export type AnimalBaseResponse = typeof AnimalBaseResponseSchema.infer

export const AnimalFullResponseSchema = type({ 'animal?': AnimalFullSchema }).describe(
  'Response object for single animal query',
)

export type AnimalFullResponse = typeof AnimalFullResponseSchema.infer

export const AstronomicalObjectHeaderSchema = type({
  uid: type('string').describe("Astronomical object's unique ID"),
  name: type('string').describe('Astronomical object name'),
}).describe('Header astronomical object, embedded in other objects')

export type AstronomicalObjectHeader = typeof AstronomicalObjectHeaderSchema.infer

export const AstronomicalObjectTypeSchema = type
  .enumerated(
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
  )
  .describe('Astronomical object type')

export type AstronomicalObjectType = typeof AstronomicalObjectTypeSchema.infer

export const AstronomicalObjectBaseSchema = type({
  uid: type('string').describe("Astronomical object's unique ID"),
  name: type('string').describe('Astronomical object name'),
  astronomicalObjectType: AstronomicalObjectTypeSchema,
  'location?': AstronomicalObjectHeaderSchema,
}).describe('Base astronomical object, returned in search results')

export type AstronomicalObjectBase = typeof AstronomicalObjectBaseSchema.infer

export const AstronomicalObjectFullSchema = type({
  uid: type('string').describe("Astronomical object's unique ID"),
  name: type('string').describe('Astronomical object name'),
  astronomicalObjectType: AstronomicalObjectTypeSchema,
  'location?': AstronomicalObjectBaseSchema,
  'astronomicalObjects?': type(AstronomicalObjectBaseSchema)
    .array()
    .describe(
      'Astronomical objects located in this astronomical object, like planets in a star system',
    ),
}).describe('Full astronomical object, returned when queried using UID')

export type AstronomicalObjectFull = typeof AstronomicalObjectFullSchema.infer

export const AstronomicalObjectBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'astronomicalObjects?': type(AstronomicalObjectBaseSchema)
    .array()
    .describe('List of astronomical objects matching given criteria'),
}).describe('Response object for astronomical objects search')

export type AstronomicalObjectBaseResponse = typeof AstronomicalObjectBaseResponseSchema.infer

export const AstronomicalObjectFullResponseSchema = type({
  'astronomicalObject?': AstronomicalObjectFullSchema,
}).describe('Response object for single astronomical object query')

export type AstronomicalObjectFullResponse = typeof AstronomicalObjectFullResponseSchema.infer

export const BloodTypeSchema = type("'B_NEGATIVE' | 'O_NEGATIVE' | 'T_NEGATIVE'").describe(
  'Blood type',
)

export type BloodType = typeof BloodTypeSchema.infer

export const BookHeaderSchema = type({
  uid: type('string').describe('Book unique ID'),
  title: type('string').describe('Book title'),
}).describe('Header book, embedded in other objects')

export type BookHeader = typeof BookHeaderSchema.infer

export const BookBaseSchema = type({
  uid: type('string').describe('Book unique ID'),
  title: type('string').describe('Book title'),
  'publishedYear?': type('number.integer').describe('Year the book was published'),
  'publishedMonth?': type('number.integer').describe('Month the book was published'),
  'publishedDay?': type('number.integer').describe('Day the book was published'),
  'numberOfPages?': type('number.integer').describe('Number of pages'),
  'stardateFrom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Starting stardate of book story'),
  'stardateTo?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Ending stardate of book story'),
  'yearFrom?': type('number.integer').describe('Starting year of book story'),
  'yearTo?': type('number.integer').describe('Ending year of book story'),
  novel: type('boolean').describe("Whether it's a novel"),
  referenceBook: type('boolean').describe("Whether it's a reference book"),
  biographyBook: type('boolean').describe("Whether it's a biography book"),
  rolePlayingBook: type('boolean').describe("Whether it's a role playing book"),
  eBook: type('boolean').describe("Whether it's an eBook"),
  anthology: type('boolean').describe("Whether it's an anthology"),
  novelization: type('boolean').describe("Whether it's a novelization"),
  audiobook: type('boolean').describe(
    "Whether it's an audiobook, or has been release as an audiobook in addition to other form",
  ),
  audiobookAbridged: type('boolean').describe("If it's an audiobook, whether it's been abridged"),
  'audiobookPublishedYear?': type('number.integer').describe('Year the audiobook was published'),
  'audiobookPublishedMonth?': type('number.integer').describe('Month the audiobook was published'),
  'audiobookPublishedDay?': type('number.integer').describe('Day the audiobook was published'),
  'audiobookRunTime?': type('number.integer').describe('Audiobook run time, in minutes'),
  'productionNumber?': type('string').describe("Book's production number"),
}).describe('Base book, returned in search results')

export type BookBase = typeof BookBaseSchema.infer

export const BookSeriesBaseSchema = type({
  uid: type('string').describe('Book series unique ID'),
  title: type('string').describe('Book series title'),
  'publishedYearFrom?': type('number.integer').describe(
    'Year from which the book series was published',
  ),
  'publishedMonthFrom?': type('number.integer').describe(
    'Month from which the book series was published',
  ),
  'publishedYearTo?': type('number.integer').describe(
    'Year to which the book series was published',
  ),
  'publishedMonthTo?': type('number.integer').describe(
    'Month to which the book series was published',
  ),
  'numberOfBooks?': type('number.integer').describe('Number of pages'),
  'yearFrom?': type('number.integer').describe('Starting year of book series stories'),
  'yearTo?': type('number.integer').describe('Ending year of book series stories'),
  'miniseries?': type('boolean').describe("Whether it's a miniseries"),
  'eBookSeries?': type('boolean').describe("Whether it's a e-book series"),
}).describe('Base book series, returned in search results')

export type BookSeriesBase = typeof BookSeriesBaseSchema.infer

export const GenderSchema = type("'F' | 'M'").describe('Gender')

export type Gender = typeof GenderSchema.infer

export const StaffBaseSchema = type({
  uid: type('string').describe('Staff unique ID'),
  name: type('string').describe('Staff name'),
  'birthName?': type('string').describe('Staff birth name'),
  'gender?': GenderSchema,
  'dateOfBirth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the staff was born'),
  'placeOfBirth?': type('string').describe('Place the staff was born'),
  'dateOfDeath?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the staff died'),
  'placeOfDeath?': type('string').describe('Place the staff died'),
  'artDepartment?': type('boolean').describe('Whether this person if from art department'),
  'artDirector?': type('boolean').describe('Whether this person is an art director'),
  'productionDesigner?': type('boolean').describe('Whether this person is a production designer'),
  'cameraAndElectricalDepartment?': type('boolean').describe(
    'Whether this person is from camera and electrical department',
  ),
  'cinematographer?': type('boolean').describe('Whether this person is a cinematographer'),
  'castingDepartment?': type('boolean').describe('Whether this person is from casting department'),
  'costumeDepartment?': type('boolean').describe('Whether this person is from costume department'),
  'costumeDesigner?': type('boolean').describe('Whether this person is a custume designer'),
  'director?': type('boolean').describe('Whether this person is a director'),
  'assistantOrSecondUnitDirector?': type('boolean').describe(
    'Whether this person is an assistant or secound unit director director',
  ),
  'exhibitAndAttractionStaff?': type('boolean').describe(
    'Whether this person is an exhibit and tttraction staff',
  ),
  'filmEditor?': type('boolean').describe('Whether this person is a film editor'),
  'linguist?': type('boolean').describe('Whether this person is a linguist'),
  'locationStaff?': type('boolean').describe('Whether this person is a location staff'),
  'makeupStaff?': type('boolean').describe('Whether this person is a make-up staff'),
  'musicDepartment?': type('boolean').describe('Whether this person is from music department'),
  'composer?': type('boolean').describe('Whether this person is a composer'),
  'personalAssistant?': type('boolean').describe('Whether this person is a personal assistant'),
  'producer?': type('boolean').describe('Whether this person is a producer'),
  'productionAssociate?': type('boolean').describe('Whether this person is a production associate'),
  'productionStaff?': type('boolean').describe('Whether this person is a production staff'),
  'publicationStaff?': type('boolean').describe('Whether this person is a publication staff'),
  'scienceConsultant?': type('boolean').describe('Whether this person is a science consultant'),
  'soundDepartment?': type('boolean').describe('Whether this person is from sound department'),
  'specialAndVisualEffectsStaff?': type('boolean').describe(
    'Whether this person is a special and visual effects staff',
  ),
  'author?': type('boolean').describe('Whether this person is an author'),
  'audioAuthor?': type('boolean').describe('Whether this person is an audio author'),
  'calendarArtist?': type('boolean').describe('Whether this person is a calendar artist'),
  'comicArtist?': type('boolean').describe('Whether this person is a comic artist'),
  'comicAuthor?': type('boolean').describe('Whether this person is a comic author'),
  'comicColorArtist?': type('boolean').describe('Whether this person is a comic color artist'),
  'comicInteriorArtist?': type('boolean').describe(
    'Whether this person is a comic interior artist',
  ),
  'comicInkArtist?': type('boolean').describe('Whether this person is a comic ink artist'),
  'comicPencilArtist?': type('boolean').describe('Whether this person is a comic pencil artist'),
  'comicLetterArtist?': type('boolean').describe('Whether this person is a comic letter artist'),
  'comicStripArtist?': type('boolean').describe('Whether this person is a comic strip artist'),
  'gameArtist?': type('boolean').describe('Whether this person is a game artist'),
  'gameAuthor?': type('boolean').describe('Whether this person is a game author'),
  'novelArtist?': type('boolean').describe('Whether this person is a novel artist'),
  'novelAuthor?': type('boolean').describe('Whether this person is a novel author'),
  'referenceArtist?': type('boolean').describe('Whether this person is a reference artist'),
  'referenceAuthor?': type('boolean').describe('Whether this person is a reference author'),
  'publicationArtist?': type('boolean').describe('Whether this person is a publication artist'),
  'publicationDesigner?': type('boolean').describe('Whether this person is a publication designer'),
  'publicationEditor?': type('boolean').describe('Whether this person is a publication editor'),
  'publicityArtist?': type('boolean').describe('Whether this person is a publication artist'),
  'cbsDigitalStaff?': type('boolean').describe(
    'Whether this person is a part of CBS digital staff',
  ),
  'ilmProductionStaff?': type('boolean').describe(
    'Whether this person is a part of ILM production staff',
  ),
  'specialFeaturesStaff?': type('boolean').describe(
    'Whether this person is a special features artist',
  ),
  'storyEditor?': type('boolean').describe('Whether this person is a story editor'),
  'studioExecutive?': type('boolean').describe('Whether this person is a studio executive'),
  'stuntDepartment?': type('boolean').describe('Whether this person is from stunt department'),
  'transportationDepartment?': type('boolean').describe(
    'Whether this person is from transportation department',
  ),
  'videoGameProductionStaff?': type('boolean').describe(
    'Whether this person is video game production staff',
  ),
  'writer?': type('boolean').describe('Whether this person is a writer'),
}).describe('Base staff, returned in search results')

export type StaffBase = typeof StaffBaseSchema.infer

export const CompanyBaseSchema = type({
  uid: type('string').describe('Company unique ID'),
  name: type('string').describe('Company name'),
  'broadcaster?': type('boolean').describe("Whether it's a broadcaster"),
  'collectibleCompany?': type('boolean').describe("Whether it's a collectible company"),
  'conglomerate?': type('boolean').describe("Whether it's a conglomerate"),
  'digitalVisualEffectsCompany?': type('boolean').describe(
    "Whether it's a digital visual effects company",
  ),
  'distributor?': type('boolean').describe("Whether it's a distributor"),
  'gameCompany?': type('boolean').describe("Whether it's a game company"),
  'filmEquipmentCompany?': type('boolean').describe("Whether it's a film equipment company"),
  'makeUpEffectsStudio?': type('boolean').describe("Whether it's a make-up effects studio"),
  'mattePaintingCompany?': type('boolean').describe("Whether it's a matte painting company"),
  'modelAndMiniatureEffectsCompany?': type('boolean').describe(
    "Whether it's a model and miniature effects company",
  ),
  'postProductionCompany?': type('boolean').describe("Whether it's a post-production company"),
  'productionCompany?': type('boolean').describe("Whether it's a production company"),
  'propCompany?': type('boolean').describe("Whether it's a prop company"),
  'recordLabel?': type('boolean').describe("Whether it's a record label"),
  'specialEffectsCompany?': type('boolean').describe("Whether it's a special effects company"),
  'tvAndFilmProductionCompany?': type('boolean').describe(
    "Whether it's a TV and film production company",
  ),
  'videoGameCompany?': type('boolean').describe("Whether it's a video game company"),
}).describe('Base company, returned in search results')

export type CompanyBase = typeof CompanyBaseSchema.infer

export const MaritalStatusSchema = type(
  "'SINGLE' | 'ENGAGED' | 'MARRIED' | 'DIVORCED' | 'REMARRIED' | 'SEPARATED' | 'WIDOWED' | 'CAPTAINS_WOMAN'",
).describe('Marital status')

export type MaritalStatus = typeof MaritalStatusSchema.infer

export const CharacterBaseSchema = type({
  uid: type('string').describe('Character unique ID'),
  name: type('string').describe('Character name'),
  'gender?': GenderSchema,
  'yearOfBirth?': type('number.integer').describe('Year the character was born'),
  'monthOfBirth?': type('number.integer').describe('Month the character was born'),
  'dayOfBirth?': type('number.integer').describe('Day the character was born'),
  'placeOfBirth?': type('string').describe('Place of birth'),
  'yearOfDeath?': type('number.integer').describe('Year the character died'),
  'monthOfDeath?': type('number.integer').describe('Month the character died'),
  'dayOfDeath?': type('number.integer').describe('Day the character died'),
  'placeOfDeath?': type('string').describe('Place of death'),
  'height?': type('number.integer').describe('Height in centimeters'),
  'weight?': type('number.integer').describe('Weight in kilograms'),
  'deceased?': type('boolean').describe('Whether this character is deceased'),
  'bloodType?': BloodTypeSchema,
  'maritalStatus?': MaritalStatusSchema,
  'serialNumber?': type('string').describe('Serial number'),
  'hologramActivationDate?': type('string').describe('Hologram activation date'),
  'hologramStatus?': type('string').describe('Hologram status'),
  'hologramDateStatus?': type('string').describe('Hologram date status'),
  'hologram?': type('boolean').describe('Whether this character is a hologram'),
  'fictionalCharacter?': type('boolean').describe(
    'Whether this character is a fictional character (from universe point of view)',
  ),
  'mirror?': type('boolean').describe('Whether this character is from mirror universe'),
  'alternateReality?': type('boolean').describe('Whether this character is from alternate reality'),
}).describe('Base character, returned in search results')

export type CharacterBase = typeof CharacterBaseSchema.infer

export const ReferenceTypeSchema = type("'ASIN' | 'ISBN'").describe('Reference type')

export type ReferenceType = typeof ReferenceTypeSchema.infer

export const ReferenceSchema = type({
  'uid?': type('string').describe('Reference unique ID'),
  'referenceType?': ReferenceTypeSchema,
  'referenceNumber?': type('string').describe('Reference number'),
}).describe('Reference of book, comics, video release, etc.')

export type Reference = typeof ReferenceSchema.infer

export const BookCollectionBaseSchema = type({
  'uid?': type('string').describe('Book collection unique ID'),
  'title?': type('string').describe('Book collection title'),
  'publishedYear?': type('number.integer').describe('Year the book collection was published'),
  'publishedMonth?': type('number.integer').describe('Month the book collection was published'),
  'publishedDay?': type('number.integer').describe('Day the book collection was published'),
  'numberOfPages?': type('number.integer').describe('Number of pages'),
  'stardateFrom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Starting stardate of book collection stories'),
  'stardateTo?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Ending stardate of book collection stories'),
  'yearFrom?': type('number.integer').describe('Starting year of book collection stories'),
  'yearTo?': type('number.integer').describe('Ending year of book collection stories'),
}).describe('Base book collection, returned in search results')

export type BookCollectionBase = typeof BookCollectionBaseSchema.infer

export const BookFullSchema = type({
  uid: type('string').describe('Book unique ID'),
  title: type('string').describe('Book title'),
  'publishedYear?': type('number.integer').describe('Year the book was published'),
  'publishedMonth?': type('number.integer').describe('Month the book was published'),
  'publishedDay?': type('number.integer').describe('Day the book was published'),
  'numberOfPages?': type('number.integer').describe('Number of pages'),
  'stardateFrom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Starting stardate of book story'),
  'stardateTo?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Ending stardate of book story'),
  'yearFrom?': type('number.integer').describe('Starting year of book story'),
  'yearTo?': type('number.integer').describe('Ending year of book story'),
  novel: type('boolean').describe("Whether it's a novel"),
  referenceBook: type('boolean').describe("Whether it's a reference book"),
  biographyBook: type('boolean').describe("Whether it's a biography book"),
  rolePlayingBook: type('boolean').describe("Whether it's a role playing book"),
  eBook: type('boolean').describe("Whether it's an e-book"),
  anthology: type('boolean').describe("Whether it's an anthology"),
  novelization: type('boolean').describe("Whether it's a novelization"),
  audiobook: type('boolean').describe(
    "Whether it's an audiobook, or has been release as an audiobook in addition to other form",
  ),
  audiobookAbridged: type('boolean').describe("If it's an audiobook, whether it's been abridged"),
  'audiobookPublishedYear?': type('number.integer').describe('Year the audiobook was published'),
  'audiobookPublishedMonth?': type('number.integer').describe('Month the audiobook was published'),
  'audiobookPublishedDay?': type('number.integer').describe('Day the audiobook was published'),
  'audiobookRunTime?': type('number.integer').describe('Audiobook run time, in minutes'),
  'productionNumber?': type('string').describe('Book production number'),
  'bookSeries?': type(BookSeriesBaseSchema)
    .array()
    .describe('Book series this book is included in'),
  'authors?': type(StaffBaseSchema).array().describe('Authors of the book'),
  'artists?': type(StaffBaseSchema).array().describe('Artists involved in the book'),
  'editors?': type(StaffBaseSchema).array().describe('Editors involved in the book'),
  'audiobookNarrators?': type(StaffBaseSchema).array().describe('Audiobook narrators'),
  'publishers?': type(CompanyBaseSchema).array().describe('Book publishers'),
  'audiobookPublishers?': type(CompanyBaseSchema).array().describe('Audiobook publishers'),
  'characters?': type(CharacterBaseSchema).array().describe('Characters appearing the book'),
  'references?': type(ReferenceSchema).array().describe('References'),
  'audiobookReferences?': type(ReferenceSchema).array().describe('Audiobook references'),
  'bookCollections?': type(BookCollectionBaseSchema)
    .array()
    .describe('Book collections this book is included in'),
}).describe('Full book, returned when queried using UID')

export type BookFull = typeof BookFullSchema.infer

export const BookBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'books?': type(BookBaseSchema).array().describe('List of books matching given criteria'),
}).describe('Response object for books search')

export type BookBaseResponse = typeof BookBaseResponseSchema.infer

export const BookFullResponseSchema = type({ 'book?': BookFullSchema }).describe(
  'Response object for single book query',
)

export type BookFullResponse = typeof BookFullResponseSchema.infer

export const BookCollectionHeaderSchema = type({
  'uid?': type('string').describe('Book collection unique ID'),
  'title?': type('string').describe('Book collection title'),
}).describe('Header book collection, embedded in other objects')

export type BookCollectionHeader = typeof BookCollectionHeaderSchema.infer

export const BookCollectionFullSchema = type({
  'uid?': type('string').describe('Book collection unique ID'),
  'title?': type('string').describe('Book collection title'),
  'publishedYear?': type('number.integer').describe('Year the book collection was published'),
  'publishedMonth?': type('number.integer').describe('Month the book collection was published'),
  'publishedDay?': type('number.integer').describe('Day the book collection was published'),
  'numberOfPages?': type('number.integer').describe('Number of pages'),
  'stardateFrom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Starting stardate of book collection stories'),
  'stardateTo?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Ending stardate of book collection stories'),
  'yearFrom?': type('number.integer').describe('Starting year of book collection stories'),
  'yearTo?': type('number.integer').describe('Ending year of book collection stories'),
  'bookSeries?': type(BookSeriesBaseSchema)
    .array()
    .describe('Book series this book collection is included in'),
  'authors?': type(StaffBaseSchema).array().describe('Authors of the book collection'),
  'artists?': type(StaffBaseSchema).array().describe('Artists involved in the book collection'),
  'editors?': type(StaffBaseSchema).array().describe('Editors involved in the book collection'),
  'publishers?': type(CompanyBaseSchema).array().describe('Book collection publishers'),
  'characters?': type(CharacterBaseSchema)
    .array()
    .describe('Characters appearing in the book collection'),
  'references?': type(ReferenceSchema).array().describe('References'),
  'books?': type(BookBaseSchema).array().describe('Books included in this book collection'),
}).describe('Full book collection, returned when queried using UID')

export type BookCollectionFull = typeof BookCollectionFullSchema.infer

export const BookCollectionBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'bookCollections?': type(BookCollectionBaseSchema)
    .array()
    .describe('List of book collections matching given criteria'),
}).describe('Response object for book collections search')

export type BookCollectionBaseResponse = typeof BookCollectionBaseResponseSchema.infer

export const BookCollectionFullResponseSchema = type({
  'bookCollection?': BookCollectionFullSchema,
}).describe('Response object for single book collection query')

export type BookCollectionFullResponse = typeof BookCollectionFullResponseSchema.infer

export const BookSeriesHeaderSchema = type({
  'uid?': type('string').describe('Book series unique ID'),
  'title?': type('string').describe('Book series title'),
}).describe('Header book series, embedded in other objects')

export type BookSeriesHeader = typeof BookSeriesHeaderSchema.infer

export const BookSeriesFullSchema = type({
  uid: type('string').describe('Book series unique ID'),
  title: type('string').describe('Book series title'),
  'publishedYearFrom?': type('number.integer').describe(
    'Year from which the book series was published',
  ),
  'publishedMonthFrom?': type('number.integer').describe(
    'Month from which the book series was published',
  ),
  'publishedYearTo?': type('number.integer').describe(
    'Year to which the book series was published',
  ),
  'publishedMonthTo?': type('number.integer').describe(
    'Month to which the book series was published',
  ),
  'numberOfBooks?': type('number.integer').describe('Number of books in book series'),
  'yearFrom?': type('number.integer').describe('Starting year of book series stories'),
  'yearTo?': type('number.integer').describe('Ending year of book series stories'),
  'miniseries?': type('boolean').describe("Whether it's a miniseries"),
  'eBookSeries?': type('boolean').describe("Whether it's a e-book series"),
  'parentSeries?': type(BookSeriesBaseSchema)
    .array()
    .describe('Book series this book series is included in'),
  'childSeries?': type(BookSeriesBaseSchema)
    .array()
    .describe('Child book series included in this book series'),
  'publishers?': type(CompanyBaseSchema)
    .array()
    .describe('Companies that published this book series'),
  'books?': type(BookBaseSchema).array().describe('Books included in this book series'),
}).describe('Full book series, returned when queried using UID')

export type BookSeriesFull = typeof BookSeriesFullSchema.infer

export const BookSeriesBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'bookSeries?': type(BookSeriesBaseSchema)
    .array()
    .describe('List of book series matching given criteria'),
}).describe('Response object for book series search')

export type BookSeriesBaseResponse = typeof BookSeriesBaseResponseSchema.infer

export const BookSeriesFullResponseSchema = type({ 'bookSeries?': BookSeriesFullSchema }).describe(
  'Response object for single book series query',
)

export type BookSeriesFullResponse = typeof BookSeriesFullResponseSchema.infer

export const CharacterHeaderSchema = type({
  uid: type('string').describe('Character unique ID'),
  name: type('string').describe('Character name'),
}).describe('Header character, embedded in other objects')

export type CharacterHeader = typeof CharacterHeaderSchema.infer

export const PerformerBaseSchema = type({
  uid: type('string').describe('Performer unique ID'),
  name: type('string').describe('Performer name'),
  'birthName?': type('string').describe('Performer birth name'),
  'gender?': GenderSchema,
  'dateOfBirth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the performer was born'),
  'placeOfBirth?': type('string').describe('Place the performer was born'),
  'dateOfDeath?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the performer died'),
  'placeOfDeath?': type('string').describe('Place the performer died'),
  'animalPerformer?': type('boolean').describe("Whether it's an animal performer"),
  'disPerformer?': type('boolean').describe(
    "Whether it's a performer that appeared in Star Trek: Discovery",
  ),
  'ds9Performer?': type('boolean').describe(
    "Whether it's a performer that appeared in Star Trek: Deep Space Nine",
  ),
  'entPerformer?': type('boolean').describe(
    "Whether it's a performer that appeared in Star Trek: Enterprise",
  ),
  'filmPerformer?': type('boolean').describe(
    "Whether it's a performer that appeared in a Star Trek movie",
  ),
  'standInPerformer?': type('boolean').describe("Whether it's a stand-in performer"),
  'stuntPerformer?': type('boolean').describe("Whether it's a stunt performer"),
  'tasPerformer?': type('boolean').describe(
    "Whether it's a performer that appeared in Star Trek: The Animated Series",
  ),
  'tngPerformer?': type('boolean').describe(
    "Whether it's a performer that appeared in Star Trek: The Next Generation",
  ),
  'tosPerformer?': type('boolean').describe(
    "Whether it's a performer that appeared in Star Trek: The Original Series",
  ),
  'videoGamePerformer?': type('boolean').describe("Whether it's a video game performer"),
  'voicePerformer?': type('boolean').describe("Whether it's a voice performer"),
  'voyPerformer?': type('boolean').describe(
    "Whether it's a performer that appeared in Star Trek: Voyager",
  ),
}).describe('Base performer, returned in search results')

export type PerformerBase = typeof PerformerBaseSchema.infer

export const SeriesHeaderSchema = type({
  uid: type('string').describe('Series unique ID'),
  title: type('string').describe('Series title'),
}).describe('Header series, embedded in other objects')

export type SeriesHeader = typeof SeriesHeaderSchema.infer

export const SeasonHeaderSchema = type({
  uid: type('string').describe('Season unique ID'),
  title: type('string').describe('Season title'),
}).describe('Header season, embedded in other objects')

export type SeasonHeader = typeof SeasonHeaderSchema.infer

export const EpisodeBaseSchema = type({
  uid: type('string').describe('Episode unique ID'),
  title: type('string').describe('Episode title'),
  'titleGerman?': type('string').describe('Episode title in German'),
  'titleItalian?': type('string').describe('Episode title in Italian'),
  'titleJapanese?': type('string').describe('Episode title in Japanese'),
  'series?': SeriesHeaderSchema,
  'season?': SeasonHeaderSchema,
  'seasonNumber?': type('number.integer').describe('Season number'),
  'episodeNumber?': type('number.integer').describe('Episode number in season'),
  'productionSerialNumber?': type('string').describe('Production serial number'),
  'featureLength?': type('boolean').describe("Whether it's a feature length episode"),
  'stardateFrom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Starting stardate of episode story'),
  'stardateTo?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Ending stardate of episode story'),
  'yearFrom?': type('number.integer').describe('Starting year of episode story'),
  'yearTo?': type('number.integer').describe('Ending year of episode story'),
  'usAirDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the episode was first aired in the United States'),
  'finalScriptDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the episode script was completed'),
}).describe('Base episode, returned in search results')

export type EpisodeBase = typeof EpisodeBaseSchema.infer

export const StaffHeaderSchema = type({
  uid: type('string').describe('Staff unique ID'),
  name: type('string').describe('Staff name'),
}).describe('Header staff, embedded in other objects')

export type StaffHeader = typeof StaffHeaderSchema.infer

export const MovieBaseSchema = type({
  uid: type('string').describe('Movie unique ID'),
  title: type('string').describe('Movie title'),
  'mainDirector?': StaffHeaderSchema,
  'titleBulgarian?': type('string').describe('Movie title in Bulgarian'),
  'titleCatalan?': type('string').describe('Movie title in Catalan'),
  'titleChineseTraditional?': type('string').describe('Movie title in Chinese traditional'),
  'titleGerman?': type('string').describe('Movie title in German'),
  'titleItalian?': type('string').describe('Movie title in Italian'),
  'titleJapanese?': type('string').describe('Movie title in Japanese'),
  'titlePolish?': type('string').describe('Movie title in Polish'),
  'titleRussian?': type('string').describe('Movie title in Russian'),
  'titleSerbian?': type('string').describe('Movie title in Serbian'),
  'titleSpanish?': type('string').describe('Movie title in Spanish'),
  'stardateFrom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Starting stardate of movie story'),
  'stardateTo?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Ending stardate of movie story'),
  'yearFrom?': type('number.integer').describe('Starting year of movie story'),
  'yearTo?': type('number.integer').describe('Ending year of movie story'),
  'usReleaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the movie was first released in the United States'),
}).describe('Base movie, returned in search results')

export type MovieBase = typeof MovieBaseSchema.infer

export const CharacterSpeciesSchema = type({
  'uid?': type('string').describe('Entity unique ID'),
  'name?': type('string').describe('Species name'),
  'numerator?': type('number.integer').describe('Numerator'),
  'denominator?': type('number.integer').describe('Denominator'),
}).describe('Species a character belongs to')

export type CharacterSpecies = typeof CharacterSpeciesSchema.infer

export const CharacterRelationSchema = type({
  'type?': type('string').describe('Relation type'),
  'source?': CharacterHeaderSchema,
  'target?': CharacterHeaderSchema,
}).describe('Relation between characters')

export type CharacterRelation = typeof CharacterRelationSchema.infer

export const TitleBaseSchema = type({
  uid: type('string').describe('Title unique ID'),
  name: type('string').describe('Title name'),
  'militaryRank?': type('boolean').describe("Whether it's a military rank"),
  'fleetRank?': type('boolean').describe("Whether it's a fleet rank"),
  'religiousTitle?': type('boolean').describe("Whether it's a religious title"),
  'position?': type('boolean').describe("Whether it's a position"),
  'mirror?': type('boolean').describe('Whether this title is from mirror universe'),
}).describe('Base title, returned in search results')

export type TitleBase = typeof TitleBaseSchema.infer

export const OccupationBaseSchema = type({
  uid: type('string').describe('Occupation unique ID'),
  name: type('string').describe('Occupation name'),
  'legalOccupation?': type('boolean').describe("Whether it's a legal occupation"),
  'medicalOccupation?': type('boolean').describe("Whether it's a medical occupation"),
  'scientificOccupation?': type('boolean').describe("Whether it's a scientific occupation"),
}).describe('Base occupations, returned in search results')

export type OccupationBase = typeof OccupationBaseSchema.infer

export const OrganizationBaseSchema = type({
  uid: type('string').describe('Organization unique ID'),
  name: type('string').describe('Organization name'),
  'government?': type('boolean').describe("Whether it's a government"),
  'intergovernmentalOrganization?': type('boolean').describe(
    "Whether it's an intergovernmental organization",
  ),
  'researchOrganization?': type('boolean').describe("Whether it's a research organization"),
  'sportOrganization?': type('boolean').describe("Whether it's a sport organization"),
  'medicalOrganization?': type('boolean').describe("Whether it's a medical organization"),
  'militaryOrganization?': type('boolean').describe("Whether it's a military organization"),
  'militaryUnit?': type('boolean').describe("Whether it's a military unit"),
  'governmentAgency?': type('boolean').describe("Whether it's a government agency"),
  'lawEnforcementAgency?': type('boolean').describe("Whether it's a law enforcement agency"),
  'prisonOrPenalColony?': type('boolean').describe("Whether it's a prison or penal colony"),
  'mirror?': type('boolean').describe('Whether this organization is from mirror universe'),
  'alternateReality?': type('boolean').describe('Whether this location is from alternate reality'),
}).describe('Base organization, returned in search results')

export type OrganizationBase = typeof OrganizationBaseSchema.infer

export const CharacterFullSchema = type({
  uid: type('string').describe('Character unique ID'),
  name: type('string').describe('Character name'),
  'gender?': GenderSchema,
  'yearOfBirth?': type('number.integer').describe('Year the character was born'),
  'monthOfBirth?': type('number.integer').describe('Month the character was born'),
  'dayOfBirth?': type('number.integer').describe('Day the character was born'),
  'placeOfBirth?': type('string').describe('Place of birth'),
  'yearOfDeath?': type('number.integer').describe('Year the character died'),
  'monthOfDeath?': type('number.integer').describe('Month the character died'),
  'dayOfDeath?': type('number.integer').describe('Day the character died'),
  'placeOfDeath?': type('string').describe('Place of death'),
  'height?': type('number.integer').describe('Height in centimeters'),
  'weight?': type('number.integer').describe('Weight in kilograms'),
  'deceased?': type('boolean').describe('Whether this character is deceased'),
  'bloodType?': BloodTypeSchema,
  'maritalStatus?': MaritalStatusSchema,
  'serialNumber?': type('string').describe('Serial number'),
  'hologramActivationDate?': type('string').describe('Hologram activation date'),
  'hologramStatus?': type('string').describe('Hologram status'),
  'hologramDateStatus?': type('string').describe('Hologram date status'),
  'hologram?': type('boolean').describe('Whether this character is a hologram'),
  'fictionalCharacter?': type('boolean').describe(
    'Whether this character is a fictional character (from universe point of view)',
  ),
  'mirror?': type('boolean').describe('Whether this character is from mirror universe'),
  'alternateReality?': type('boolean').describe('Whether this character is from alternate reality'),
  'performers?': type(PerformerBaseSchema).array().describe('Performers who played this character'),
  'episodes?': type(EpisodeBaseSchema)
    .array()
    .describe('Episodes in which this character appeared'),
  'movies?': type(MovieBaseSchema).array().describe('Movies in which this character appeared'),
  'characterSpecies?': type(CharacterSpeciesSchema)
    .array()
    .describe('Species this character belongs to'),
  'characterRelations?': type(CharacterRelationSchema)
    .array()
    .describe('Relations with other characters'),
  'titles?': type(TitleBaseSchema).array().describe('Titles this character holds'),
  'occupations?': type(OccupationBaseSchema).array().describe('Occupations of this character'),
  'organizations?': type(OrganizationBaseSchema)
    .array()
    .describe('Organizations this character has affiliation with'),
}).describe('Full character, returned when queried using UID')

export type CharacterFull = typeof CharacterFullSchema.infer

export const CharacterBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'characters?': type(CharacterBaseSchema)
    .array()
    .describe('List of characters matching given criteria'),
}).describe('Response object for characters search')

export type CharacterBaseResponse = typeof CharacterBaseResponseSchema.infer

export const CharacterFullResponseSchema = type({ 'character?': CharacterFullSchema }).describe(
  'Response object for single character query',
)

export type CharacterFullResponse = typeof CharacterFullResponseSchema.infer

export const ComicsHeaderSchema = type({
  uid: type('string').describe('Comics unique ID'),
  title: type('string').describe('Comics title'),
}).describe('Header comics, embedded in other objects')

export type ComicsHeader = typeof ComicsHeaderSchema.infer

export const ComicsBaseSchema = type({
  uid: type('string').describe('Comics unique ID'),
  title: type('string').describe('Comics title'),
  'publishedYear?': type('number.integer').describe('Year the comics was published'),
  'publishedMonth?': type('number.integer').describe('Month the comics was published'),
  'publishedDay?': type('number.integer').describe('Day the comics was published'),
  'coverYear?': type('number.integer').describe('Cover publication year'),
  'coverMonth?': type('number.integer').describe('Cover publication month'),
  'coverDay?': type('number.integer').describe('Cover publication day'),
  'numberOfPages?': type('number.integer').describe('Number of pages'),
  'stardateFrom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Starting stardate of comic story'),
  'stardateTo?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Ending stardate of comic story'),
  'yearFrom?': type('number.integer').describe('Starting year of comic story'),
  'yearTo?': type('number.integer').describe('Ending year of comic story'),
  'photonovel?': type('boolean').describe("Whether it's a photonovel"),
  'adaptation?': type('boolean').describe("Whether it's an adaptation of an episode or a movie"),
}).describe('Base comics, returned in search results')

export type ComicsBase = typeof ComicsBaseSchema.infer

export const ComicSeriesBaseSchema = type({
  uid: type('string').describe('Comic series unique ID'),
  title: type('string').describe('Comic series title'),
  'publishedYearFrom?': type('number.integer').describe(
    'Year from which the comic series was published',
  ),
  'publishedMonthFrom?': type('number.integer').describe(
    'Month from which the comic series was published',
  ),
  'publishedDayFrom?': type('number.integer').describe(
    'Day from which the comic series was published',
  ),
  'publishedYearTo?': type('number.integer').describe(
    'Year to which the comic series was published',
  ),
  'publishedMonthTo?': type('number.integer').describe(
    'Month to which the comic series was published',
  ),
  'publishedDayTo?': type('number.integer').describe('Day to which the comic series was published'),
  'numberOfIssues?': type('number.integer').describe('Number of issues'),
  'stardateFrom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Starting stardate of comic series stories'),
  'stardateTo?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Ending stardate of comic series stories'),
  'yearFrom?': type('number.integer').describe('Starting year of comic series stories'),
  'yearTo?': type('number.integer').describe('Ending year of comic series stories'),
  'miniseries?': type('boolean').describe("Whether it's a miniseries"),
  'photonovelSeries?': type('boolean').describe("Whether it's a photonovel series"),
}).describe('Base comic series, returned in search results')

export type ComicSeriesBase = typeof ComicSeriesBaseSchema.infer

export const ComicCollectionBaseSchema = type({
  uid: type('string').describe('Comic collection unique ID'),
  title: type('string').describe('Comic collection title'),
  'publishedYear?': type('number.integer').describe('Year the comic collection was published'),
  'publishedMonth?': type('number.integer').describe('Month the comic collection was published'),
  'publishedDay?': type('number.integer').describe('Day the comic collection was published'),
  'coverYear?': type('number.integer').describe('Cover publication year'),
  'coverMonth?': type('number.integer').describe('Cover publication month'),
  'coverDay?': type('number.integer').describe('Cover publication day'),
  'numberOfPages?': type('number.integer').describe('Number of pages'),
  'stardateFrom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Starting stardate of comic collection stories'),
  'stardateTo?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Ending stardate of comic collection stories'),
  'yearFrom?': type('number.integer').describe('Starting year of comic collection stories'),
  'yearTo?': type('number.integer').describe('Ending year of comic collection stories'),
  'photonovel?': type('boolean').describe("Whether it's a photonovel collection"),
}).describe('Base comic collection, returned in search results')

export type ComicCollectionBase = typeof ComicCollectionBaseSchema.infer

export const ComicsFullSchema = type({
  uid: type('string').describe('Comics unique ID'),
  title: type('string').describe('Comics title'),
  'publishedYear?': type('number.integer').describe('Year the comics was published'),
  'publishedMonth?': type('number.integer').describe('Month the comics was published'),
  'publishedDay?': type('number.integer').describe('Day the comics was published'),
  'coverYear?': type('number.integer').describe('Cover publication year'),
  'coverMonth?': type('number.integer').describe('Cover publication month'),
  'coverDay?': type('number.integer').describe('Cover publication day'),
  'numberOfPages?': type('number.integer').describe('Number of pages'),
  'stardateFrom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Starting stardate of comic story'),
  'stardateTo?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Ending stardate of comic story'),
  'yearFrom?': type('number.integer').describe('Starting year of comic  story'),
  'yearTo?': type('number.integer').describe('Ending year of comic story'),
  'photonovel?': type('boolean').describe("Whether it's a photonovel"),
  'adaptation?': type('boolean').describe("Whether it's an adaptation of an episode or a movie"),
  'comicSeries?': type(ComicSeriesBaseSchema)
    .array()
    .describe('Comic series this comics is included in'),
  'writers?': type(StaffBaseSchema).array().describe('Writers involved in the comics'),
  'artists?': type(StaffBaseSchema).array().describe('Artists involved in the comics'),
  'editors?': type(StaffBaseSchema).array().describe('Editors involved in the comics'),
  'staff?': type(StaffBaseSchema).array().describe('Other staff involved in the comics'),
  'publishers?': type(CompanyBaseSchema).array().describe('Comics publishers'),
  'characters?': type(CharacterBaseSchema).array().describe('Characters appearing in the comics'),
  'references?': type(ReferenceSchema).array().describe('References'),
  'comicCollections?': type(ComicCollectionBaseSchema)
    .array()
    .describe('Comic collections this comics is included in'),
}).describe('Full comics, returned when queried using UID')

export type ComicsFull = typeof ComicsFullSchema.infer

export const ComicsBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'comics?': type(ComicsBaseSchema).array().describe('List of comics matching given criteria'),
}).describe('Response object for comics search')

export type ComicsBaseResponse = typeof ComicsBaseResponseSchema.infer

export const ComicsFullResponseSchema = type({ 'comics?': ComicsFullSchema }).describe(
  'Response object for single comics query',
)

export type ComicsFullResponse = typeof ComicsFullResponseSchema.infer

export const ComicCollectionHeaderSchema = type({
  uid: type('string').describe('Comic collection unique ID'),
  title: type('string').describe('Comic collection title'),
}).describe('Header comic collection, embedded in other objects')

export type ComicCollectionHeader = typeof ComicCollectionHeaderSchema.infer

export const ComicCollectionFullSchema = type({
  uid: type('string').describe('Comic collection unique ID'),
  title: type('string').describe('Comic collection title'),
  'publishedYear?': type('number.integer').describe('Year the comic collection was published'),
  'publishedMonth?': type('number.integer').describe('Month the comic collection was published'),
  'publishedDay?': type('number.integer').describe('Day the comic collection was published'),
  'coverYear?': type('number.integer').describe('Cover publication year'),
  'coverMonth?': type('number.integer').describe('Cover publication month'),
  'coverDay?': type('number.integer').describe('Cover publication day'),
  'numberOfPages?': type('number.integer').describe('Number of pages'),
  'stardateFrom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Starting stardate of comic collection stories'),
  'stardateTo?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Ending stardate of comic collection stories'),
  'yearFrom?': type('number.integer').describe('Starting year of comic collection stories'),
  'yearTo?': type('number.integer').describe('Ending year of comic collection stories'),
  'photonovel?': type('boolean').describe("Whether it's a photonovel collection"),
  'comicSeries?': type(ComicSeriesBaseSchema)
    .array()
    .describe('Comic series this comic collection is included in'),
  'writers?': type(StaffBaseSchema).array().describe('Writers involved in the comic collection'),
  'artists?': type(StaffBaseSchema).array().describe('Artists involved in the comic collection'),
  'editors?': type(StaffBaseSchema).array().describe('Editors involved in the comic collection'),
  'staff?': type(StaffBaseSchema).array().describe('Other staff involved in the comic collection'),
  'publishers?': type(CompanyBaseSchema).array().describe('Comic collection publishers'),
  'characters?': type(CharacterBaseSchema)
    .array()
    .describe('Characters appearing in the comic collection'),
  'references?': type(ReferenceSchema).array().describe('References'),
  'comics?': type(ComicsBaseSchema).array().describe('Comics included in this comic collection'),
}).describe('Full comic collection, returned when queried using UID')

export type ComicCollectionFull = typeof ComicCollectionFullSchema.infer

export const ComicCollectionBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'comicCollections?': type(ComicCollectionBaseSchema)
    .array()
    .describe('List of comic collections matching given criteria'),
}).describe('Response object for comic collections search')

export type ComicCollectionBaseResponse = typeof ComicCollectionBaseResponseSchema.infer

export const ComicCollectionFullResponseSchema = type({
  'comicCollection?': ComicCollectionFullSchema,
}).describe('Response object for single comic collection query')

export type ComicCollectionFullResponse = typeof ComicCollectionFullResponseSchema.infer

export const ComicSeriesHeaderSchema = type({
  uid: type('string').describe('Comic series unique ID'),
  title: type('string').describe('Comic series title'),
}).describe('Header book series, embedded in other objects')

export type ComicSeriesHeader = typeof ComicSeriesHeaderSchema.infer

export const ComicSeriesFullSchema = type({
  uid: type('string').describe('Comic series unique ID'),
  title: type('string').describe('Comic series title'),
  'publishedYearFrom?': type('number.integer').describe(
    'Year from which the comic series was published',
  ),
  'publishedMonthFrom?': type('number.integer').describe(
    'Month from which the comic series was published',
  ),
  'publishedDayFrom?': type('number.integer').describe(
    'Day from which the comic series was published',
  ),
  'publishedYearTo?': type('number.integer').describe(
    'Year to which the comic series was published',
  ),
  'publishedMonthTo?': type('number.integer').describe(
    'Month to which the comic series was published',
  ),
  'publishedDayTo?': type('number.integer').describe('Day to which the comic series was published'),
  'numberOfIssues?': type('number.integer').describe('Number of issues'),
  'stardateFrom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Starting stardate of comic series stories'),
  'stardateTo?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Ending stardate of comic series stories'),
  'yearFrom?': type('number.integer').describe('Starting year of comic series stories'),
  'yearTo?': type('number.integer').describe('Ending year of comic series stories'),
  'miniseries?': type('boolean').describe("Whether it's a miniseries"),
  'photonovelSeries?': type('boolean').describe("Whether it's a photonovel series"),
  'parentSeries?': type(ComicSeriesBaseSchema)
    .array()
    .describe('Comic series this comic series is included in'),
  'childSeries?': type(ComicSeriesBaseSchema)
    .array()
    .describe('Child comic series included in this comic series'),
  'publishers?': type(CompanyBaseSchema)
    .array()
    .describe('Companies that published this comic series'),
  'comics?': type(ComicsBaseSchema).array().describe('Comics included in this comic series'),
}).describe('Full comic series, returned when queried using UID')

export type ComicSeriesFull = typeof ComicSeriesFullSchema.infer

export const ComicSeriesBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'comicSeries?': type(ComicSeriesBaseSchema)
    .array()
    .describe('List of comic series matching given criteria'),
}).describe('Response object for comic series search')

export type ComicSeriesBaseResponse = typeof ComicSeriesBaseResponseSchema.infer

export const ComicSeriesFullResponseSchema = type({
  'comicSeries?': ComicSeriesFullSchema,
}).describe('Response object for single comic series query')

export type ComicSeriesFullResponse = typeof ComicSeriesFullResponseSchema.infer

export const ComicStripHeaderSchema = type({
  uid: type('string').describe('Comic strip unique ID'),
  title: type('string').describe('Comic strip title'),
}).describe('Header comic strip, embedded in other objects')

export type ComicStripHeader = typeof ComicStripHeaderSchema.infer

export const ComicStripBaseSchema = type({
  uid: type('string').describe('Comic strip unique ID'),
  title: type('string').describe('Comic strip title'),
  'periodical?': type('string').describe(
    'Title of the periodical the comic strip was published in',
  ),
  'publishedYearFrom?': type('number.integer').describe(
    'Year from which the comic strip was published',
  ),
  'publishedMonthFrom?': type('number.integer').describe(
    'Month from which the comic strip was published',
  ),
  'publishedDayFrom?': type('number.integer').describe(
    'Day from which the comic strip was published',
  ),
  'publishedYearTo?': type('number.integer').describe(
    'Year to which the comic strip was published',
  ),
  'publishedMonthTo?': type('number.integer').describe(
    'Month to which the comic strip was published',
  ),
  'publishedDayTo?': type('number.integer').describe('Day to which the comic strip was published'),
  'numberOfPages?': type('number.integer').describe('Number of pages'),
  'yearFrom?': type('number.integer').describe('Starting year of comic strip story'),
  'yearTo?': type('number.integer').describe('Ending year of comic strip story'),
}).describe('Base comic strip, returned in search results')

export type ComicStripBase = typeof ComicStripBaseSchema.infer

export const ComicStripFullSchema = type({
  uid: type('string').describe('Comic strip unique ID'),
  title: type('string').describe('Comic strip title'),
  'periodical?': type('string').describe(
    'Title of the periodical the comic strip was published in',
  ),
  'publishedYearFrom?': type('number.integer').describe(
    'Year from which the comic strip was published',
  ),
  'publishedMonthFrom?': type('number.integer').describe(
    'Month from which the comic strip was published',
  ),
  'publishedDayFrom?': type('number.integer').describe(
    'Day from which the comic strip was published',
  ),
  'publishedYearTo?': type('number.integer').describe(
    'Year to which the comic strip was published',
  ),
  'publishedMonthTo?': type('number.integer').describe(
    'Month to which the comic strip was published',
  ),
  'publishedDayTo?': type('number.integer').describe('Day to which the comic strip was published'),
  'numberOfPages?': type('number.integer').describe('Number of pages'),
  'yearFrom?': type('number.integer').describe('Starting year of comic strip stories'),
  'yearTo?': type('number.integer').describe('Ending year of comic strip stories'),
  'comicSeries?': type(ComicSeriesBaseSchema)
    .array()
    .describe('Comic series this comic strip is included in'),
  'writers?': type(StaffBaseSchema).array().describe('Writers involved in the comic strip'),
  'artists?': type(StaffBaseSchema).array().describe('Artists involved in the comic strip'),
  'characters?': type(CharacterBaseSchema)
    .array()
    .describe('Characters appearing in the comic strip'),
}).describe('Full comic strip, returned when queried using UID')

export type ComicStripFull = typeof ComicStripFullSchema.infer

export const ComicStripBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'comicStrips?': type(ComicStripBaseSchema)
    .array()
    .describe('List of comic strips matching given criteria'),
}).describe('Response object for comic strip search')

export type ComicStripBaseResponse = typeof ComicStripBaseResponseSchema.infer

export const ComicStripFullResponseSchema = type({ 'comicStrip?': ComicStripFullSchema }).describe(
  'Response object for single comic strip query',
)

export type ComicStripFullResponse = typeof ComicStripFullResponseSchema.infer

export const CompanyFullSchema = type({
  uid: type('string').describe('Company unique ID'),
  name: type('string').describe('Company name'),
  'broadcaster?': type('boolean').describe("Whether it's a broadcaster"),
  'collectibleCompany?': type('boolean').describe("Whether it's a collectible company"),
  'conglomerate?': type('boolean').describe("Whether it's a conglomerate"),
  'digitalVisualEffectsCompany?': type('boolean').describe(
    "Whether it's a digital visual effects company",
  ),
  'distributor?': type('boolean').describe("Whether it's a distributor"),
  'gameCompany?': type('boolean').describe("Whether it's a game company"),
  'filmEquipmentCompany?': type('boolean').describe("Whether it's a film equipment company"),
  'makeUpEffectsStudio?': type('boolean').describe("Whether it's a make-up effects studio"),
  'mattePaintingCompany?': type('boolean').describe("Whether it's a matte painting company"),
  'modelAndMiniatureEffectsCompany?': type('boolean').describe(
    "Whether it's a model and miniature effects company",
  ),
  'postProductionCompany?': type('boolean').describe("Whether it's a post-production company"),
  'productionCompany?': type('boolean').describe("Whether it's a production company"),
  'propCompany?': type('boolean').describe("Whether it's a prop company"),
  'recordLabel?': type('boolean').describe("Whether it's a record label"),
  'specialEffectsCompany?': type('boolean').describe("Whether it's a special effects company"),
  'tvAndFilmProductionCompany?': type('boolean').describe(
    "Whether it's a TV and film production company",
  ),
  'videoGameCompany?': type('boolean').describe("Whether it's a video game company"),
}).describe('Full company, returned when queried using UID')

export type CompanyFull = typeof CompanyFullSchema.infer

export const CompanyHeaderSchema = type({
  uid: type('string').describe('Company unique ID'),
  name: type('string').describe('Company title'),
}).describe('Header company, embedded in other objects')

export type CompanyHeader = typeof CompanyHeaderSchema.infer

export const CompanyBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'companies?': type(CompanyBaseSchema)
    .array()
    .describe('List of companies matching given criteria'),
}).describe('Response object for companies search')

export type CompanyBaseResponse = typeof CompanyBaseResponseSchema.infer

export const CompanyFullResponseSchema = type({ 'company?': CompanyFullSchema }).describe(
  'Response object for single company query',
)

export type CompanyFullResponse = typeof CompanyFullResponseSchema.infer

export const ConflictBaseSchema = type({
  uid: type('string').describe('Conflict unique ID'),
  name: type('string').describe('Conflict name'),
  'yearFrom?': type('number.integer').describe('Starting year of the conflict'),
  'yearTo?': type('number.integer').describe('Ending year of the conflict'),
  'earthConflict?': type('boolean').describe('Whether it was an Earth conflict'),
  'federationWar?': type('boolean').describe(
    'Whether this conflict is part of war involving Federation',
  ),
  'klingonWar?': type('boolean').describe(
    'Whether this conflict is part of war involving the Klingons',
  ),
  'dominionWarBattle?': type('boolean').describe('Whether this conflict is a Dominion war battle'),
  'alternateReality?': type('boolean').describe('Whether this conflict is from alternate reality'),
}).describe('Base conflict, returned in search results')

export type ConflictBase = typeof ConflictBaseSchema.infer

export const LocationBaseSchema = type({
  uid: type('string').describe('Location unique ID'),
  name: type('string').describe('Location name'),
  'earthlyLocation?': type('boolean').describe("Whether it's an earthly location"),
  'fictionalLocation?': type('boolean').describe("Whether it's a fictional location"),
  'religiousLocation?': type('boolean').describe("Whether it's a religious location"),
  'geographicalLocation?': type('boolean').describe("Whether it's a geographical location"),
  'bodyOfWater?': type('boolean').describe("Whether it's a body of water"),
  'country?': type('boolean').describe("Whether it's a country"),
  'subnationalEntity?': type('boolean').describe("Whether it's a subnational entity"),
  'settlement?': type('boolean').describe("Whether it's a settlement"),
  'usSettlement?': type('boolean').describe("Whether it's a US settlement"),
  'bajoranSettlement?': type('boolean').describe("Whether it's a Bajoran settlement"),
  'colony?': type('boolean').describe("Whether it's a colony"),
  'landform?': type('boolean').describe("Whether it's a landform"),
  'landmark?': type('boolean').describe("Whether it's a landmark"),
  'road?': type('boolean').describe("Whether it's a road"),
  'structure?': type('boolean').describe("Whether it's a structure"),
  'shipyard?': type('boolean').describe("Whether it's a shipyard"),
  'buildingInterior?': type('boolean').describe("Whether it's a building interior"),
  'establishment?': type('boolean').describe("Whether it's a establishment"),
  'medicalEstablishment?': type('boolean').describe("Whether it's a medical establishment"),
  'ds9Establishment?': type('boolean').describe("Whether it's a DS9 establishment"),
  'school?': type('boolean').describe("Whether it's a school"),
  'mirror?': type('boolean').describe('Whether this location is from mirror universe'),
  'alternateReality?': type('boolean').describe('Whether this location is from alternate reality'),
}).describe('Base location, returned in search results')

export type LocationBase = typeof LocationBaseSchema.infer

export const ConflictFullSchema = type({
  uid: type('string').describe('Conflict unique ID'),
  name: type('string').describe('Conflict name'),
  'yearFrom?': type('number.integer').describe('Starting year of the conflict'),
  'yearTo?': type('number.integer').describe('Ending year of the conflict'),
  'earthConflict?': type('boolean').describe('Whether it is an Earth conflict'),
  'federationWar?': type('boolean').describe(
    'Whether this conflict is a part of war involving Federation',
  ),
  'klingonWar?': type('boolean').describe(
    'Whether this conflict is a part of war involving the Klingons',
  ),
  'dominionWarBattle?': type('boolean').describe('Whether this conflict is a Dominion war battle'),
  'alternateReality?': type('boolean').describe('Whether this conflict is from alternate reality'),
  'locations?': type(LocationBaseSchema).array().describe('Locations this conflict occurred at'),
  'firstSideBelligerents?': type(OrganizationBaseSchema)
    .array()
    .describe('Organization involved in conflict on first side'),
  'firstSideCommanders?': type(CharacterBaseSchema)
    .array()
    .describe('Commanders involved in conflict on first side'),
  'secondSideBelligerents?': type(OrganizationBaseSchema)
    .array()
    .describe('Organization involved in conflict on second side'),
  'secondSideCommanders?': type(CharacterBaseSchema)
    .array()
    .describe('Commanders involved in conflict on second side'),
}).describe('Base conflict, returned in search results')

export type ConflictFull = typeof ConflictFullSchema.infer

export const ConflictHeaderSchema = type({
  uid: type('string').describe('Conflict unique ID'),
  name: type('string').describe('Conflict name'),
}).describe('Header conflict, embedded in other objects')

export type ConflictHeader = typeof ConflictHeaderSchema.infer

export const ConflictBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'conflicts?': type(ConflictBaseSchema)
    .array()
    .describe('List of conflicts matching given criteria'),
}).describe('Response object for conflicts search')

export type ConflictBaseResponse = typeof ConflictBaseResponseSchema.infer

export const ConflictFullResponseSchema = type({ 'conflict?': ConflictFullSchema }).describe(
  'Response object for single conflict query',
)

export type ConflictFullResponse = typeof ConflictFullResponseSchema.infer

export const ContentLanguageSchema = type({
  'uid?': type('string').describe('Language unique ID'),
  'name?': type('string').describe('Language name'),
  'iso6391Code?': type('string').describe('ISO 639-1 code'),
}).describe('Rating of video release, etc.')

export type ContentLanguage = typeof ContentLanguageSchema.infer

export const ContentRatingSystemSchema = type
  .enumerated(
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
  )
  .describe('Content rating system')

export type ContentRatingSystem = typeof ContentRatingSystemSchema.infer

export const ContentRatingSchema = type({
  'uid?': type('string').describe('Rating unique ID'),
  'contentRatingSystem?': ContentRatingSystemSchema,
  'rating?': type('string').describe('Rating within specified content rating system'),
}).describe('Rating of video release, etc.')

export type ContentRating = typeof ContentRatingSchema.infer

export const CountrySchema = type({
  'uid?': type('string').describe('Country unique ID'),
  'name?': type('string').describe('Country name'),
  'iso31661Alpha2Code?': type('string').describe('ISO 3166-1 alpha-2 code'),
}).describe('Real-world country')

export type Country = typeof CountrySchema.infer

export const ElementHeaderSchema = type({
  uid: type('string').describe('Element unique ID'),
  name: type('string').describe('Element name'),
}).describe('Header element, embedded in other objects')

export type ElementHeader = typeof ElementHeaderSchema.infer

export const ElementBaseSchema = type({
  uid: type('string').describe('Element unique ID'),
  name: type('string').describe('Element name'),
  'symbol?': type('string').describe('Element symbol'),
  'atomicNumber?': type('number.integer').describe('Element atomic number'),
  'atomicWeight?': type('number.integer').describe('Element atomic weight'),
  'transuranium?': type('boolean').describe("Whether it's a transuranium"),
  'gammaSeries?': type('boolean').describe('Whether it belongs to Gamma series'),
  'hypersonicSeries?': type('boolean').describe('Whether it belongs to Hypersonic series'),
  'megaSeries?': type('boolean').describe('Whether it belongs to Mega series'),
  'omegaSeries?': type('boolean').describe('Whether it belongs to Omega series'),
  'transonicSeries?': type('boolean').describe('Whether it belongs to Transonic series'),
  'worldSeries?': type('boolean').describe('Whether it belongs to World series'),
}).describe('Base element, returned in search results')

export type ElementBase = typeof ElementBaseSchema.infer

export const ElementFullSchema = type({
  uid: type('string').describe('Element unique ID'),
  name: type('string').describe('Element name'),
  'symbol?': type('string').describe('Element symbol'),
  'atomicNumber?': type('number.integer').describe('Element atomic number'),
  'atomicWeight?': type('number.integer').describe('Element atomic weight'),
  'transuranium?': type('boolean').describe("Whether it's a transuranium"),
  'gammaSeries?': type('boolean').describe('Whether it belongs to Gamma series'),
  'hypersonicSeries?': type('boolean').describe('Whether it belongs to Hypersonic series'),
  'megaSeries?': type('boolean').describe('Whether it belongs to Mega series'),
  'omegaSeries?': type('boolean').describe('Whether it belongs to Omega series'),
  'transonicSeries?': type('boolean').describe('Whether it belongs to Transonic series'),
  'worldSeries?': type('boolean').describe('Whether it belongs to World series'),
}).describe('Full element, returned when queried using UID')

export type ElementFull = typeof ElementFullSchema.infer

export const ElementBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'elements?': type(ElementBaseSchema).array().describe('List of elements matching given criteria'),
}).describe('Response object for elements search')

export type ElementBaseResponse = typeof ElementBaseResponseSchema.infer

export const ElementFullResponseSchema = type({ 'element?': ElementFullSchema }).describe(
  'Response object for single element query',
)

export type ElementFullResponse = typeof ElementFullResponseSchema.infer

export const EpisodeHeaderSchema = type({
  uid: type('string').describe('Episode unique ID'),
  title: type('string').describe('Episode title'),
}).describe('Header episode, embedded in other objects')

export type EpisodeHeader = typeof EpisodeHeaderSchema.infer

export const SeriesBaseSchema = type({
  uid: type('string').describe('Series unique ID'),
  title: type('string').describe('Series title'),
  abbreviation: type('string').describe('Series abbreviation'),
  'productionStartYear?': type('number.integer').describe('Year the series production started'),
  'productionEndYear?': type('number.integer').describe('Year the series production ended'),
  'originalRunStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the series originally ran from'),
  'originalRunEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the series originally ran to'),
  'seasonsCount?': type('number.integer').describe('Number of seasons'),
  'episodesCount?': type('number.integer').describe('Number of episodes'),
  'featureLengthEpisodesCount?': type('number.integer').describe(
    'Number of feature length episodes',
  ),
  'productionCompany?': CompanyHeaderSchema,
  'originalBroadcaster?': CompanyHeaderSchema,
}).describe('Base series, returned in search results')

export type SeriesBase = typeof SeriesBaseSchema.infer

export const SeasonBaseSchema = type({
  uid: type('string').describe('Season unique ID'),
  title: type('string').describe('Season title'),
  'series?': SeriesHeaderSchema,
  'seasonNumber?': type('number.integer').describe('Season number in series'),
  'numberOfEpisodes?': type('number.integer').describe('Number of episodes in this season'),
}).describe('Base season, returned in search results')

export type SeasonBase = typeof SeasonBaseSchema.infer

export const EpisodeFullSchema = type({
  uid: type('string').describe('Episode unique ID'),
  title: type('string').describe('Episode title'),
  'titleGerman?': type('string').describe('Episode title in German'),
  'titleItalian?': type('string').describe('Episode title in Italian'),
  'titleJapanese?': type('string').describe('Episode title in Japanese'),
  'series?': SeriesBaseSchema,
  'season?': SeasonBaseSchema,
  'seasonNumber?': type('number.integer').describe('Season number'),
  'episodeNumber?': type('number.integer').describe('Episode number in season'),
  'productionSerialNumber?': type('string').describe('Production serial number'),
  'featureLength?': type('boolean').describe("Whether it's a feature length episode"),
  'stardateFrom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Starting stardate of episode story'),
  'stardateTo?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Ending stardate of episode story'),
  'yearFrom?': type('number.integer').describe('Starting year of episode story'),
  'yearTo?': type('number.integer').describe('Ending year of episode story'),
  'usAirDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the episode was first aired in the United States'),
  'finalScriptDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the episode script was completed'),
  'writers?': type(StaffBaseSchema).array().describe('Writers involved in the episode'),
  'teleplayAuthors?': type(StaffBaseSchema)
    .array()
    .describe('Teleplay authors involved in the episode'),
  'storyAuthors?': type(StaffBaseSchema).array().describe('Story authors involved in the episode'),
  'directors?': type(StaffBaseSchema).array().describe('Directors authors involved in the episode'),
  'performers?': type(PerformerBaseSchema).array().describe('Performers appearing in the episode'),
  'stuntPerformers?': type(PerformerBaseSchema)
    .array()
    .describe('Stunt performers appearing in the episode'),
  'standInPerformers?': type(PerformerBaseSchema)
    .array()
    .describe('Stand-in performers appearing in the episode'),
  'characters?': type(CharacterBaseSchema).array().describe('Characters appearing in the episode'),
}).describe('Full episode, returned when queried using UID')

export type EpisodeFull = typeof EpisodeFullSchema.infer

export const EpisodeBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'episodes?': type(EpisodeBaseSchema).array().describe('List of episodes matching given criteria'),
}).describe('Response object for episodes search')

export type EpisodeBaseResponse = typeof EpisodeBaseResponseSchema.infer

export const EpisodeFullResponseSchema = type({ 'episode?': EpisodeFullSchema }).describe(
  'Response object for single episode query',
)

export type EpisodeFullResponse = typeof EpisodeFullResponseSchema.infer

export const ErrorSchema = type({
  'code?': type('string').describe('Error code'),
  'message?': type('string').describe('Error message'),
}).describe('Error object')

export type Error = typeof ErrorSchema.infer

export const FoodHeaderSchema = type({
  uid: type('string').describe('Food unique ID'),
  name: type('string').describe('Food name'),
}).describe('Header food, embedded in other objects')

export type FoodHeader = typeof FoodHeaderSchema.infer

export const FoodBaseSchema = type({
  uid: type('string').describe('Food unique ID'),
  name: type('string').describe('Food name'),
  'earthlyOrigin?': type('boolean').describe("Whether it's of earthly origin"),
  'dessert?': type('boolean').describe("Whether it's a dessert"),
  'fruit?': type('boolean').describe("Whether it's a fruit"),
  'herbOrSpice?': type('boolean').describe("Whether it's a herb or a spice"),
  'sauce?': type('boolean').describe("Whether it's a sauce"),
  'soup?': type('boolean').describe("Whether it's a soup"),
  'beverage?': type('boolean').describe("Whether it's a beverage"),
  'alcoholicBeverage?': type('boolean').describe("Whether it's an alcoholic beverage"),
  'juice?': type('boolean').describe("Whether it's a juice"),
  'tea?': type('boolean').describe("Whether it's a tea"),
}).describe('Base food, returned in search results')

export type FoodBase = typeof FoodBaseSchema.infer

export const FoodFullSchema = type({
  uid: type('string').describe('Food unique ID'),
  name: type('string').describe('Food name'),
  'earthlyOrigin?': type('boolean').describe("Whether it's of earthly origin"),
  'dessert?': type('boolean').describe("Whether it's a dessert"),
  'fruit?': type('boolean').describe("Whether it's a fruit"),
  'herbOrSpice?': type('boolean').describe("Whether it's an herb or a spice"),
  'sauce?': type('boolean').describe("Whether it's a sauce"),
  'soup?': type('boolean').describe("Whether it's a soup"),
  'beverage?': type('boolean').describe("Whether it's a beverage"),
  'alcoholicBeverage?': type('boolean').describe("Whether it's an alcoholic beverage"),
  'juice?': type('boolean').describe("Whether it's a juice"),
  'tea?': type('boolean').describe("Whether it's a tea"),
}).describe('Full food, returned when queried using UID')

export type FoodFull = typeof FoodFullSchema.infer

export const FoodBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'foods?': type(FoodBaseSchema).array().describe('List of foods matching given criteria'),
}).describe('Response object for foods search')

export type FoodBaseResponse = typeof FoodBaseResponseSchema.infer

export const FoodFullResponseSchema = type({ 'food?': FoodFullSchema }).describe(
  'Response object for single food query',
)

export type FoodFullResponse = typeof FoodFullResponseSchema.infer

export const GenreSchema = type({
  'uid?': type('string').describe('Genre unique ID'),
  'name?': type('string').describe('Genre name'),
}).describe('Genre of video games')

export type Genre = typeof GenreSchema.infer

export const LiteratureHeaderSchema = type({
  uid: type('string').describe('Literature unique ID'),
  title: type('string').describe('Literature title'),
}).describe('Header literature, embedded in other objects')

export type LiteratureHeader = typeof LiteratureHeaderSchema.infer

export const LiteratureBaseSchema = type({
  uid: type('string').describe('Literature unique ID'),
  title: type('string').describe('Literature title'),
  'earthlyOrigin?': type('boolean').describe("Whether it's of earthly origin"),
  'shakespeareanWork?': type('boolean').describe("Whether it's a Shakespearean work"),
  'report?': type('boolean').describe("Whether it's a report"),
  'scientificLiterature?': type('boolean').describe("Whether it's a scientific literature"),
  'technicalManual?': type('boolean').describe("Whether it's a technical manual"),
  'religiousLiterature?': type('boolean').describe("Whether it's a religious literature"),
}).describe('Base literature, returned in search results')

export type LiteratureBase = typeof LiteratureBaseSchema.infer

export const LiteratureFullSchema = type({
  uid: type('string').describe('Literature unique ID'),
  title: type('string').describe('Literature title'),
  'earthlyOrigin?': type('boolean').describe("Whether it's of earthly origin"),
  'shakespeareanWork?': type('boolean').describe("Whether it's a Shakespearean work"),
  'report?': type('boolean').describe("Whether it's a report"),
  'scientificLiterature?': type('boolean').describe("Whether it's a scientific literature"),
  'technicalManual?': type('boolean').describe("Whether it's a technical manual"),
  'religiousLiterature?': type('boolean').describe("Whether it's a religious literature"),
}).describe('Full literature, returned when queried using UID')

export type LiteratureFull = typeof LiteratureFullSchema.infer

export const LiteratureBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'literature?': type(LiteratureBaseSchema)
    .array()
    .describe('List of literature matching given criteria'),
}).describe('Response object for literature search')

export type LiteratureBaseResponse = typeof LiteratureBaseResponseSchema.infer

export const LiteratureFullResponseSchema = type({ 'literature?': LiteratureFullSchema }).describe(
  'Response object for single literature query',
)

export type LiteratureFullResponse = typeof LiteratureFullResponseSchema.infer

export const LocationHeaderSchema = type({
  uid: type('string').describe('Location unique ID'),
  name: type('string').describe('Location name'),
}).describe('Header location, embedded in other objects')

export type LocationHeader = typeof LocationHeaderSchema.infer

export const LocationFullSchema = type({
  uid: type('string').describe('Location unique ID'),
  name: type('string').describe('Location name'),
  'earthlyLocation?': type('boolean').describe("Whether it's an earthly location"),
  'fictionalLocation?': type('boolean').describe("Whether it's a fictional location"),
  'religiousLocation?': type('boolean').describe("Whether it's a religious location"),
  'geographicalLocation?': type('boolean').describe("Whether it's a geographical location"),
  'bodyOfWater?': type('boolean').describe("Whether it's a body of water"),
  'country?': type('boolean').describe("Whether it's a country"),
  'subnationalEntity?': type('boolean').describe("Whether it's a subnational entity"),
  'settlement?': type('boolean').describe("Whether it's a settlement"),
  'usSettlement?': type('boolean').describe("Whether it's a US settlement"),
  'bajoranSettlement?': type('boolean').describe("Whether it's a Bajoran settlement"),
  'colony?': type('boolean').describe("Whether it's a colony"),
  'landform?': type('boolean').describe("Whether it's a landform"),
  'landmark?': type('boolean').describe("Whether it's a landmark"),
  'road?': type('boolean').describe("Whether it's a road"),
  'structure?': type('boolean').describe("Whether it's a structure"),
  'shipyard?': type('boolean').describe("Whether it's a shipyard"),
  'buildingInterior?': type('boolean').describe("Whether it's a building interior"),
  'establishment?': type('boolean').describe("Whether it's a establishment"),
  'medicalEstablishment?': type('boolean').describe("Whether it's a medical establishment"),
  'ds9Establishment?': type('boolean').describe("Whether it's a DS9 establishment"),
  'school?': type('boolean').describe("Whether it's a school"),
  'mirror?': type('boolean').describe('Whether this location is from mirror universe'),
  'alternateReality?': type('boolean').describe('Whether this location is from alternate reality'),
}).describe('Full location, returned when queried using UID')

export type LocationFull = typeof LocationFullSchema.infer

export const LocationBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'locations?': type(LocationBaseSchema)
    .array()
    .describe('List of locations matching given criteria'),
}).describe('Response object for locations search')

export type LocationBaseResponse = typeof LocationBaseResponseSchema.infer

export const LocationFullResponseSchema = type({ 'location?': LocationFullSchema }).describe(
  'Response object for single location query',
)

export type LocationFullResponse = typeof LocationFullResponseSchema.infer

export const MagazineHeaderSchema = type({
  uid: type('string').describe('Magazine unique ID'),
  title: type('string').describe('Magazine title'),
}).describe('Header magazine, embedded in other objects')

export type MagazineHeader = typeof MagazineHeaderSchema.infer

export const MagazineBaseSchema = type({
  uid: type('string').describe('Magazine unique ID'),
  title: type('string').describe('Magazine title'),
  'publishedYear?': type('number.integer').describe('Year the magazine was published'),
  'publishedMonth?': type('number.integer').describe('Month the magazine was published'),
  'publishedDay?': type('number.integer').describe('Day the magazine was published'),
  'coverYear?': type('number.integer').describe('Cover publication year'),
  'coverMonth?': type('number.integer').describe('Cover publication month'),
  'coverDay?': type('number.integer').describe('Cover publication day'),
  'numberOfPages?': type('number.integer').describe('Number of pages'),
  'issueNumber?': type('string').describe('Magazine issue number'),
}).describe('Base magazine, returned in search results')

export type MagazineBase = typeof MagazineBaseSchema.infer

export const MagazineSeriesBaseSchema = type({
  uid: type('string').describe('Magazine series unique ID'),
  title: type('string').describe('Magazine series title'),
  'publishedYearFrom?': type('number.integer').describe(
    'Year from which the magazine series was published',
  ),
  'publishedMonthFrom?': type('number.integer').describe(
    'Month from which the magazine series was published',
  ),
  'publishedYearTo?': type('number.integer').describe(
    'Year to which the magazine series was published',
  ),
  'publishedMonthTo?': type('number.integer').describe(
    'Month to which the magazine series was published',
  ),
  'numberOfIssues?': type('number.integer').describe('Number of issues'),
}).describe('Base magazine series, returned in search results')

export type MagazineSeriesBase = typeof MagazineSeriesBaseSchema.infer

export const MagazineFullSchema = type({
  uid: type('string').describe('Magazine unique ID'),
  title: type('string').describe('Magazine title'),
  'publishedYear?': type('number.integer').describe('Year the magazine was published'),
  'publishedMonth?': type('number.integer').describe('Month the magazine was published'),
  'publishedDay?': type('number.integer').describe('Day the magazine was published'),
  'coverYear?': type('number.integer').describe('Cover publication year'),
  'coverMonth?': type('number.integer').describe('Cover publication month'),
  'coverDay?': type('number.integer').describe('Cover publication day'),
  'numberOfPages?': type('number.integer').describe('Number of pages'),
  'issueNumber?': type('string').describe('Magazine issue number'),
  'magazineSeries?': type(MagazineSeriesBaseSchema)
    .array()
    .describe('Magazine series this magazine is included in'),
  'editors?': type(StaffBaseSchema).array().describe('Editors involved in the magazine'),
  'publishers?': type(CompanyBaseSchema).array().describe('Magazine publishers'),
}).describe('Full magazine, returned when queried using UID')

export type MagazineFull = typeof MagazineFullSchema.infer

export const MagazineBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'magazines?': type(MagazineBaseSchema)
    .array()
    .describe('List of magazines matching given criteria'),
}).describe('Response object for magazine search')

export type MagazineBaseResponse = typeof MagazineBaseResponseSchema.infer

export const MagazineFullResponseSchema = type({ 'magazine?': MagazineFullSchema }).describe(
  'Response object for single magazine query',
)

export type MagazineFullResponse = typeof MagazineFullResponseSchema.infer

export const MagazineSeriesHeaderSchema = type({
  uid: type('string').describe('Magazine series unique ID'),
  title: type('string').describe('Magazine series title'),
}).describe('Header book series, embedded in other objects')

export type MagazineSeriesHeader = typeof MagazineSeriesHeaderSchema.infer

export const MagazineSeriesFullSchema = type({
  uid: type('string').describe('Magazine series unique ID'),
  title: type('string').describe('Magazine series title'),
  'publishedYearFrom?': type('number.integer').describe(
    'Year from which the magazine series was published',
  ),
  'publishedMonthFrom?': type('number.integer').describe(
    'Month from which the magazine series was published',
  ),
  'publishedYearTo?': type('number.integer').describe(
    'Year to which the magazine series was published',
  ),
  'publishedMonthTo?': type('number.integer').describe(
    'Month to which the magazine series was published',
  ),
  'numberOfIssues?': type('number.integer').describe('Number of issues'),
  'publishers?': type(CompanyBaseSchema)
    .array()
    .describe('Companies that published this magazine series'),
  'editors?': type(StaffBaseSchema).array().describe('Editors involved in the magazine series'),
  'magazines?': type(MagazineBaseSchema)
    .array()
    .describe('Magazines included in this magazine series'),
}).describe('Full magazine series, returned when queried using UID')

export type MagazineSeriesFull = typeof MagazineSeriesFullSchema.infer

export const MagazineSeriesBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'magazineSeries?': type(MagazineSeriesBaseSchema)
    .array()
    .describe('List of magazine series matching given criteria'),
}).describe('Response object for magazine series search')

export type MagazineSeriesBaseResponse = typeof MagazineSeriesBaseResponseSchema.infer

export const MagazineSeriesFullResponseSchema = type({
  'magazineSeries?': MagazineSeriesFullSchema,
}).describe('Response object for single magazine series query')

export type MagazineSeriesFullResponse = typeof MagazineSeriesFullResponseSchema.infer

export const MaterialHeaderSchema = type({
  uid: type('string').describe('Material unique ID'),
  name: type('string').describe('Material name'),
}).describe('Header material, embedded in other objects')

export type MaterialHeader = typeof MaterialHeaderSchema.infer

export const MaterialBaseSchema = type({
  uid: type('string').describe('Material unique ID'),
  name: type('string').describe('Material name'),
  'chemicalCompound?': type('boolean').describe("Whether it's a chemical compound"),
  'biochemicalCompound?': type('boolean').describe("Whether it's a biochemical compound"),
  'drug?': type('boolean').describe("Whether it's a drug"),
  'poisonousSubstance?': type('boolean').describe("Whether it's a poisonous substance"),
  'explosive?': type('boolean').describe("Whether it's an explosive"),
  'gemstone?': type('boolean').describe("Whether it's a gemstone"),
  'alloyOrComposite?': type('boolean').describe("Whether it's an alloy or a composite"),
  'fuel?': type('boolean').describe("Whether it's a fuel"),
  'mineral?': type('boolean').describe("Whether it's a mineral"),
  'preciousMaterial?': type('boolean').describe("Whether it's a precious material"),
}).describe('Base material, returned in search results')

export type MaterialBase = typeof MaterialBaseSchema.infer

export const MaterialFullSchema = type({
  uid: type('string').describe('Material unique ID'),
  name: type('string').describe('Material name'),
  'chemicalCompound?': type('boolean').describe("Whether it's a chemical compound"),
  'biochemicalCompound?': type('boolean').describe("Whether it's a biochemical compound"),
  'drug?': type('boolean').describe("Whether it's a drug"),
  'poisonousSubstance?': type('boolean').describe("Whether it's a poisonous substance"),
  'explosive?': type('boolean').describe("Whether it's an explosive"),
  'gemstone?': type('boolean').describe("Whether it's a gemstone"),
  'alloyOrComposite?': type('boolean').describe("Whether it's an alloy or a composite"),
  'fuel?': type('boolean').describe("Whether it's a fuel"),
  'mineral?': type('boolean').describe("Whether it's a mineral"),
  'preciousMaterial?': type('boolean').describe("Whether it's a precious material"),
}).describe('Full material, returned when queried using UID')

export type MaterialFull = typeof MaterialFullSchema.infer

export const MaterialBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'materials?': type(MaterialBaseSchema)
    .array()
    .describe('List of materials matching given criteria'),
}).describe('Response object for materials search')

export type MaterialBaseResponse = typeof MaterialBaseResponseSchema.infer

export const MaterialFullResponseSchema = type({ 'material?': MaterialFullSchema }).describe(
  'Response object for single material query',
)

export type MaterialFullResponse = typeof MaterialFullResponseSchema.infer

export const MedicalConditionHeaderSchema = type({
  uid: type('string').describe('Medical condition unique ID'),
  name: type('string').describe('Medical condition name'),
}).describe('Header medical condition, embedded in other objects')

export type MedicalConditionHeader = typeof MedicalConditionHeaderSchema.infer

export const MedicalConditionBaseSchema = type({
  uid: type('string').describe('Medical condition unique ID'),
  name: type('string').describe('Medical condition name'),
  'psychologicalCondition?': type('boolean').describe("Whether it's a psychological condition"),
}).describe('Base medical condition, returned in search results')

export type MedicalConditionBase = typeof MedicalConditionBaseSchema.infer

export const MedicalConditionFullSchema = type({
  uid: type('string').describe('Medical condition unique ID'),
  name: type('string').describe('Medical condition name'),
  'psychologicalCondition?': type('boolean').describe("Whether it's a psychological condition"),
}).describe('Full medical condition, returned when queried using UID')

export type MedicalConditionFull = typeof MedicalConditionFullSchema.infer

export const MedicalConditionBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'medicalConditions?': type(MedicalConditionBaseSchema)
    .array()
    .describe('List of medical conditions matching given criteria'),
}).describe('Response object for medical conditions search')

export type MedicalConditionBaseResponse = typeof MedicalConditionBaseResponseSchema.infer

export const MedicalConditionFullResponseSchema = type({
  'medicalCondition?': MedicalConditionFullSchema,
}).describe('Response object for single medical condition query')

export type MedicalConditionFullResponse = typeof MedicalConditionFullResponseSchema.infer

export const MovieHeaderSchema = type({
  uid: type('string').describe('Movie unique ID'),
  title: type('string').describe('Movie title'),
}).describe('Header movie, embedded in other objects')

export type MovieHeader = typeof MovieHeaderSchema.infer

export const MovieFullSchema = type({
  uid: type('string').describe('Movie unique ID'),
  title: type('string').describe('Movie title'),
  'mainDirector?': StaffBaseSchema,
  'titleBulgarian?': type('string').describe('Movie title in Bulgarian'),
  'titleCatalan?': type('string').describe('Movie title in Catalan'),
  'titleChineseTraditional?': type('string').describe('Movie title in Chinese traditional'),
  'titleGerman?': type('string').describe('Movie title in German'),
  'titleItalian?': type('string').describe('Movie title in Italian'),
  'titleJapanese?': type('string').describe('Movie title in Japanese'),
  'titlePolish?': type('string').describe('Movie title in Polish'),
  'titleRussian?': type('string').describe('Movie title in Russian'),
  'titleSerbian?': type('string').describe('Movie title in Serbian'),
  'titleSpanish?': type('string').describe('Movie title in Spanish'),
  'stardateFrom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Starting stardate of movie story'),
  'stardateTo?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Ending stardate of movie story'),
  'yearFrom?': type('number.integer').describe('Starting year of movie story'),
  'yearTo?': type('number.integer').describe('Ending year of movie story'),
  'usReleaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the movie was first released in the United States'),
  'writers?': type(StaffBaseSchema).array().describe('Writers involved in the movie'),
  'screenplayAuthors?': type(StaffBaseSchema)
    .array()
    .describe('Screenplay authors involved in the movie'),
  'storyAuthors?': type(StaffBaseSchema)
    .array()
    .describe('Story authors authors involved in the movie'),
  'directors?': type(StaffBaseSchema).array().describe('Directors authors involved in the movie'),
  'producers?': type(StaffBaseSchema).array().describe('Producers authors involved in the movie'),
  'staff?': type(StaffBaseSchema).array().describe('Other staff involved in the movie'),
  'performers?': type(PerformerBaseSchema).array().describe('Performers appearing in the movie'),
  'stuntPerformers?': type(PerformerBaseSchema)
    .array()
    .describe('Stunt performers appearing in the movie'),
  'standInPerformers?': type(PerformerBaseSchema)
    .array()
    .describe('Stand-in performers appearing in the movie'),
  'characters?': type(CharacterBaseSchema).array().describe('Characters appearing in the movie'),
}).describe('Full movie, returned when queried using UID')

export type MovieFull = typeof MovieFullSchema.infer

export const MovieBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'movies?': type(MovieBaseSchema).array().describe('List of movies matching given criteria'),
}).describe('Response object for movies search')

export type MovieBaseResponse = typeof MovieBaseResponseSchema.infer

export const MovieFullResponseSchema = type({ 'movie?': MovieFullSchema }).describe(
  'Response object for single movie query',
)

export type MovieFullResponse = typeof MovieFullResponseSchema.infer

export const OccupationHeaderSchema = type({
  uid: type('string').describe('Occupation unique ID'),
  name: type('string').describe('Occupation name'),
}).describe('Header occupation, embedded in other objects')

export type OccupationHeader = typeof OccupationHeaderSchema.infer

export const OccupationFullSchema = type({
  uid: type('string').describe('Occupation unique ID'),
  name: type('string').describe('Occupation name'),
  'legalOccupation?': type('boolean').describe("Whether it's a legal occupation"),
  'medicalOccupation?': type('boolean').describe("Whether it's a medical occupation"),
  'scientificOccupation?': type('boolean').describe("Whether it's a scientific occupation"),
  'characters?': type(CharacterBaseSchema).array().describe('Characters with this occupation'),
}).describe('Full occupation, returned when queried using UID')

export type OccupationFull = typeof OccupationFullSchema.infer

export const OccupationBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'occupations?': type(OccupationBaseSchema)
    .array()
    .describe('List of occupations matching given criteria'),
}).describe('Response object for occupations search')

export type OccupationBaseResponse = typeof OccupationBaseResponseSchema.infer

export const OccupationFullResponseSchema = type({ 'occupation?': OccupationFullSchema }).describe(
  'Response object for single occupation query',
)

export type OccupationFullResponse = typeof OccupationFullResponseSchema.infer

export const OrganizationHeaderSchema = type({
  uid: type('string').describe('Organization unique ID'),
  name: type('string').describe('Organization name'),
}).describe('Header organization, embedded in other objects')

export type OrganizationHeader = typeof OrganizationHeaderSchema.infer

export const OrganizationFullSchema = type({
  uid: type('string').describe('Organization unique ID'),
  name: type('string').describe('Organization name'),
  'government?': type('boolean').describe("Whether it's a government"),
  'intergovernmentalOrganization?': type('boolean').describe(
    "Whether it's an intergovernmental organization",
  ),
  'researchOrganization?': type('boolean').describe("Whether it's a research organization"),
  'sportOrganization?': type('boolean').describe("Whether it's a sport organization"),
  'medicalOrganization?': type('boolean').describe("Whether it's a medical organization"),
  'militaryOrganization?': type('boolean').describe("Whether it's a military organization"),
  'militaryUnit?': type('boolean').describe("Whether it's a military unit"),
  'governmentAgency?': type('boolean').describe("Whether it's a government agency"),
  'lawEnforcementAgency?': type('boolean').describe("Whether it's a law enforcement agency"),
  'prisonOrPenalColony?': type('boolean').describe("Whether it's a prison or penal colony"),
  'mirror?': type('boolean').describe('Whether this organization is from mirror universe'),
  'alternateReality?': type('boolean').describe(
    'Whether this organization is from alternate reality',
  ),
  'characters?': type(CharacterBaseSchema)
    .array()
    .describe('Characters belonging to this organization'),
}).describe('Full organization, returned when queried using UID')

export type OrganizationFull = typeof OrganizationFullSchema.infer

export const OrganizationBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'organizations?': type(OrganizationBaseSchema)
    .array()
    .describe('List of organizations matching given criteria'),
}).describe('Response object for organizations search')

export type OrganizationBaseResponse = typeof OrganizationBaseResponseSchema.infer

export const OrganizationFullResponseSchema = type({
  'organization?': OrganizationFullSchema,
}).describe('Response object for single organization query')

export type OrganizationFullResponse = typeof OrganizationFullResponseSchema.infer

export const PerformerHeaderSchema = type({
  uid: type('string').describe('Performer unique ID'),
  name: type('string').describe('Performer name'),
}).describe('Header performer, embedded in other objects')

export type PerformerHeader = typeof PerformerHeaderSchema.infer

export const PerformerFullSchema = type({
  uid: type('string').describe('Performer unique ID'),
  name: type('string').describe('Performer name'),
  'birthName?': type('string').describe('Performer birth name'),
  'gender?': GenderSchema,
  'dateOfBirth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the performer was born'),
  'placeOfBirth?': type('string').describe('Place the performer was born'),
  'dateOfDeath?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the performer died'),
  'placeOfDeath?': type('string').describe('Place the performer died'),
  'animalPerformer?': type('boolean').describe("Whether it's an animal performer"),
  'disPerformer?': type('boolean').describe(
    "Whether it's a performer that appeared in Star Trek: Discovery",
  ),
  'ds9Performer?': type('boolean').describe(
    "Whether it's a performer that appeared in Star Trek: Deep Space Nine",
  ),
  'entPerformer?': type('boolean').describe(
    "Whether it's a performer that appeared in Star Trek: Enterprise",
  ),
  'filmPerformer?': type('boolean').describe(
    "Whether it's a performer that appeared in a Star Trek movie",
  ),
  'standInPerformer?': type('boolean').describe("Whether it's a stand-in performer"),
  'stuntPerformer?': type('boolean').describe("Whether it's a stunt performer"),
  'tasPerformer?': type('boolean').describe(
    "Whether it's a performer that appeared in Star Trek: The Animated Series",
  ),
  'tngPerformer?': type('boolean').describe(
    "Whether it's a performer that appeared in Star Trek: The Next Generation",
  ),
  'tosPerformer?': type('boolean').describe(
    "Whether it's a performer that appeared in Star Trek: The Original Series",
  ),
  'videoGamePerformer?': type('boolean').describe("Whether it's a video game performer"),
  'voicePerformer?': type('boolean').describe("Whether it's a voice performer"),
  'voyPerformer?': type('boolean').describe(
    "Whether it's a performer that appeared in Star Trek: Voyager",
  ),
  'episodesPerformances?': type(EpisodeBaseSchema)
    .array()
    .describe('Episodes in which this person appeared as a performer'),
  'episodesStuntPerformances?': type(EpisodeBaseSchema)
    .array()
    .describe('Episodes in which this person appeared as a stunt performer'),
  'episodesStandInPerformances?': type(EpisodeBaseSchema)
    .array()
    .describe('Episodes in which this person appeared as a stand-in performer'),
  'moviesPerformances?': type(MovieBaseSchema)
    .array()
    .describe('Movies in which this person appeared as a performer'),
  'moviesStuntPerformances?': type(MovieBaseSchema)
    .array()
    .describe('Movies in which this person appeared as a stunt performer'),
  'moviesStandInPerformances?': type(MovieBaseSchema)
    .array()
    .describe('Movies in which this person appeared as a stand-in performer'),
  'characters?': type(CharacterBaseSchema).array().describe('Characters played by this performer'),
}).describe('Full performer, returned when queried using UID')

export type PerformerFull = typeof PerformerFullSchema.infer

export const PerformerBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'performers?': type(PerformerBaseSchema)
    .array()
    .describe('List of performers matching given criteria'),
}).describe('Response object for performers search')

export type PerformerBaseResponse = typeof PerformerBaseResponseSchema.infer

export const PerformerFullResponseSchema = type({ 'performer?': PerformerFullSchema }).describe(
  'Response object for single performer query',
)

export type PerformerFullResponse = typeof PerformerFullResponseSchema.infer

export const PlatformSchema = type({
  'uid?': type('string').describe('Platform unique ID'),
  'name?': type('string').describe('Platform name'),
}).describe('Platform of video games')

export type Platform = typeof PlatformSchema.infer

export const ProductionRunUnitSchema = type("'BOX' | 'SET'").describe('Production run unit')

export type ProductionRunUnit = typeof ProductionRunUnitSchema.infer

export const SeasonFullSchema = type({
  uid: type('string').describe('Season unique ID'),
  title: type('string').describe('Season title'),
  'series?': SeriesBaseSchema,
  'seasonNumber?': type('number.integer').describe('Season number in series'),
  'numberOfEpisodes?': type('number.integer').describe('Number of episodes in this season'),
  'episodes?': type(EpisodeBaseSchema).array().describe('Episodes in this season'),
}).describe('Full location, returned when queried using UID')

export type SeasonFull = typeof SeasonFullSchema.infer

export const SeasonBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'seasons?': type(SeasonBaseSchema).array().describe('List of seasons matching given criteria'),
}).describe('Response object for seasons search')

export type SeasonBaseResponse = typeof SeasonBaseResponseSchema.infer

export const SeasonFullResponseSchema = type({ 'season?': SeasonFullSchema }).describe(
  'Response object for single season query',
)

export type SeasonFullResponse = typeof SeasonFullResponseSchema.infer

export const SeriesFullSchema = type({
  uid: type('string').describe('Series unique ID'),
  title: type('string').describe('Series title'),
  abbreviation: type('string').describe('Series abbreviation'),
  'productionStartYear?': type('number.integer').describe('Year the series production started'),
  'productionEndYear?': type('number.integer').describe('Year the series production ended'),
  'originalRunStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the series originally ran from'),
  'originalRunEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the series originally ran to'),
  'seasonsCount?': type('number.integer').describe('Number of seasons'),
  'episodesCount?': type('number.integer').describe('Number of episodes'),
  'featureLengthEpisodesCount?': type('number.integer').describe(
    'Number of feature length episodes',
  ),
  'productionCompany?': CompanyBaseSchema,
  'originalBroadcaster?': CompanyBaseSchema,
  'episodes?': type(EpisodeBaseSchema).array().describe('Episodes in the series'),
  'seasons?': type(SeasonBaseSchema).array().describe('Seasons in the series'),
}).describe('Full series, returned when queried using UID')

export type SeriesFull = typeof SeriesFullSchema.infer

export const SeriesBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'series?': type(SeriesBaseSchema).array().describe('List of series matching given criteria'),
}).describe('Response object for series search')

export type SeriesBaseResponse = typeof SeriesBaseResponseSchema.infer

export const SeriesFullResponseSchema = type({ 'series?': SeriesFullSchema }).describe(
  'Response object for single series query',
)

export type SeriesFullResponse = typeof SeriesFullResponseSchema.infer

export const SoundtrackHeaderSchema = type({
  uid: type('string').describe('Soundtrack unique ID'),
  title: type('string').describe('Soundtrack title'),
}).describe('Header soundtrack, embedded in other objects')

export type SoundtrackHeader = typeof SoundtrackHeaderSchema.infer

export const SoundtrackBaseSchema = type({
  uid: type('string').describe('Soundtrack unique ID'),
  title: type('string').describe('Soundtrack title'),
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Release date'),
  'length?': type('number.integer').describe('Length, in seconds'),
}).describe('Base soundtrack, returned in search results')

export type SoundtrackBase = typeof SoundtrackBaseSchema.infer

export const SoundtrackFullSchema = type({
  uid: type('string').describe('Soundtrack unique ID'),
  title: type('string').describe('Soundtrack title'),
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Release date'),
  'length?': type('number.integer').describe('Length, in seconds'),
  'labels?': type(CompanyBaseSchema).array().describe('Labels this soundtrack was relesed by'),
  'composers?': type(StaffBaseSchema).array().describe('Composers'),
  'contributors?': type(StaffBaseSchema)
    .array()
    .describe('Other musicians that contributed to this soundtrack'),
  'orchestrators?': type(StaffBaseSchema).array().describe('Orchestrators'),
  'references?': type(ReferenceSchema).array().describe('References'),
}).describe('Full soundtrack, returned when queried using UID')

export type SoundtrackFull = typeof SoundtrackFullSchema.infer

export const SoundtrackBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'soundtracks?': type(SoundtrackBaseSchema)
    .array()
    .describe('List of soundtracks matching given criteria'),
}).describe('Response object for soundtracks search')

export type SoundtrackBaseResponse = typeof SoundtrackBaseResponseSchema.infer

export const SoundtrackFullResponseSchema = type({ 'soundtrack?': SoundtrackFullSchema }).describe(
  'Response object for single soundtrack query',
)

export type SoundtrackFullResponse = typeof SoundtrackFullResponseSchema.infer

export const SpacecraftHeaderSchema = type({
  uid: type('string').describe('Spacecraft unique ID'),
  name: type('string').describe('Spacecraft name'),
}).describe('Header spacecraft, embedded in other objects')

export type SpacecraftHeader = typeof SpacecraftHeaderSchema.infer

export const SpacecraftClassHeaderSchema = type({
  uid: type('string').describe('Spacecraft class unique ID'),
  name: type('string').describe('Spacecraft class name'),
}).describe('Header spacecraft class, embedded in other objects')

export type SpacecraftClassHeader = typeof SpacecraftClassHeaderSchema.infer

export const SpacecraftBaseSchema = type({
  uid: type('string').describe('Spacecraft unique ID'),
  name: type('string').describe('Spacecraft name'),
  'registry?': type('string').describe('Spacecraft registry'),
  'status?': type('string').describe(
    'Status of a spacecraft (in prime reality, if spacecraft was in more than one realities)',
  ),
  'dateStatus?': type('string').describe('Date the spacecraft status was last known'),
  'spacecraftClass?': SpacecraftClassHeaderSchema,
  'owner?': OrganizationHeaderSchema,
  'operator?': OrganizationHeaderSchema,
}).describe('Base spacecraft, returned in search results')

export type SpacecraftBase = typeof SpacecraftBaseSchema.infer

export const SpeciesHeaderSchema = type({
  uid: type('string').describe('Species unique ID'),
  name: type('string').describe('Species name'),
}).describe('Header species, embedded in other objects')

export type SpeciesHeader = typeof SpeciesHeaderSchema.infer

export const SpacecraftClassBaseSchema = type({
  uid: type('string').describe('Spacecraft class unique ID'),
  name: type('string').describe('Spacecraft class name'),
  'numberOfDecks?': type('number.integer').describe('Number of decks'),
  'warpCapable?': type('boolean').describe("Whether it's a warp-capable spacecraft class"),
  'alternateReality?': type('boolean').describe(
    'Whether this spacecraft class is from alternate reality',
  ),
  'activeFrom?': type('string').describe('Starting period when this spacecraft class was in use'),
  'activeTo?': type('string').describe('Ending period when this spacecraft class was in use'),
  'species?': SpeciesHeaderSchema,
  'owner?': OrganizationHeaderSchema,
  'operator?': OrganizationHeaderSchema,
  'affiliation?': OrganizationHeaderSchema,
}).describe('Base spacecraft class, returned in search results')

export type SpacecraftClassBase = typeof SpacecraftClassBaseSchema.infer

export const SpacecraftTypeSchema = type({
  'uid?': type('string').describe('Spacecraft type unique ID'),
  'name?': type('string').describe('Spacecraft type name'),
}).describe('Rating of video release, etc.')

export type SpacecraftType = typeof SpacecraftTypeSchema.infer

export const SpacecraftFullSchema = type({
  uid: type('string').describe('Spacecraft unique ID'),
  name: type('string').describe('Spacecraft name'),
  'registry?': type('string').describe('Spacecraft registry'),
  'status?': type('string').describe(
    'Status of a spacecraft (in prime reality, if spacecraft was in more than one realities)',
  ),
  'dateStatus?': type('string').describe('Date the spacecraft status was last known'),
  'spacecraftClass?': SpacecraftClassBaseSchema,
  'owner?': OrganizationBaseSchema,
  'operator?': OrganizationBaseSchema,
  'spacecraftTypes?': type(SpacecraftTypeSchema).array().describe('Spacecraft types'),
}).describe('Full spacecraft, returned when queried using UID')

export type SpacecraftFull = typeof SpacecraftFullSchema.infer

export const SpacecraftBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'spacecrafts?': type(SpacecraftBaseSchema)
    .array()
    .describe('List of spacecrafts matching given criteria'),
}).describe('Response object for spacecrafts search')

export type SpacecraftBaseResponse = typeof SpacecraftBaseResponseSchema.infer

export const SpacecraftFullResponseSchema = type({ 'spacecraft?': SpacecraftFullSchema }).describe(
  'Response object for single spacecraft query',
)

export type SpacecraftFullResponse = typeof SpacecraftFullResponseSchema.infer

export const SpacecraftClassFullSchema = type({
  uid: type('string').describe('Spacecraft class unique ID'),
  name: type('string').describe('Spacecraft class name'),
  'numberOfDecks?': type('number.integer').describe('Number of decks'),
  'warpCapable?': type('boolean').describe("Whether it's a warp-capable spacecraft class"),
  'alternateReality?': type('boolean').describe(
    'Whether this spacecraft class is from alternate reality',
  ),
  'activeFrom?': type('string').describe('Starting period when this spacecraft class was in use'),
  'activeTo?': type('string').describe('Ending period when this spacecraft class was in use'),
  'species?': SpeciesHeaderSchema,
  'owner?': OrganizationBaseSchema,
  'operator?': OrganizationBaseSchema,
  'affiliation?': OrganizationBaseSchema,
  'spacecraftTypes?': type(SpacecraftTypeSchema).array().describe('Spacecraft types'),
  'spacecrafts?': type(SpacecraftBaseSchema).array().describe('Spacecrafts'),
}).describe('Full spacecraft class, returned when queried using UID')

export type SpacecraftClassFull = typeof SpacecraftClassFullSchema.infer

export const SpacecraftClassBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'spacecraftClasses?': type(SpacecraftClassBaseSchema)
    .array()
    .describe('List of spacecraft classes matching given criteria'),
}).describe('Response object for spacecraft classes search')

export type SpacecraftClassBaseResponse = typeof SpacecraftClassBaseResponseSchema.infer

export const SpacecraftClassFullResponseSchema = type({
  'spacecraftClass?': SpacecraftClassFullSchema,
}).describe('Response object for single spacecraft class query')

export type SpacecraftClassFullResponse = typeof SpacecraftClassFullResponseSchema.infer

export const SpeciesBaseSchema = type({
  uid: type('string').describe('Species unique ID'),
  name: type('string').describe('Species name'),
  'homeworld?': AstronomicalObjectHeaderSchema,
  'quadrant?': AstronomicalObjectHeaderSchema,
  'extinctSpecies?': type('boolean').describe("Whether it's an extinct species"),
  'warpCapableSpecies?': type('boolean').describe("Whether it's a warp-capable species"),
  'extraGalacticSpecies?': type('boolean').describe("Whether it's an extra-galactic species"),
  'humanoidSpecies?': type('boolean').describe("Whether it's a humanoid species"),
  'reptilianSpecies?': type('boolean').describe("Whether it's a reptilian species"),
  'nonCorporealSpecies?': type('boolean').describe("Whether it's a non-corporeal species"),
  'shapeshiftingSpecies?': type('boolean').describe("Whether it's a shapeshifting species"),
  'spaceborneSpecies?': type('boolean').describe("Whether it's a spaceborne species"),
  'telepathicSpecies?': type('boolean').describe("Whether it's a telepathic species"),
  'transDimensionalSpecies?': type('boolean').describe("Whether it's a trans-dimensional species"),
  'unnamedSpecies?': type('boolean').describe("Whether it's a unnamed species"),
  'alternateReality?': type('boolean').describe('Whether this species is from alternate reality'),
}).describe('Base species, returned in search results')

export type SpeciesBase = typeof SpeciesBaseSchema.infer

export const SpeciesFullSchema = type({
  uid: type('string').describe('Species unique ID'),
  name: type('string').describe('Species name'),
  'homeworld?': AstronomicalObjectBaseSchema,
  'quadrant?': AstronomicalObjectBaseSchema,
  'extinctSpecies?': type('boolean').describe("Whether it's an extinct species"),
  'warpCapableSpecies?': type('boolean').describe("Whether it's a warp-capable species"),
  'extraGalacticSpecies?': type('boolean').describe("Whether it's an extra-galactic species"),
  'humanoidSpecies?': type('boolean').describe("Whether it's a humanoid species"),
  'reptilianSpecies?': type('boolean').describe("Whether it's a reptilian species"),
  'nonCorporealSpecies?': type('boolean').describe("Whether it's a non-corporeal species"),
  'shapeshiftingSpecies?': type('boolean').describe("Whether it's a shapeshifting species"),
  'spaceborneSpecies?': type('boolean').describe("Whether it's a spaceborne species"),
  'telepathicSpecies?': type('boolean').describe("Whether it's a telepathic species"),
  'transDimensionalSpecies?': type('boolean').describe("Whether it's a trans-dimensional species"),
  'unnamedSpecies?': type('boolean').describe("Whether it's a unnamed species"),
  'alternateReality?': type('boolean').describe('Whether this species is from alternate reality'),
  'characters?': type(CharacterBaseSchema).array().describe('Characters belonging to the species'),
}).describe('Full species, returned when queried using UID')

export type SpeciesFull = typeof SpeciesFullSchema.infer

export const SpeciesBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'species?': type(SpeciesBaseSchema).array().describe('List of species matching given criteria'),
}).describe('Response object for species search')

export type SpeciesBaseResponse = typeof SpeciesBaseResponseSchema.infer

export const SpeciesFullResponseSchema = type({ 'species?': SpeciesFullSchema }).describe(
  'Response object for single species query',
)

export type SpeciesFullResponse = typeof SpeciesFullResponseSchema.infer

export const StaffFullSchema = type({
  uid: type('string').describe('Staff unique ID'),
  name: type('string').describe('Staff name'),
  'birthName?': type('string').describe('Staff birth name'),
  'gender?': GenderSchema,
  'dateOfBirth?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the staff was born'),
  'placeOfBirth?': type('string').describe('Place the staff was born'),
  'dateOfDeath?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date the staff died'),
  'placeOfDeath?': type('string').describe('Place the staff died'),
  'artDepartment?': type('boolean').describe('Whether this person is from art department'),
  'artDirector?': type('boolean').describe('Whether this person is an art director'),
  'productionDesigner?': type('boolean').describe('Whether this person is a production designer'),
  'cameraAndElectricalDepartment?': type('boolean').describe(
    'Whether this person is from camera and electrical department',
  ),
  'cinematographer?': type('boolean').describe('Whether this person is a cinematographer'),
  'castingDepartment?': type('boolean').describe('Whether this person is from casting department'),
  'costumeDepartment?': type('boolean').describe('Whether this person is from costume department'),
  'costumeDesigner?': type('boolean').describe('Whether this person is a custume designer'),
  'director?': type('boolean').describe('Whether this person is a director'),
  'assistantOrSecondUnitDirector?': type('boolean').describe(
    'Whether this person is an assistant or secound unit director director',
  ),
  'exhibitAndAttractionStaff?': type('boolean').describe(
    'Whether this person is an exhibit and attraction staff',
  ),
  'filmEditor?': type('boolean').describe('Whether this person is a film editor'),
  'linguist?': type('boolean').describe('Whether this person is a linguist'),
  'locationStaff?': type('boolean').describe('Whether this person is a location staff'),
  'makeupStaff?': type('boolean').describe('Whether this person is a make-up staff'),
  'musicDepartment?': type('boolean').describe('Whether this person is from music department'),
  'composer?': type('boolean').describe('Whether this person is a composer'),
  'personalAssistant?': type('boolean').describe('Whether this person is a personal assistant'),
  'producer?': type('boolean').describe('Whether this person is a producer'),
  'productionAssociate?': type('boolean').describe('Whether this person is a production associate'),
  'productionStaff?': type('boolean').describe('Whether this person is a production staff'),
  'publicationStaff?': type('boolean').describe('Whether this person is a publication staff'),
  'scienceConsultant?': type('boolean').describe('Whether this person is a science consultant'),
  'soundDepartment?': type('boolean').describe('Whether this person is from sound department'),
  'specialAndVisualEffectsStaff?': type('boolean').describe(
    'Whether this person is a special and visual effects staff',
  ),
  'author?': type('boolean').describe('Whether this person is an author'),
  'audioAuthor?': type('boolean').describe('Whether this person is an audio author'),
  'calendarArtist?': type('boolean').describe('Whether this person is a calendar artist'),
  'comicArtist?': type('boolean').describe('Whether this person is a comic artist'),
  'comicAuthor?': type('boolean').describe('Whether this person is a comic author'),
  'comicColorArtist?': type('boolean').describe('Whether this person is a comic color artist'),
  'comicInteriorArtist?': type('boolean').describe(
    'Whether this person is a comic interior artist',
  ),
  'comicInkArtist?': type('boolean').describe('Whether this person is a comic ink artist'),
  'comicPencilArtist?': type('boolean').describe('Whether this person is a comic pencil artist'),
  'comicLetterArtist?': type('boolean').describe('Whether this person is a comic letter artist'),
  'comicStripArtist?': type('boolean').describe('Whether this person is a comic strip artist'),
  'gameArtist?': type('boolean').describe('Whether this person is a game artist'),
  'gameAuthor?': type('boolean').describe('Whether this person is a game author'),
  'novelArtist?': type('boolean').describe('Whether this person is a novel artist'),
  'novelAuthor?': type('boolean').describe('Whether this person is a novel author'),
  'referenceArtist?': type('boolean').describe('Whether this person is a reference artist'),
  'referenceAuthor?': type('boolean').describe('Whether this person is a reference author'),
  'publicationArtist?': type('boolean').describe('Whether this person is a publication artist'),
  'publicationDesigner?': type('boolean').describe('Whether this person is a publication designer'),
  'publicationEditor?': type('boolean').describe('Whether this person is a publication editor'),
  'publicityArtist?': type('boolean').describe('Whether this person is a publicity artist'),
  'cbsDigitalStaff?': type('boolean').describe(
    'Whether this person is a part of CBS digital staff',
  ),
  'ilmProductionStaff?': type('boolean').describe(
    'Whether this person is a part of ILM production staff',
  ),
  'specialFeaturesStaff?': type('boolean').describe(
    'Whether this person is a special features artist',
  ),
  'storyEditor?': type('boolean').describe('Whether this person is a story editor'),
  'studioExecutive?': type('boolean').describe('Whether this person is a studio executive'),
  'stuntDepartment?': type('boolean').describe('Whether this person is from stunt department'),
  'transportationDepartment?': type('boolean').describe(
    'Whether this person is from transportation department',
  ),
  'videoGameProductionStaff?': type('boolean').describe(
    'Whether this person is video game production staff',
  ),
  'writer?': type('boolean').describe('Whether this person is a writer'),
  'writtenEpisodes?': type(EpisodeBaseSchema).array().describe('Episodes written by this person'),
  'teleplayAuthoredEpisodes?': type(EpisodeBaseSchema)
    .array()
    .describe('Episodes to which this person has written teleplay'),
  'storyAuthoredEpisodes?': type(EpisodeBaseSchema)
    .array()
    .describe('Episodes to which this person has written story'),
  'directedEpisodes?': type(EpisodeBaseSchema).array().describe('Episodes directed by this person'),
  'episodes?': type(EpisodeBaseSchema).array().describe('Episodes on which this person worked'),
  'writtenMovies?': type(MovieBaseSchema).array().describe('Movies written by this person'),
  'screenplayAuthoredMovies?': type(MovieBaseSchema)
    .array()
    .describe('Movies to which this person has written screenplay'),
  'storyAuthoredMovies?': type(MovieBaseSchema)
    .array()
    .describe('Movies to which this person has written story'),
  'directedMovies?': type(MovieBaseSchema).array().describe('Movies directed by this person'),
  'producedMovies?': type(MovieBaseSchema).array().describe('Movies produced by this person'),
  'movies?': type(MovieBaseSchema).array().describe('Movies on which this person worked'),
}).describe('Full staff, returned when queried using UID')

export type StaffFull = typeof StaffFullSchema.infer

export const StaffBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'staff?': type(StaffBaseSchema).array().describe('List of staff matching given criteria'),
}).describe('Response object for staff search')

export type StaffBaseResponse = typeof StaffBaseResponseSchema.infer

export const StaffFullResponseSchema = type({ 'staff?': StaffFullSchema }).describe(
  'Response object for single staff query',
)

export type StaffFullResponse = typeof StaffFullResponseSchema.infer

export const TechnologyHeaderSchema = type({
  uid: type('string').describe('Technology unique ID'),
  name: type('string').describe('Technology name'),
}).describe('Header technology, embedded in other objects')

export type TechnologyHeader = typeof TechnologyHeaderSchema.infer

export const TechnologyBaseSchema = type({
  uid: type('string').describe('Technology unique ID'),
  name: type('string').describe('Technology name'),
  'borgTechnology?': type('boolean').describe("Whether it's a Borg technology"),
  'borgComponent?': type('boolean').describe("Whether it's a Borg component"),
  'communicationsTechnology?': type('boolean').describe("Whether it's a communications technology"),
  'computerTechnology?': type('boolean').describe("Whether it's a computer technology"),
  'computerProgramming?': type('boolean').describe(
    "Whether it's a technology related to computer programming",
  ),
  'subroutine?': type('boolean').describe("Whether it's a subroutine"),
  'database?': type('boolean').describe("Whether it's a database"),
  'energyTechnology?': type('boolean').describe("Whether it's a energy technology"),
  'fictionalTechnology?': type('boolean').describe("Whether it's a fictional technology"),
  'holographicTechnology?': type('boolean').describe("Whether it's a holographic technology"),
  'identificationTechnology?': type('boolean').describe("Whether it's a identification technology"),
  'lifeSupportTechnology?': type('boolean').describe("Whether it's a life support technology"),
  'sensorTechnology?': type('boolean').describe("Whether it's a sensor technology"),
  'shieldTechnology?': type('boolean').describe("Whether it's a shield technology"),
  'tool?': type('boolean').describe("Whether it's a tool"),
  'culinaryTool?': type('boolean').describe("Whether it's a culinary tool"),
  'engineeringTool?': type('boolean').describe("Whether it's a engineering tool"),
  'householdTool?': type('boolean').describe("Whether it's a household tool"),
  'medicalEquipment?': type('boolean').describe("Whether it's a medical equipment"),
  'transporterTechnology?': type('boolean').describe("Whether it's a transporter technology"),
}).describe('Base technology, returned in search results')

export type TechnologyBase = typeof TechnologyBaseSchema.infer

export const TechnologyFullSchema = type({
  uid: type('string').describe('Technology unique ID'),
  name: type('string').describe('Technology name'),
  'borgTechnology?': type('boolean').describe("Whether it's a Borg technology"),
  'borgComponent?': type('boolean').describe("Whether it's a Borg component"),
  'communicationsTechnology?': type('boolean').describe("Whether it's a communications technology"),
  'computerTechnology?': type('boolean').describe("Whether it's a computer technology"),
  'computerProgramming?': type('boolean').describe(
    "Whether it's a technology related to computer programming",
  ),
  'subroutine?': type('boolean').describe("Whether it's a subroutine"),
  'database?': type('boolean').describe("Whether it's a database"),
  'energyTechnology?': type('boolean').describe("Whether it's a energy technology"),
  'fictionalTechnology?': type('boolean').describe("Whether it's a fictional technology"),
  'holographicTechnology?': type('boolean').describe("Whether it's a holographic technology"),
  'identificationTechnology?': type('boolean').describe("Whether it's a identification technology"),
  'lifeSupportTechnology?': type('boolean').describe("Whether it's a life support technology"),
  'sensorTechnology?': type('boolean').describe("Whether it's a sensor technology"),
  'shieldTechnology?': type('boolean').describe("Whether it's a shield technology"),
  'tool?': type('boolean').describe("Whether it's a tool"),
  'culinaryTool?': type('boolean').describe("Whether it's a culinary tool"),
  'engineeringTool?': type('boolean').describe("Whether it's a engineering tool"),
  'householdTool?': type('boolean').describe("Whether it's a household tool"),
  'medicalEquipment?': type('boolean').describe("Whether it's a medical equipment"),
  'transporterTechnology?': type('boolean').describe("Whether it's a transporter technology"),
}).describe('Full technology, returned when queried using UID')

export type TechnologyFull = typeof TechnologyFullSchema.infer

export const TechnologyBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'technology?': type(TechnologyBaseSchema)
    .array()
    .describe('List of technology matching given criteria'),
}).describe('Response object for technology search')

export type TechnologyBaseResponse = typeof TechnologyBaseResponseSchema.infer

export const TechnologyFullResponseSchema = type({ 'technology?': TechnologyFullSchema }).describe(
  'Response object for single technology query',
)

export type TechnologyFullResponse = typeof TechnologyFullResponseSchema.infer

export const TitleHeaderSchema = type({
  uid: type('string').describe('Title unique ID'),
  name: type('string').describe('Title name'),
}).describe('Header title, embedded in other objects')

export type TitleHeader = typeof TitleHeaderSchema.infer

export const TitleFullSchema = type({
  uid: type('string').describe('Title unique ID'),
  name: type('string').describe('Title name'),
  'militaryRank?': type('boolean').describe("Whether it's a military rank"),
  'fleetRank?': type('boolean').describe("Whether it's a fleet rank"),
  'religiousTitle?': type('boolean').describe("Whether it's a religious title"),
  'position?': type('boolean').describe("Whether it's a position"),
  'mirror?': type('boolean').describe('Whether this title is from mirror universe'),
  'characters?': type(CharacterBaseSchema).array().describe('Characters that holds this title'),
}).describe('Full title, returned when queried using UID')

export type TitleFull = typeof TitleFullSchema.infer

export const TitleBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'titles?': type(TitleBaseSchema).array().describe('List of titles matching given criteria'),
}).describe('Response object for titles search')

export type TitleBaseResponse = typeof TitleBaseResponseSchema.infer

export const TitleFullResponseSchema = type({ 'title?': TitleFullSchema }).describe(
  'Response object for single title query',
)

export type TitleFullResponse = typeof TitleFullResponseSchema.infer

export const TradingCardHeaderSchema = type({
  uid: type('string').describe('Trading card unique ID'),
  name: type('string').describe('Trading card name'),
}).describe('Header trading card, embedded in other objects')

export type TradingCardHeader = typeof TradingCardHeaderSchema.infer

export const TradingCardSetHeaderSchema = type({
  uid: type('string').describe('Trading card set unique ID'),
  name: type('string').describe('Trading card set name'),
}).describe('Header trading card set, embedded in other objects')

export type TradingCardSetHeader = typeof TradingCardSetHeaderSchema.infer

export const TradingCardDeckHeaderSchema = type({
  uid: type('string').describe('Trading card deck unique ID'),
  name: type('string').describe('Trading card deck name'),
}).describe('Header trading card deck, embedded in other objects')

export type TradingCardDeckHeader = typeof TradingCardDeckHeaderSchema.infer

export const TradingCardBaseSchema = type({
  uid: type('string').describe('Trading card unique ID'),
  name: type('string').describe('Trading card name'),
  'number?': type('string').describe('Trading card number'),
  'releaseYear?': type('number.integer').describe(
    'Release year, if set was releases over multiple years',
  ),
  'productionRun?': type('number.integer').describe(
    'Production run, if different from trading card set production run',
  ),
  'tradingCardSet?': TradingCardSetHeaderSchema,
  'tradingCardDeck?': TradingCardDeckHeaderSchema,
}).describe('Base trading card, returned in search results')

export type TradingCardBase = typeof TradingCardBaseSchema.infer

export const TradingCardSetBaseSchema = type({
  uid: type('string').describe('Trading card set unique ID'),
  name: type('string').describe('Trading card set name'),
  'releaseYear?': type('number.integer').describe('Release year'),
  'releaseMonth?': type('number.integer').describe('Release month'),
  'releaseDay?': type('number.integer').describe('Release day'),
  'cardsPerPack?': type('number.integer').describe('Cards per deck'),
  'packsPerBox?': type('number.integer').describe('Packs per box'),
  'boxesPerCase?': type('number.integer').describe('Boxes per case'),
  'productionRun?': type('number.integer').describe('Production run'),
  'productionRunUnit?': ProductionRunUnitSchema,
  'cardWidth?': type('number').describe('Card width, in inches'),
  'cardHeight?': type('number').describe('Card height, in inches'),
}).describe('Base trading card set, returned in search results')

export type TradingCardSetBase = typeof TradingCardSetBaseSchema.infer

export const TradingCardDeckBaseSchema = type({
  uid: type('string').describe('Trading card deck unique ID'),
  name: type('string').describe('Trading card deck name'),
  'frequency?': type('string').describe("Frequency with which this deck occur in it's set"),
  'tradingCardSet?': TradingCardSetHeaderSchema,
}).describe('Base trading card deck, returned in search results')

export type TradingCardDeckBase = typeof TradingCardDeckBaseSchema.infer

export const TradingCardFullSchema = type({
  uid: type('string').describe('Trading card unique ID'),
  name: type('string').describe('Trading card name'),
  'tradingCardSet?': TradingCardSetBaseSchema,
  'tradingCardDeck?': TradingCardDeckBaseSchema,
  'number?': type('string').describe('Trading card number'),
  'releaseYear?': type('number.integer').describe(
    'Release year, if set was releases over multiple years',
  ),
  'productionRun?': type('number.integer').describe(
    'Production run, if different from trading card set production run',
  ),
}).describe('Full trading card, returned when queried using UID')

export type TradingCardFull = typeof TradingCardFullSchema.infer

export const TradingCardBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'tradingCards?': type(TradingCardBaseSchema)
    .array()
    .describe('List of trading cards matching given criteria'),
}).describe('Response object for trading cards search')

export type TradingCardBaseResponse = typeof TradingCardBaseResponseSchema.infer

export const TradingCardFullResponseSchema = type({
  'tradingCard?': TradingCardFullSchema,
}).describe('Response object for single trading card query')

export type TradingCardFullResponse = typeof TradingCardFullResponseSchema.infer

export const TradingCardDeckFullSchema = type({
  uid: type('string').describe('Trading card deck unique ID'),
  name: type('string').describe('Trading card deck name'),
  'frequency?': type('string').describe("Frequency with which this deck occur in it's set"),
  'tradingCardSet?': TradingCardSetHeaderSchema,
  'tradingCards?': type(TradingCardBaseSchema).array().describe('Trading cards in this deck'),
}).describe('Full trading card deck, returned when queried using UID')

export type TradingCardDeckFull = typeof TradingCardDeckFullSchema.infer

export const TradingCardDeckBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'tradingCardDecks?': type(TradingCardDeckBaseSchema)
    .array()
    .describe('List of trading card decks matching given criteria'),
}).describe('Response object for trading card decks search')

export type TradingCardDeckBaseResponse = typeof TradingCardDeckBaseResponseSchema.infer

export const TradingCardDeckFullResponseSchema = type({
  'tradingCardDeck?': TradingCardDeckFullSchema,
}).describe('Response object for single trading card deck query')

export type TradingCardDeckFullResponse = typeof TradingCardDeckFullResponseSchema.infer

export const TradingCardSetFullSchema = type({
  uid: type('string').describe('Trading card set unique ID'),
  name: type('string').describe('Trading card set name'),
  'releaseYear?': type('number.integer').describe('Release year'),
  'releaseMonth?': type('number.integer').describe('Release month'),
  'releaseDay?': type('number.integer').describe('Release day'),
  'cardsPerPack?': type('number.integer').describe('Cards per deck'),
  'packsPerBox?': type('number.integer').describe('Packs per box'),
  'boxesPerCase?': type('number.integer').describe('Boxes per case'),
  'productionRun?': type('number.integer').describe('Production run'),
  'productionRunUnit?': ProductionRunUnitSchema,
  'cardWidth?': type('number').describe('Card width, in inches'),
  'cardHeight?': type('number').describe('Card height, in inches'),
  'manufacturers?': type(CompanyBaseSchema).array().describe('Manufacturers'),
  'tradingCardDecks?': type(TradingCardDeckBaseSchema)
    .array()
    .describe('Trading card decks in this set'),
  'tradingCards?': type(TradingCardBaseSchema).array().describe('Trading cards in this set'),
  'countriesOfOrigin?': type(CountrySchema).array().describe('Countries of origin'),
}).describe('Full trading card set, returned when queried using UID')

export type TradingCardSetFull = typeof TradingCardSetFullSchema.infer

export const TradingCardSetBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'tradingCardSets?': type(TradingCardSetBaseSchema)
    .array()
    .describe('List of trading card sets matching given criteria'),
}).describe('Response object for trading card sets search')

export type TradingCardSetBaseResponse = typeof TradingCardSetBaseResponseSchema.infer

export const TradingCardSetFullResponseSchema = type({
  'tradingCardSet?': TradingCardSetFullSchema,
}).describe('Response object for single trading card set query')

export type TradingCardSetFullResponse = typeof TradingCardSetFullResponseSchema.infer

export const VideoGameHeaderSchema = type({
  uid: type('string').describe('Video game unique ID'),
  title: type('string').describe('Video game title'),
}).describe('Header video game, embedded in other objects')

export type VideoGameHeader = typeof VideoGameHeaderSchema.infer

export const VideoGameBaseSchema = type({
  uid: type('string').describe('Video game unique ID'),
  title: type('string').describe('Video game title'),
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Release date'),
  'stardateFrom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Starting stardate of video game story'),
  'stardateTo?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Ending stardate of video game story'),
  'yearFrom?': type('number.integer').describe('Starting year of video game story'),
  'yearTo?': type('number.integer').describe('Ending year of video game story'),
  'systemRequirements?': type('string').describe('System requirements'),
}).describe('Base video game, returned in search results')

export type VideoGameBase = typeof VideoGameBaseSchema.infer

export const VideoGameFullSchema = type({
  uid: type('string').describe('Video game unique ID'),
  title: type('string').describe('Video game title'),
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Release date'),
  'stardateFrom?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Starting stardate of video game story'),
  'stardateTo?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Ending stardate of video game story'),
  'yearFrom?': type('number.integer').describe('Starting year of video game story'),
  'yearTo?': type('number.integer').describe('Ending year of video game story'),
  'systemRequirements?': type('string').describe('System requirements'),
  'publishers?': type(CompanyBaseSchema).array().describe('Publishers'),
  'developers?': type(CompanyBaseSchema).array().describe('Developers'),
  'platforms?': type(PlatformSchema).array().describe('Platforms'),
  'genres?': type(GenreSchema).array().describe('Genres'),
  'ratings?': type(ContentRatingSchema).array().describe('Ratings'),
  'references?': type(ReferenceSchema).array().describe('References'),
}).describe('Full video game, returned when queried using UID')

export type VideoGameFull = typeof VideoGameFullSchema.infer

export const VideoGameBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'videoGames?': type(VideoGameBaseSchema)
    .array()
    .describe('List of video games matching given criteria'),
}).describe('Response object for video games search')

export type VideoGameBaseResponse = typeof VideoGameBaseResponseSchema.infer

export const VideoGameFullResponseSchema = type({ 'videoGame?': VideoGameFullSchema }).describe(
  'Response object for single video game query',
)

export type VideoGameFullResponse = typeof VideoGameFullResponseSchema.infer

export const VideoReleaseHeaderSchema = type({
  uid: type('string').describe('Video release unique ID'),
  title: type('string').describe('Video release title'),
}).describe('Header video release, embedded in other objects')

export type VideoReleaseHeader = typeof VideoReleaseHeaderSchema.infer

export const VideoReleaseFormatSchema = type(
  "'SUPER_8' | 'BETAMAX' | 'VHS' | 'CED' | 'LD' | 'VHD' | 'VCD' | 'VIDEO_8' | 'DVD' | 'UMD' | 'HD_DVD' | 'BLU_RAY' | 'BLU_RAY_4K_UHD' | 'DIGITAL_FORMAT'",
).describe('Video release format')

export type VideoReleaseFormat = typeof VideoReleaseFormatSchema.infer

export const VideoReleaseBaseSchema = type({
  uid: type('string').describe('Video release unique ID'),
  title: type('string').describe('Video release title'),
  'series?': SeriesHeaderSchema,
  'season?': SeasonHeaderSchema,
  'format?': VideoReleaseFormatSchema,
  'numberOfEpisodes?': type('number.integer').describe('Number of episodes'),
  'numberOfFeatureLengthEpisodes?': type('number.integer').describe(
    'Number of feature-length episodes',
  ),
  'numberOfDataCarriers?': type('number.integer').describe(
    'Number of data carriers (like DVD, VCD, VHS etc.)',
  ),
  'runTime?': type('number.integer').describe('Run time, in minutes'),
  'yearFrom?': type('number.integer').describe('Starting year of video release story'),
  'yearTo?': type('number.integer').describe('Ending year of video release story'),
  'regionFreeReleaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Region free release date'),
  'region1AReleaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Region 1/A release date'),
  'region1SlimlineReleaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Region 1 slimline release date'),
  'region2BReleaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Region 2/B release date'),
  'region2SlimlineReleaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Region 2 slimline release date'),
  'region4AReleaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Region 4 release date'),
  'region4SlimlineReleaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Region 4 slimline release date'),
  'amazonDigitalRelease?': type('boolean').describe(
    'Whether this video has been release on Amazon.com',
  ),
  'dailymotionDigitalRelease?': type('boolean').describe(
    'Whether this video has been release on Dailymotion',
  ),
  'googlePlayDigitalRelease?': type('boolean').describe(
    'Whether this video has been release on Google Play',
  ),
  'iTunesDigitalRelease?': type('boolean').describe(
    'Whether this video has been release on iTunes',
  ),
  'ultraVioletDigitalRelease?': type('boolean').describe(
    'Whether this video has been release on UltraViolet',
  ),
  'vimeoDigitalRelease?': type('boolean').describe('Whether this video has been release on Vimeo'),
  'vuduDigitalRelease?': type('boolean').describe('Whether this video has been release on VUDU'),
  'xboxSmartGlassDigitalRelease?': type('boolean').describe(
    'Whether this video has been release on Xbox SmartGlass',
  ),
  'youTubeDigitalRelease?': type('boolean').describe(
    'Whether this video has been release on YouTube',
  ),
  'netflixDigitalRelease?': type('boolean').describe(
    'Whether this video has been release on Netflix',
  ),
}).describe('Base video release, returned in search results')

export type VideoReleaseBase = typeof VideoReleaseBaseSchema.infer

export const VideoReleaseFullSchema = type({
  uid: type('string').describe('Video release unique ID'),
  title: type('string').describe('Video release title'),
  'series?': SeriesBaseSchema,
  'season?': SeasonBaseSchema,
  'format?': VideoReleaseFormatSchema,
  'numberOfEpisodes?': type('number.integer').describe('Number of episodes'),
  'numberOfFeatureLengthEpisodes?': type('number.integer').describe(
    'Number of feature-length episodes',
  ),
  'numberOfDataCarriers?': type('number.integer').describe(
    'Number of data carriers (like DVD, VCD, VHS etc.)',
  ),
  'runTime?': type('number.integer').describe('Run time, in minutes'),
  'yearFrom?': type('number.integer').describe('Starting year of video release story'),
  'yearTo?': type('number.integer').describe('Ending year of video release story'),
  'regionFreeReleaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Region free release date'),
  'region1AReleaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Region 1/A release date'),
  'region1SlimlineReleaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Region 1 slimline release date'),
  'region2BReleaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Region 2/B release date'),
  'region2SlimlineReleaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Region 2 slimline release date'),
  'region4AReleaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Region 4 release date'),
  'region4SlimlineReleaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Region 4 slimline release date'),
  'amazonDigitalRelease?': type('boolean').describe(
    'Whether this video has been release on Amazon.com',
  ),
  'dailymotionDigitalRelease?': type('boolean').describe(
    'Whether this video has been release on Dailymotion',
  ),
  'googlePlayDigitalRelease?': type('boolean').describe(
    'Whether this video has been release on Google Play',
  ),
  'iTunesDigitalRelease?': type('boolean').describe(
    'Whether this video has been release on iTunes',
  ),
  'ultraVioletDigitalRelease?': type('boolean').describe(
    'Whether this video has been release on UltraViolet',
  ),
  'vimeoDigitalRelease?': type('boolean').describe('Whether this video has been release on Vimeo'),
  'vuduDigitalRelease?': type('boolean').describe('Whether this video has been release on VUDU'),
  'xboxSmartGlassDigitalRelease?': type('boolean').describe(
    'Whether this video has been release on Xbox SmartGlass',
  ),
  'youTubeDigitalRelease?': type('boolean').describe(
    'Whether this video has been release on YouTube',
  ),
  'netflixDigitalRelease?': type('boolean').describe(
    'Whether this video has been release on Netflix',
  ),
  'references?': type(ReferenceSchema).array().describe('References'),
  'ratings?': type(ContentRatingSchema).array().describe('Ratings'),
  'languages?': type(ContentLanguageSchema).array().describe('Languages of audio track'),
  'languagesSubtitles?': type(ContentLanguageSchema).array().describe('Languages of subtitles'),
  'languagesDubbed?': type(ContentLanguageSchema)
    .array()
    .describe('Languages that are available with dubbing'),
}).describe('Full video release, returned when queried using UID')

export type VideoReleaseFull = typeof VideoReleaseFullSchema.infer

export const VideoReleaseBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'videoReleases?': type(VideoReleaseBaseSchema)
    .array()
    .describe('List of video releases matching given criteria'),
}).describe('Response object for video releases search')

export type VideoReleaseBaseResponse = typeof VideoReleaseBaseResponseSchema.infer

export const VideoReleaseFullResponseSchema = type({
  'videoRelease?': VideoReleaseFullSchema,
}).describe('Response object for single video release query')

export type VideoReleaseFullResponse = typeof VideoReleaseFullResponseSchema.infer

export const WeaponHeaderSchema = type({
  uid: type('string').describe('Weapon unique ID'),
  name: type('string').describe('Weapon name'),
}).describe('Header weapon, embedded in other objects')

export type WeaponHeader = typeof WeaponHeaderSchema.infer

export const WeaponBaseSchema = type({
  uid: type('string').describe('Weapon unique ID'),
  name: type('string').describe('Weapon name'),
  'handHeldWeapon?': type('boolean').describe("Whether it's hand-help weapon"),
  'laserTechnology?': type('boolean').describe("Whether it's a laser technology"),
  'plasmaTechnology?': type('boolean').describe("Whether it's a plasma technology"),
  'photonicTechnology?': type('boolean').describe("Whether it's a photonic technology"),
  'phaserTechnology?': type('boolean').describe("Whether it's a phaser technology"),
  'mirror?': type('boolean').describe('Whether this weapon is from mirror universe'),
  'alternateReality?': type('boolean').describe('Whether this weapon is from alternate reality'),
}).describe('Base weapon, returned in search results')

export type WeaponBase = typeof WeaponBaseSchema.infer

export const WeaponFullSchema = type({
  uid: type('string').describe('Weapon unique ID'),
  name: type('string').describe('Weapon name'),
  'handHeldWeapon?': type('boolean').describe("Whether it's a hand-help weapon"),
  'laserTechnology?': type('boolean').describe("Whether it's a laser technology"),
  'plasmaTechnology?': type('boolean').describe("Whether it's a plasma technology"),
  'photonicTechnology?': type('boolean').describe("Whether it's a photonic technology"),
  'phaserTechnology?': type('boolean').describe("Whether it's a phaser technology"),
  'mirror?': type('boolean').describe('Whether this weapon is from mirror universe'),
  'alternateReality?': type('boolean').describe('Whether this weapon is from alternate reality'),
}).describe('Full weapon, returned when queried using UID')

export type WeaponFull = typeof WeaponFullSchema.infer

export const WeaponBaseResponseSchema = type({
  'page?': ResponsePageSchema,
  'sort?': ResponseSortSchema,
  'weapons?': type(WeaponBaseSchema).array().describe('List of weapons matching given criteria'),
}).describe('Response object for weapons search')

export type WeaponBaseResponse = typeof WeaponBaseResponseSchema.infer

export const WeaponFullResponseSchema = type({ 'weapon?': WeaponFullSchema }).describe(
  'Response object for single weapon query',
)

export type WeaponFullResponse = typeof WeaponFullResponseSchema.infer

export const getAnimalHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': AnimalFullResponseSchema['~standard'] },
})

export const getAnimalSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': AnimalBaseResponseSchema['~standard'] },
})

export const postAnimalSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Animal name'),
      'earthAnimal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an earth animal'),
      'earthInsect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an earth insect'),
      'avian?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an avian'),
      'canine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a canine'),
      'feline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a feline'),
    })['~standard'],
  },
  response: { '~standard': AnimalBaseResponseSchema['~standard'] },
})

export const getAstronomicalObjectHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': AstronomicalObjectFullResponseSchema['~standard'] },
})

export const getAstronomicalObjectSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': AstronomicalObjectBaseResponseSchema['~standard'] },
})

export const postAstronomicalObjectSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Astronomical object name'),
      'astronomicalObjectType?': type('string').describe('Type of astronomical object'),
      'locationUid?': type('string').describe(
        'Unique ID of astronomical object containing objects being searched',
      ),
    })['~standard'],
  },
  response: { '~standard': AstronomicalObjectBaseResponseSchema['~standard'] },
})

export const getBookHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': BookFullResponseSchema['~standard'] },
})

export const getBookSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': BookBaseResponseSchema['~standard'] },
})

export const postBookSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'title?': type('string').describe('Book title'),
      'publishedYearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year the book was published'),
      'publishedYearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year the book was published'),
      'numberOfPagesFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal number of pages'),
      'numberOfPagesTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Maximal number of pages'),
      'stardateFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
        .describe('Starting stardate of book story'),
      'stardateTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
        .describe('Ending stardate of book story'),
      'yearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year of book story'),
      'yearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year of book story'),
      'novel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a novel'),
      'referenceBook?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a reference book'),
      'biographyBook?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a biography book'),
      'rolePlayingBook?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a role playing book'),
      'eBook?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an e-book'),
      'anthology?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an anthology'),
      'novelization?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be novelization'),
      'audiobook?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an audiobook'),
      'audiobookAbridged?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an audiobook, abridged'),
      'audiobookPublishedYearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year the audiobook was published'),
      'audiobookPublishedYearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year the audiobook was published'),
      'audiobookRunTimeFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal audiobook run time, in minutes'),
      'audiobookRunTimeTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Maximal audiobook run time, in minutes'),
    })['~standard'],
  },
  response: { '~standard': BookBaseResponseSchema['~standard'] },
})

export const getBookCollectionHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': BookCollectionFullResponseSchema['~standard'] },
})

export const getBookCollectionSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': BookCollectionBaseResponseSchema['~standard'] },
})

export const postBookCollectionSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'title?': type('string').describe('Book collection title'),
      'publishedYearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year the book collection was published'),
      'publishedYearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year the book collection was published'),
      'numberOfPagesFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal number of pages'),
      'numberOfPagesTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Maximal number of pages'),
      'stardateFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
        .describe('Starting stardate of book collection stories'),
      'stardateTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
        .describe('Ending stardate of book collections stories'),
      'yearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year of book collection stories'),
      'yearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year of book collections stories'),
    })['~standard'],
  },
  response: { '~standard': BookCollectionBaseResponseSchema['~standard'] },
})

export const getBookSeriesHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': BookSeriesFullResponseSchema['~standard'] },
})

export const getBookSeriesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': BookSeriesBaseResponseSchema['~standard'] },
})

export const postBookSeriesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'title?': type('string').describe('Book series title'),
      'publishedYearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year the book series was published'),
      'publishedYearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year the book series was published'),
      'numberOfBooksFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal number of books'),
      'numberOfBooksTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Maximal number of books'),
      'yearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year of book series stories'),
      'yearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year of book series stories'),
      'miniseries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a miniseries'),
      'eBookSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an e-book series'),
    })['~standard'],
  },
  response: { '~standard': BookSeriesBaseResponseSchema['~standard'] },
})

export const getCharacterHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': CharacterFullResponseSchema['~standard'] },
})

export const getCharacterSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': CharacterBaseResponseSchema['~standard'] },
})

export const postCharacterSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Character name'),
      'gender?': type('string').describe('Character gender'),
      'deceased?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a deceased character'),
      'hologram?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a hologram'),
      'fictionalCharacter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a fictional character (from universe point of view)'),
      'mirror?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a mirror universe character'),
      'alternateReality?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a alternate reality character'),
    })['~standard'],
  },
  response: { '~standard': CharacterBaseResponseSchema['~standard'] },
})

export const getComicsHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': ComicsFullResponseSchema['~standard'] },
})

export const getComicsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': ComicsBaseResponseSchema['~standard'] },
})

export const postComicsSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'title?': type('string').describe('Comics title'),
      'publishedYearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year the comics was published'),
      'publishedYearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year the comics was published'),
      'numberOfPagesFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal number of pages'),
      'numberOfPagesTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Maximal number of pages'),
      'stardateFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
        .describe('Starting stardate of comics story'),
      'stardateTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
        .describe('Ending stardate of comics story'),
      'yearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year of comics story'),
      'yearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year of comics story'),
      'photonovel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a photonovel'),
      'adaptation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an adaptation of an episode or a movie'),
    })['~standard'],
  },
  response: { '~standard': ComicsBaseResponseSchema['~standard'] },
})

export const getComicCollectionHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': ComicCollectionFullResponseSchema['~standard'] },
})

export const getComicCollectionSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': ComicCollectionBaseResponseSchema['~standard'] },
})

export const postComicCollectionSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'title?': type('string').describe('Comic collection title'),
      'publishedYearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year the comic collection was published'),
      'publishedYearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year the comic collection was published'),
      'numberOfPagesFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal number of pages'),
      'numberOfPagesTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Maximal number of pages'),
      'stardateFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
        .describe('Starting stardate of comic collection stories'),
      'stardateTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
        .describe('Ending stardate of comic collections stories'),
      'yearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year of comic collection stories'),
      'yearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year of comic collections stories'),
      'photonovel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an photonovel collection'),
    })['~standard'],
  },
  response: { '~standard': ComicCollectionBaseResponseSchema['~standard'] },
})

export const getComicSeriesHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': ComicSeriesFullResponseSchema['~standard'] },
})

export const getComicSeriesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': ComicSeriesBaseResponseSchema['~standard'] },
})

export const postComicSeriesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'title?': type('string').describe('Comic series title'),
      'publishedYearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year the comic series was published'),
      'publishedYearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year the comic series was published'),
      'numberOfIssuesFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal number of issues'),
      'numberOfIssuesTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Maximal number of issues'),
      'stardateFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
        .describe('Starting stardate of comic series stories'),
      'stardateTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
        .describe('Starting stardate of comic series stories'),
      'yearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year of comic series stories'),
      'yearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year of comic series stories'),
      'miniseries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a miniseries'),
      'photonovelSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be photonovel series'),
    })['~standard'],
  },
  response: { '~standard': ComicSeriesBaseResponseSchema['~standard'] },
})

export const getComicStripHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': ComicStripFullResponseSchema['~standard'] },
})

export const getComicStripSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': ComicStripBaseResponseSchema['~standard'] },
})

export const postComicStripSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'title?': type('string').describe('Comic strip title'),
      'publishedYearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year the comic strip was published'),
      'publishedYearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year the comic strip was published'),
      'numberOfPagesFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal number of pages'),
      'numberOfPagesTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Maximal number of pages'),
      'yearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year of comic strip story'),
      'yearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year of comic strip story'),
    })['~standard'],
  },
  response: { '~standard': ComicStripBaseResponseSchema['~standard'] },
})

export const getCompanyHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': CompanyFullResponseSchema['~standard'] },
})

export const getCompanySearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': CompanyBaseResponseSchema['~standard'] },
})

export const postCompanySearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Company name'),
      'broadcaster?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a broadcaster'),
      'collectibleCompany?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a collectible company'),
      'conglomerate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a conglomerate'),
      'digitalVisualEffectsCompany?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a digital visual effects company'),
      'distributor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a distributor'),
      'gameCompany?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a game company'),
      'filmEquipmentCompany?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a film equipment company'),
      'makeUpEffectsStudio?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a make-up effects studio'),
      'mattePaintingCompany?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a matte painting company'),
      'modelAndMiniatureEffectsCompany?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a model and miniature effects company'),
      'postProductionCompany?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a post-production company'),
      'productionCompany?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a production company'),
      'propCompany?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a prop company'),
      'recordLabel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a record label'),
      'specialEffectsCompany?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a special effects company'),
      'tvAndFilmProductionCompany?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a TV and film production company'),
      'videoGameCompany?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a video game company'),
    })['~standard'],
  },
  response: { '~standard': CompanyBaseResponseSchema['~standard'] },
})

export const getConflictHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': ConflictFullResponseSchema['~standard'] },
})

export const getConflictSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': ConflictBaseResponseSchema['~standard'] },
})

export const postConflictSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Conflict name'),
      'yearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year of the conflict'),
      'yearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year of the conflict'),
      'earthConflict?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an Earth conflict'),
      'federationWar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this conflict should be a part of war involving Federation'),
      'klingonWar?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this conflict should be a part of war involving the Klingons'),
      'dominionWarBattle?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this conflict should be a Dominion war battle'),
      'alternateReality?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this conflict should be from alternate reality'),
    })['~standard'],
  },
  response: { '~standard': ConflictBaseResponseSchema['~standard'] },
})

export const getElementHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': ElementFullResponseSchema['~standard'] },
})

export const getElementSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': ElementBaseResponseSchema['~standard'] },
})

export const postElementSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Element name'),
      'symbol?': type('string').describe('Element symbol'),
      'transuranium?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a transuranium'),
      'gammaSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should belong to Gamma series'),
      'hypersonicSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should belong to Hypersonic series'),
      'megaSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should belong to Mega series'),
      'omegaSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should belong to Omega series'),
      'transonicSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should belong to Transonic series'),
      'worldSeries?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should belong to World series'),
    })['~standard'],
  },
  response: { '~standard': ElementBaseResponseSchema['~standard'] },
})

export const getEpisodeHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': EpisodeFullResponseSchema['~standard'] },
})

export const getEpisodeSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': EpisodeBaseResponseSchema['~standard'] },
})

export const postEpisodeSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'title?': type('string').describe('Episode title'),
      'seasonNumberFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal season number'),
      'seasonNumberTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Maximal season number'),
      'episodeNumberFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal episode number in season'),
      'episodeNumberTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Maximal episode number in season'),
      'productionSerialNumber?': type('string').describe('Production serial number'),
      'featureLength?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a feature length episode'),
      'stardateFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
        .describe('Starting stardate of episode story'),
      'stardateTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
        .describe('Ending stardate of episode story'),
      'yearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year of episode story'),
      'yearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year of episode story'),
      'usAirDateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Minimal date the episode was first aired in the United States'),
      'usAirDateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Maximal date the episode was first aired in the United States'),
      'finalScriptDateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Minimal date the episode script was completed'),
      'finalScriptDateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Maximal date the episode script was completed'),
    })['~standard'],
  },
  response: { '~standard': EpisodeBaseResponseSchema['~standard'] },
})

export const getFoodHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': FoodFullResponseSchema['~standard'] },
})

export const getFoodSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': FoodBaseResponseSchema['~standard'] },
})

export const postFoodSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Food name'),
      'earthlyOrigin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be of earthly origin'),
      'dessert?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a dessert'),
      'fruit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a fruit'),
      'herbOrSpice?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an herb or a spice'),
      'sauce?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a sauce'),
      'soup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a soup'),
      'beverage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a beverage'),
      'alcoholicBeverage?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an alcoholic beverage'),
      'juice?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a juice'),
      'tea?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a tea'),
    })['~standard'],
  },
  response: { '~standard': FoodBaseResponseSchema['~standard'] },
})

export const getLiteratureHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': LiteratureFullResponseSchema['~standard'] },
})

export const getLiteratureSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': LiteratureBaseResponseSchema['~standard'] },
})

export const postLiteratureSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'title?': type('string').describe('Literature title'),
      'earthlyOrigin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be of earthly origin'),
      'shakespeareanWork?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a Shakespearean work'),
      'report?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a report'),
      'scientificLiterature?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a scientific literature'),
      'technicalManual?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a technical manual'),
      'religiousLiterature?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a religious literature'),
    })['~standard'],
  },
  response: { '~standard': LiteratureBaseResponseSchema['~standard'] },
})

export const getLocationHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': LocationFullResponseSchema['~standard'] },
})

export const getLocationSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': LocationBaseResponseSchema['~standard'] },
})

export const postLocationSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Location name'),
      'earthlyLocation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an earthly location'),
      'fictionalLocation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a fictional location'),
      'religiousLocation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a religious location'),
      'geographicalLocation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a geographical location'),
      'bodyOfWater?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a body of water'),
      'country?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a country'),
      'subnationalEntity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a subnational entity'),
      'settlement?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a settlement'),
      'usSettlement?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a US settlement'),
      'bajoranSettlement?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a Bajoran settlement'),
      'colony?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a colony'),
      'landform?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a landform'),
      'landmark?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a landmark'),
      'road?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a road'),
      'structure?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a structure'),
      'shipyard?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a shipyard'),
      'buildingInterior?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a building interior'),
      'establishment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a establishment'),
      'medicalEstablishment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a medical establishment'),
      'ds9Establishment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a DS9 establishment'),
      'school?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a school'),
      'mirror?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this location should be from mirror universe'),
      'alternateReality?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this location should be from alternate reality'),
    })['~standard'],
  },
  response: { '~standard': LocationBaseResponseSchema['~standard'] },
})

export const getMagazineHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': MagazineFullResponseSchema['~standard'] },
})

export const getMagazineSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': MagazineBaseResponseSchema['~standard'] },
})

export const postMagazineSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'title?': type('string').describe('Magazine title'),
      'publishedYearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year the magazine was published'),
      'publishedYearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year the magazine was published'),
      'numberOfPagesFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal number of pages'),
      'numberOfPagesTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Maximal number of pages'),
    })['~standard'],
  },
  response: { '~standard': MagazineBaseResponseSchema['~standard'] },
})

export const getMagazineSeriesHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': MagazineSeriesFullResponseSchema['~standard'] },
})

export const getMagazineSeriesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': MagazineSeriesBaseResponseSchema['~standard'] },
})

export const postMagazineSeriesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'title?': type('string').describe('Magazine series title'),
      'publishedYearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year the magazine series was published'),
      'publishedYearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year the magazine series was published'),
      'numberOfIssuesFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal number of issues'),
      'numberOfIssuesTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Maximal number of issues'),
    })['~standard'],
  },
  response: { '~standard': MagazineSeriesBaseResponseSchema['~standard'] },
})

export const getMaterialHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': MaterialFullResponseSchema['~standard'] },
})

export const getMaterialSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': MaterialBaseResponseSchema['~standard'] },
})

export const postMaterialSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Material name'),
      'chemicalCompound?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a chemical compound'),
      'biochemicalCompound?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a biochemical compound'),
      'drug?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a drug'),
      'poisonousSubstance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a poisonous substance'),
      'explosive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an explosive'),
      'gemstone?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a gemstone'),
      'alloyOrComposite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an alloy or a composite'),
      'fuel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a fuel'),
      'mineral?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a mineral'),
      'preciousMaterial?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a precious material'),
    })['~standard'],
  },
  response: { '~standard': MaterialBaseResponseSchema['~standard'] },
})

export const getMedicalConditionHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': MedicalConditionFullResponseSchema['~standard'] },
})

export const getMedicalConditionSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': MedicalConditionBaseResponseSchema['~standard'] },
})

export const postMedicalConditionSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Medical condition name'),
      'psychologicalCondition?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a psychological condition'),
    })['~standard'],
  },
  response: { '~standard': MedicalConditionBaseResponseSchema['~standard'] },
})

export const getMovieHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': MovieFullResponseSchema['~standard'] },
})

export const getMovieSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': MovieBaseResponseSchema['~standard'] },
})

export const postMovieSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'title?': type('string').describe('Movie title'),
      'stardateFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
        .describe('Starting stardate of movie story'),
      'stardateTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
        .describe('Ending stardate of movie story'),
      'yearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year of movie story'),
      'yearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year of movie story'),
      'usReleaseDateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Minimal date the movie was first released in the United States'),
      'usReleaseDateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Maximal date the movie was first released in the United States'),
    })['~standard'],
  },
  response: { '~standard': MovieBaseResponseSchema['~standard'] },
})

export const getOccupationHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': OccupationFullResponseSchema['~standard'] },
})

export const getOccupationSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': OccupationBaseResponseSchema['~standard'] },
})

export const postOccupationSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Occupation name'),
      'legalOccupation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a legal occupation'),
      'medicalOccupation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a medical occupation'),
      'scientificOccupation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a scientific occupation'),
    })['~standard'],
  },
  response: { '~standard': OccupationBaseResponseSchema['~standard'] },
})

export const getOrganizationHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': OrganizationFullResponseSchema['~standard'] },
})

export const getOrganizationSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': OrganizationBaseResponseSchema['~standard'] },
})

export const postOrganizationSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Organization name'),
      'government?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a government'),
      'intergovernmentalOrganization?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an intergovernmental organization'),
      'researchOrganization?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a research organization'),
      'sportOrganization?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a sport organization'),
      'medicalOrganization?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a medical organization'),
      'militaryOrganization?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a military organization'),
      'militaryUnit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a military unit'),
      'governmentAgency?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a government agency'),
      'lawEnforcementAgency?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a law enforcement agency'),
      'prisonOrPenalColony?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a prison or penal colony'),
      'mirror?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this organization should be from mirror universe'),
      'alternateReality?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this organization should be from alternate reality'),
    })['~standard'],
  },
  response: { '~standard': OrganizationBaseResponseSchema['~standard'] },
})

export const getPerformerHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': PerformerFullResponseSchema['~standard'] },
})

export const getPerformerSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': PerformerBaseResponseSchema['~standard'] },
})

export const postPerformerSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Performer name'),
      'birthName?': type('string').describe('Performer birth name'),
      'gender?': type('string').describe('Performer gender'),
      'dateOfBirthFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Minimal date the performer was born'),
      'dateOfBirthTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Maximal date the performer was born'),
      'placeOfBirth?': type('string').describe('Place the performer was born'),
      'dateOfDeathFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Minimal date the performer died'),
      'dateOfDeathTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Maximal date the performer died'),
      'placeOfDeath?': type('string').describe('Place the performer died'),
      'animalPerformer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an animal performer'),
      'disPerformer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a performer that appeared in Star Trek: Discovery'),
      'ds9Performer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a performer that appeared in Star Trek: Deep Space Nine'),
      'entPerformer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a performer that appeared in Star Trek: Enterprise'),
      'filmPerformer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a performer that appeared in a Star Trek movie'),
      'standInPerformer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a stand-in performer'),
      'stuntPerformer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a stunt performer'),
      'tasPerformer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether it should be a performer that appeared in Star Trek: The Animated Series',
        ),
      'tngPerformer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether it should be a performer that appeared in Star Trek: The Next Generation',
        ),
      'tosPerformer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Whether it should be a performer that appeared in Star Trek: The Original Series',
        ),
      'videoGamePerformer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a video game performer'),
      'voicePerformer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a voice performer'),
      'voyPerformer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a performer that appeared in Star Trek: Voyager'),
    })['~standard'],
  },
  response: { '~standard': PerformerBaseResponseSchema['~standard'] },
})

export const getSeasonHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': SeasonFullResponseSchema['~standard'] },
})

export const getSeasonSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': SeasonBaseResponseSchema['~standard'] },
})

export const postSeasonSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'title?': type('string').describe('Season title'),
      'seasonNumberFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal season number'),
      'seasonNumberTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Maximal season number'),
      'numberOfEpisodesFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal number of episodes in season'),
      'numberOfEpisodesTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Maximal number of episodes in season'),
    })['~standard'],
  },
  response: { '~standard': SeasonBaseResponseSchema['~standard'] },
})

export const getSeriesHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': SeriesFullResponseSchema['~standard'] },
})

export const getSeriesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': SeriesBaseResponseSchema['~standard'] },
})

export const postSeriesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'title?': type('string').describe('Series title'),
      'abbreviation?': type('string').describe('Series abbreviation'),
      'productionStartYearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal year the series production started'),
      'productionStartYearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Maximal year the series production started'),
      'productionEndYearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal year the series production ended'),
      'productionEndYearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Maximal year the series production ended'),
      'originalRunStartDateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Minimal date the series originally ran from'),
      'originalRunStartDateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Maximal date the series originally ran from'),
      'originalRunEndDateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Minimal date the series originally ran to'),
      'originalRunEndDateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Maximal date the series originally ran to'),
    })['~standard'],
  },
  response: { '~standard': SeriesBaseResponseSchema['~standard'] },
})

export const getSoundtrackHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': SoundtrackFullResponseSchema['~standard'] },
})

export const getSoundtrackSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': SoundtrackBaseResponseSchema['~standard'] },
})

export const postSoundtrackSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'title?': type('string').describe('Soundtrack title'),
      'releaseDateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Minimal release date'),
      'releaseDateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Maximal release date'),
      'lengthFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal length, in seconds'),
      'lengthTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Maximal length, in seconds'),
    })['~standard'],
  },
  response: { '~standard': SoundtrackBaseResponseSchema['~standard'] },
})

export const getSpacecraftHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': SpacecraftFullResponseSchema['~standard'] },
})

export const getSpacecraftSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': SpacecraftBaseResponseSchema['~standard'] },
})

export const postSpacecraftSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: { '~standard': type({ 'name?': type('string').describe('Spacecraft name') })['~standard'] },
  response: { '~standard': SpacecraftBaseResponseSchema['~standard'] },
})

export const getSpacecraftClassHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': SpacecraftClassFullResponseSchema['~standard'] },
})

export const getSpacecraftClassSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': SpacecraftClassBaseResponseSchema['~standard'] },
})

export const postSpacecraftClassSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Spacecraft class name'),
      'warpCapableSpecies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a warp-capable spacecraft class'),
      'alternateReality?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this spacecraft class should be from alternate reality'),
    })['~standard'],
  },
  response: { '~standard': SpacecraftClassBaseResponseSchema['~standard'] },
})

export const getSpeciesHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': SpeciesFullResponseSchema['~standard'] },
})

export const getSpeciesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': SpeciesBaseResponseSchema['~standard'] },
})

export const postSpeciesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Species name'),
      'extinctSpecies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an extinct species'),
      'warpCapableSpecies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a warp-capable species'),
      'extraGalacticSpecies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be an extra-galactic species'),
      'humanoidSpecies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a humanoid species'),
      'reptilianSpecies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a reptilian species'),
      'nonCorporealSpecies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a non-corporeal species'),
      'shapeshiftingSpecies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a shapeshifting species'),
      'spaceborneSpecies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a spaceborne species'),
      'telepathicSpecies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a telepathic species'),
      'transDimensionalSpecies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a trans-dimensional species'),
      'unnamedSpecies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a unnamed species'),
      'alternateReality?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this species should be from alternate reality'),
    })['~standard'],
  },
  response: { '~standard': SpeciesBaseResponseSchema['~standard'] },
})

export const getStaffHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': StaffFullResponseSchema['~standard'] },
})

export const getStaffSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': StaffBaseResponseSchema['~standard'] },
})

export const postStaffSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Staff name'),
      'birthName?': type('string').describe('Staff birth name'),
      'gender?': type('string').describe('Staff gender'),
      'dateOfBirthFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Minimal date the staff was born'),
      'dateOfBirthTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Maximal date the staff was born'),
      'placeOfBirth?': type('string').describe('Place the staff was born'),
      'dateOfDeathFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Minimal date the staff died'),
      'dateOfDeathTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Maximal date the staff died'),
      'placeOfDeath?': type('string').describe('Place the staff died'),
      'artDepartment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be from art department'),
      'artDirector?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be an art director'),
      'productionDesigner?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a production designer'),
      'cameraAndElectricalDepartment?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be from camera and electrical department'),
      'cinematographer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a cinematographer'),
      'castingDepartment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be from casting department'),
      'costumeDepartment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be from costume department'),
      'costumeDesigner?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a custume designer'),
      'director?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a director'),
      'assistantOrSecondUnitDirector?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be an assistant or secound unit director director'),
      'exhibitAndAttractionStaff?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be an exhibit and attraction staff'),
      'filmEditor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a film editor'),
      'linguist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a linguist'),
      'locationStaff?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a location staff'),
      'makeupStaff?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a make-up staff'),
      'musicDepartment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be from music department'),
      'composer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a composer'),
      'personalAssistant?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a personal assistant'),
      'producer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a producer'),
      'productionAssociate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a production associate'),
      'productionStaff?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a production staff'),
      'publicationStaff?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a publication staff'),
      'scienceConsultant?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a science consultant'),
      'soundDepartment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be from sound department'),
      'specialAndVisualEffectsStaff?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a special and visual effects staff'),
      'author?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be an author'),
      'audioAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be an audio author'),
      'calendarArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a calendar artist'),
      'comicArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a comic artist'),
      'comicAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a comic author'),
      'comicColorArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a comic color artist'),
      'comicInteriorArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a comic interior artist'),
      'comicInkArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a comic ink artist'),
      'comicPencilArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a comic pencil artist'),
      'comicLetterArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a comic letter artist'),
      'comicStripArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a comic strip artist'),
      'gameArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a game artist'),
      'gameAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a game author'),
      'novelArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a novel artist'),
      'novelAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a novel author'),
      'referenceArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a reference artist'),
      'referenceAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a reference author'),
      'publicationArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a publication artist'),
      'publicationDesigner?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a publication designer'),
      'publicationEditor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a publication editor'),
      'publicityArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a publicity artist'),
      'cbsDigitalStaff?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a part of CBS digital staff'),
      'ilmProductionStaff?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a part of ILM production staff'),
      'specialFeaturesStaff?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a special features artist'),
      'storyEditor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a story editor'),
      'studioExecutive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a studio executive'),
      'stuntDepartment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be from stunt department'),
      'transportationDepartment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be from transportation department'),
      'videoGameProductionStaff?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person is video game production staff'),
      'writer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this person should be a writer'),
    })['~standard'],
  },
  response: { '~standard': StaffBaseResponseSchema['~standard'] },
})

export const getTechnologyHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': TechnologyFullResponseSchema['~standard'] },
})

export const getTechnologySearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': TechnologyBaseResponseSchema['~standard'] },
})

export const postTechnologySearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Technology name'),
      'borgTechnology?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a Borg technology'),
      'borgComponent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a Borg component'),
      'communicationsTechnology?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a communications technology'),
      'computerTechnology?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a computer technology'),
      'computerProgramming?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a technology related to computer programming'),
      'subroutine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a subroutine'),
      'database?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a database'),
      'energyTechnology?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a energy technology'),
      'fictionalTechnology?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a fictional technology'),
      'holographicTechnology?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a holographic technology'),
      'identificationTechnology?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a identification technology'),
      'lifeSupportTechnology?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a life support technology'),
      'sensorTechnology?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a sensor technology'),
      'shieldTechnology?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a shield technology'),
      'tool?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a tool'),
      'culinaryTool?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a culinary tool'),
      'engineeringTool?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a engineering tool'),
      'householdTool?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a household tool'),
      'medicalEquipment?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a medical equipment'),
      'transporterTechnology?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe("Whether it's a transporter technology"),
    })['~standard'],
  },
  response: { '~standard': TechnologyBaseResponseSchema['~standard'] },
})

export const getTitleHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': TitleFullResponseSchema['~standard'] },
})

export const getTitleSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': TitleBaseResponseSchema['~standard'] },
})

export const postTitleSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Title name'),
      'militaryRank?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a military rank'),
      'fleetRank?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a fleet rank'),
      'religiousTitle?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a religious title'),
      'position?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a position'),
      'mirror?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this title should be from mirror universe'),
    })['~standard'],
  },
  response: { '~standard': TitleBaseResponseSchema['~standard'] },
})

export const getTradingCardHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': TradingCardFullResponseSchema['~standard'] },
})

export const getTradingCardSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': TradingCardBaseResponseSchema['~standard'] },
})

export const postTradingCardSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Trading card name'),
      'tradingCardDeckUid?': type('string').describe('UID of trading card deck'),
      'tradingCardSetUid?': type('string').describe('UID of trading card set'),
    })['~standard'],
  },
  response: { '~standard': TradingCardBaseResponseSchema['~standard'] },
})

export const getTradingCardDeckHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': TradingCardDeckFullResponseSchema['~standard'] },
})

export const getTradingCardDeckSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': TradingCardDeckBaseResponseSchema['~standard'] },
})

export const postTradingCardDeckSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Trading card deck name'),
      'tradingCardSetUid?': type('string').describe('UID of trading card set'),
    })['~standard'],
  },
  response: { '~standard': TradingCardDeckBaseResponseSchema['~standard'] },
})

export const getTradingCardSetHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': TradingCardSetFullResponseSchema['~standard'] },
})

export const getTradingCardSetSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': TradingCardSetBaseResponseSchema['~standard'] },
})

export const postTradingCardSetSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Trading card set name'),
      'releaseYearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year the trading card set was released'),
      'releaseYearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year the trading card set was released'),
      'cardsPerPackFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal number of cards per deck'),
      'cardsPerPackTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal number of cards per deck'),
      'packsPerBoxFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal number of packs per box'),
      'packsPerBoxTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal number of packs per box'),
      'boxesPerCaseFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal number of boxes per case'),
      'boxesPerCaseTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal number of boxes per case'),
      'productionRunFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal production run'),
      'productionRunTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal production run'),
      'productionRunUnit?': type('string').describe('Production run unit'),
      'cardWidthFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Minimal card width, in inches'),
      'cardWidthTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Minimal card width, in inches'),
      'cardHeightFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Minimal card height, in inches'),
      'cardHeightTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Minimal card height, in inches'),
    })['~standard'],
  },
  response: { '~standard': TradingCardSetBaseResponseSchema['~standard'] },
})

export const getVideoGameHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': VideoGameFullResponseSchema['~standard'] },
})

export const getVideoGameSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': VideoGameBaseResponseSchema['~standard'] },
})

export const postVideoGameSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'title?': type('string').describe('Video game title'),
      'releaseDateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Minimal date the video game was first released'),
      'releaseDateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('Minimal date the video game was first released'),
    })['~standard'],
  },
  response: { '~standard': VideoGameBaseResponseSchema['~standard'] },
})

export const getVideoReleaseHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': VideoReleaseFullResponseSchema['~standard'] },
})

export const getVideoReleaseSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': VideoReleaseBaseResponseSchema['~standard'] },
})

export const postVideoReleaseSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'title?': type('string').describe('Video release title'),
      'yearFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Starting year of video release story'),
      'yearTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Ending year of video release story'),
      'runTimeFrom?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal run time, in minutes'),
      'runTimeTo?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('Minimal run time, in minutes'),
    })['~standard'],
  },
  response: { '~standard': VideoReleaseBaseResponseSchema['~standard'] },
})

export const getWeaponHandler = defineHandler({
  query: { '~standard': type({ uid: 'string', 'apiKey?': 'string' })['~standard'] },
  response: { '~standard': WeaponFullResponseSchema['~standard'] },
})

export const getWeaponSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'apiKey?': 'string',
    })['~standard'],
  },
  response: { '~standard': WeaponBaseResponseSchema['~standard'] },
})

export const postWeaponSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'apiKey?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Weapon name'),
      'handHeldWeapon?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a hand-help weapon'),
      'laserTechnology?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a laser technology'),
      'plasmaTechnology?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a plasma technology'),
      'photonicTechnology?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a photonic technology'),
      'phaserTechnology?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether it should be a phaser technology'),
      'mirror?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this weapon should be from mirror universe'),
      'alternateReality?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Whether this weapon should be from alternate reality'),
    })['~standard'],
  },
  response: { '~standard': WeaponBaseResponseSchema['~standard'] },
})
