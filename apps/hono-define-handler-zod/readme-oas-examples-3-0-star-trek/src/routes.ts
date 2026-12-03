import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AnimalHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Animal unique ID' }),
    name: z.string().meta({ description: 'Animal name' }),
  })
  .meta({ description: 'Header animal, embedded in other objects' })

export type AnimalHeader = z.infer<typeof AnimalHeaderSchema>

export const AnimalBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Animal unique ID' }),
    name: z.string().meta({ description: 'Animal name' }),
    earthAnimal: z.boolean().meta({ description: "Whether it's an earth animal" }).exactOptional(),
    earthInsect: z.boolean().meta({ description: "Whether it's an earth insect" }).exactOptional(),
    avian: z.boolean().meta({ description: "Whether it's an avian" }).exactOptional(),
    canine: z.boolean().meta({ description: "Whether it's a canine" }).exactOptional(),
    feline: z.boolean().meta({ description: "Whether it's a feline" }).exactOptional(),
  })
  .meta({ description: 'Base animal, returned in search results' })

export type AnimalBase = z.infer<typeof AnimalBaseSchema>

export const AnimalFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Animal unique ID' }),
    name: z.string().meta({ description: 'Animal name' }),
    earthAnimal: z.boolean().meta({ description: "Whether it's an earth animal" }).exactOptional(),
    earthInsect: z.boolean().meta({ description: "Whether it's an earth insect" }).exactOptional(),
    avian: z.boolean().meta({ description: "Whether it's an avian" }).exactOptional(),
    canine: z.boolean().meta({ description: "Whether it's a canine" }).exactOptional(),
    feline: z.boolean().meta({ description: "Whether it's a feline" }).exactOptional(),
  })
  .meta({ description: 'Full animal, returned when queried using UID' })

export type AnimalFull = z.infer<typeof AnimalFullSchema>

export const ResponsePageSchema = z
  .object({
    pageNumber: z.int32().meta({ description: 'Zero-based page number' }).exactOptional(),
    pageSize: z.int32().meta({ description: 'Page size' }).exactOptional(),
    numberOfElements: z.int32().meta({ description: 'Number of elements in page' }).exactOptional(),
    totalElements: z.int32().meta({ description: 'Total elements found' }).exactOptional(),
    totalPages: z.int32().meta({ description: 'Total pages found' }).exactOptional(),
    firstPage: z.boolean().meta({ description: 'Whether it is the first page' }).exactOptional(),
    lastPage: z.boolean().meta({ description: 'Whether it is the last page' }).exactOptional(),
  })
  .meta({ description: 'Object describing response page' })

export type ResponsePage = z.infer<typeof ResponsePageSchema>

export const ResponseSortDirectionSchema = z
  .enum(['ASC', 'DESC'])
  .meta({ description: 'Sort direction' })

export type ResponseSortDirection = z.infer<typeof ResponseSortDirectionSchema>

export const ResponseSortClauseSchema = z
  .object({
    name: z.string().meta({ description: 'Field name results are sorted by' }),
    direction: ResponseSortDirectionSchema,
    clauseOrder: z.int().meta({ description: 'Order in which this clause was applied' }),
  })
  .meta({ description: 'Single response sort clause' })

export type ResponseSortClause = z.infer<typeof ResponseSortClauseSchema>

export const ResponseSortSchema = z
  .object({
    clauses: z
      .array(ResponseSortClauseSchema)
      .meta({ description: 'List of response sort rules' })
      .exactOptional(),
  })
  .meta({ description: 'Response sort' })

export type ResponseSort = z.infer<typeof ResponseSortSchema>

export const AnimalBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    animals: z
      .array(AnimalBaseSchema)
      .meta({ description: 'List of animals matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for animals search' })

export type AnimalBaseResponse = z.infer<typeof AnimalBaseResponseSchema>

export const AnimalFullResponseSchema = z
  .object({ animal: AnimalFullSchema.exactOptional() })
  .meta({ description: 'Response object for single animal query' })

export type AnimalFullResponse = z.infer<typeof AnimalFullResponseSchema>

export const AstronomicalObjectHeaderSchema = z
  .object({
    uid: z.string().meta({ description: "Astronomical object's unique ID" }),
    name: z.string().meta({ description: 'Astronomical object name' }),
  })
  .meta({ description: 'Header astronomical object, embedded in other objects' })

export type AstronomicalObjectHeader = z.infer<typeof AstronomicalObjectHeaderSchema>

export const AstronomicalObjectTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'Astronomical object type' })

export type AstronomicalObjectType = z.infer<typeof AstronomicalObjectTypeSchema>

export const AstronomicalObjectBaseSchema = z
  .object({
    uid: z.string().meta({ description: "Astronomical object's unique ID" }),
    name: z.string().meta({ description: 'Astronomical object name' }),
    astronomicalObjectType: AstronomicalObjectTypeSchema,
    location: AstronomicalObjectHeaderSchema.exactOptional(),
  })
  .meta({ description: 'Base astronomical object, returned in search results' })

export type AstronomicalObjectBase = z.infer<typeof AstronomicalObjectBaseSchema>

export const AstronomicalObjectFullSchema = z
  .object({
    uid: z.string().meta({ description: "Astronomical object's unique ID" }),
    name: z.string().meta({ description: 'Astronomical object name' }),
    astronomicalObjectType: AstronomicalObjectTypeSchema,
    location: AstronomicalObjectBaseSchema.exactOptional(),
    astronomicalObjects: z
      .array(AstronomicalObjectBaseSchema)
      .meta({
        description:
          'Astronomical objects located in this astronomical object, like planets in a star system',
      })
      .exactOptional(),
  })
  .meta({ description: 'Full astronomical object, returned when queried using UID' })

export type AstronomicalObjectFull = z.infer<typeof AstronomicalObjectFullSchema>

export const AstronomicalObjectBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    astronomicalObjects: z
      .array(AstronomicalObjectBaseSchema)
      .meta({ description: 'List of astronomical objects matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for astronomical objects search' })

export type AstronomicalObjectBaseResponse = z.infer<typeof AstronomicalObjectBaseResponseSchema>

export const AstronomicalObjectFullResponseSchema = z
  .object({ astronomicalObject: AstronomicalObjectFullSchema.exactOptional() })
  .meta({ description: 'Response object for single astronomical object query' })

export type AstronomicalObjectFullResponse = z.infer<typeof AstronomicalObjectFullResponseSchema>

export const BloodTypeSchema = z
  .enum(['B_NEGATIVE', 'O_NEGATIVE', 'T_NEGATIVE'])
  .meta({ description: 'Blood type' })

export type BloodType = z.infer<typeof BloodTypeSchema>

export const BookHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Book unique ID' }),
    title: z.string().meta({ description: 'Book title' }),
  })
  .meta({ description: 'Header book, embedded in other objects' })

export type BookHeader = z.infer<typeof BookHeaderSchema>

export const BookBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Book unique ID' }),
    title: z.string().meta({ description: 'Book title' }),
    publishedYear: z.int().meta({ description: 'Year the book was published' }).exactOptional(),
    publishedMonth: z.int().meta({ description: 'Month the book was published' }).exactOptional(),
    publishedDay: z.int().meta({ description: 'Day the book was published' }).exactOptional(),
    numberOfPages: z.int().meta({ description: 'Number of pages' }).exactOptional(),
    stardateFrom: z
      .float32()
      .meta({ description: 'Starting stardate of book story' })
      .exactOptional(),
    stardateTo: z.float32().meta({ description: 'Ending stardate of book story' }).exactOptional(),
    yearFrom: z.int().meta({ description: 'Starting year of book story' }).exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of book story' }).exactOptional(),
    novel: z.boolean().meta({ description: "Whether it's a novel" }),
    referenceBook: z.boolean().meta({ description: "Whether it's a reference book" }),
    biographyBook: z.boolean().meta({ description: "Whether it's a biography book" }),
    rolePlayingBook: z.boolean().meta({ description: "Whether it's a role playing book" }),
    eBook: z.boolean().meta({ description: "Whether it's an eBook" }),
    anthology: z.boolean().meta({ description: "Whether it's an anthology" }),
    novelization: z.boolean().meta({ description: "Whether it's a novelization" }),
    audiobook: z
      .boolean()
      .meta({
        description:
          "Whether it's an audiobook, or has been release as an audiobook in addition to other form",
      }),
    audiobookAbridged: z
      .boolean()
      .meta({ description: "If it's an audiobook, whether it's been abridged" }),
    audiobookPublishedYear: z
      .int()
      .meta({ description: 'Year the audiobook was published' })
      .exactOptional(),
    audiobookPublishedMonth: z
      .int()
      .meta({ description: 'Month the audiobook was published' })
      .exactOptional(),
    audiobookPublishedDay: z
      .int()
      .meta({ description: 'Day the audiobook was published' })
      .exactOptional(),
    audiobookRunTime: z
      .int()
      .meta({ description: 'Audiobook run time, in minutes' })
      .exactOptional(),
    productionNumber: z.string().meta({ description: "Book's production number" }).exactOptional(),
  })
  .meta({ description: 'Base book, returned in search results' })

export type BookBase = z.infer<typeof BookBaseSchema>

export const BookSeriesBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Book series unique ID' }),
    title: z.string().meta({ description: 'Book series title' }),
    publishedYearFrom: z
      .int()
      .meta({ description: 'Year from which the book series was published' })
      .exactOptional(),
    publishedMonthFrom: z
      .int()
      .meta({ description: 'Month from which the book series was published' })
      .exactOptional(),
    publishedYearTo: z
      .int()
      .meta({ description: 'Year to which the book series was published' })
      .exactOptional(),
    publishedMonthTo: z
      .int()
      .meta({ description: 'Month to which the book series was published' })
      .exactOptional(),
    numberOfBooks: z.int().meta({ description: 'Number of pages' }).exactOptional(),
    yearFrom: z.int().meta({ description: 'Starting year of book series stories' }).exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of book series stories' }).exactOptional(),
    miniseries: z.boolean().meta({ description: "Whether it's a miniseries" }).exactOptional(),
    eBookSeries: z.boolean().meta({ description: "Whether it's a e-book series" }).exactOptional(),
  })
  .meta({ description: 'Base book series, returned in search results' })

export type BookSeriesBase = z.infer<typeof BookSeriesBaseSchema>

export const GenderSchema = z.enum(['F', 'M']).meta({ description: 'Gender' })

export type Gender = z.infer<typeof GenderSchema>

export const StaffBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Staff unique ID' }),
    name: z.string().meta({ description: 'Staff name' }),
    birthName: z.string().meta({ description: 'Staff birth name' }).exactOptional(),
    gender: GenderSchema.exactOptional(),
    dateOfBirth: z.iso.date().meta({ description: 'Date the staff was born' }).exactOptional(),
    placeOfBirth: z.string().meta({ description: 'Place the staff was born' }).exactOptional(),
    dateOfDeath: z.iso.date().meta({ description: 'Date the staff died' }).exactOptional(),
    placeOfDeath: z.string().meta({ description: 'Place the staff died' }).exactOptional(),
    artDepartment: z
      .boolean()
      .meta({ description: 'Whether this person if from art department' })
      .exactOptional(),
    artDirector: z
      .boolean()
      .meta({ description: 'Whether this person is an art director' })
      .exactOptional(),
    productionDesigner: z
      .boolean()
      .meta({ description: 'Whether this person is a production designer' })
      .exactOptional(),
    cameraAndElectricalDepartment: z
      .boolean()
      .meta({ description: 'Whether this person is from camera and electrical department' })
      .exactOptional(),
    cinematographer: z
      .boolean()
      .meta({ description: 'Whether this person is a cinematographer' })
      .exactOptional(),
    castingDepartment: z
      .boolean()
      .meta({ description: 'Whether this person is from casting department' })
      .exactOptional(),
    costumeDepartment: z
      .boolean()
      .meta({ description: 'Whether this person is from costume department' })
      .exactOptional(),
    costumeDesigner: z
      .boolean()
      .meta({ description: 'Whether this person is a custume designer' })
      .exactOptional(),
    director: z
      .boolean()
      .meta({ description: 'Whether this person is a director' })
      .exactOptional(),
    assistantOrSecondUnitDirector: z
      .boolean()
      .meta({
        description: 'Whether this person is an assistant or secound unit director director',
      })
      .exactOptional(),
    exhibitAndAttractionStaff: z
      .boolean()
      .meta({ description: 'Whether this person is an exhibit and tttraction staff' })
      .exactOptional(),
    filmEditor: z
      .boolean()
      .meta({ description: 'Whether this person is a film editor' })
      .exactOptional(),
    linguist: z
      .boolean()
      .meta({ description: 'Whether this person is a linguist' })
      .exactOptional(),
    locationStaff: z
      .boolean()
      .meta({ description: 'Whether this person is a location staff' })
      .exactOptional(),
    makeupStaff: z
      .boolean()
      .meta({ description: 'Whether this person is a make-up staff' })
      .exactOptional(),
    musicDepartment: z
      .boolean()
      .meta({ description: 'Whether this person is from music department' })
      .exactOptional(),
    composer: z
      .boolean()
      .meta({ description: 'Whether this person is a composer' })
      .exactOptional(),
    personalAssistant: z
      .boolean()
      .meta({ description: 'Whether this person is a personal assistant' })
      .exactOptional(),
    producer: z
      .boolean()
      .meta({ description: 'Whether this person is a producer' })
      .exactOptional(),
    productionAssociate: z
      .boolean()
      .meta({ description: 'Whether this person is a production associate' })
      .exactOptional(),
    productionStaff: z
      .boolean()
      .meta({ description: 'Whether this person is a production staff' })
      .exactOptional(),
    publicationStaff: z
      .boolean()
      .meta({ description: 'Whether this person is a publication staff' })
      .exactOptional(),
    scienceConsultant: z
      .boolean()
      .meta({ description: 'Whether this person is a science consultant' })
      .exactOptional(),
    soundDepartment: z
      .boolean()
      .meta({ description: 'Whether this person is from sound department' })
      .exactOptional(),
    specialAndVisualEffectsStaff: z
      .boolean()
      .meta({ description: 'Whether this person is a special and visual effects staff' })
      .exactOptional(),
    author: z.boolean().meta({ description: 'Whether this person is an author' }).exactOptional(),
    audioAuthor: z
      .boolean()
      .meta({ description: 'Whether this person is an audio author' })
      .exactOptional(),
    calendarArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a calendar artist' })
      .exactOptional(),
    comicArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a comic artist' })
      .exactOptional(),
    comicAuthor: z
      .boolean()
      .meta({ description: 'Whether this person is a comic author' })
      .exactOptional(),
    comicColorArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a comic color artist' })
      .exactOptional(),
    comicInteriorArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a comic interior artist' })
      .exactOptional(),
    comicInkArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a comic ink artist' })
      .exactOptional(),
    comicPencilArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a comic pencil artist' })
      .exactOptional(),
    comicLetterArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a comic letter artist' })
      .exactOptional(),
    comicStripArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a comic strip artist' })
      .exactOptional(),
    gameArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a game artist' })
      .exactOptional(),
    gameAuthor: z
      .boolean()
      .meta({ description: 'Whether this person is a game author' })
      .exactOptional(),
    novelArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a novel artist' })
      .exactOptional(),
    novelAuthor: z
      .boolean()
      .meta({ description: 'Whether this person is a novel author' })
      .exactOptional(),
    referenceArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a reference artist' })
      .exactOptional(),
    referenceAuthor: z
      .boolean()
      .meta({ description: 'Whether this person is a reference author' })
      .exactOptional(),
    publicationArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a publication artist' })
      .exactOptional(),
    publicationDesigner: z
      .boolean()
      .meta({ description: 'Whether this person is a publication designer' })
      .exactOptional(),
    publicationEditor: z
      .boolean()
      .meta({ description: 'Whether this person is a publication editor' })
      .exactOptional(),
    publicityArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a publication artist' })
      .exactOptional(),
    cbsDigitalStaff: z
      .boolean()
      .meta({ description: 'Whether this person is a part of CBS digital staff' })
      .exactOptional(),
    ilmProductionStaff: z
      .boolean()
      .meta({ description: 'Whether this person is a part of ILM production staff' })
      .exactOptional(),
    specialFeaturesStaff: z
      .boolean()
      .meta({ description: 'Whether this person is a special features artist' })
      .exactOptional(),
    storyEditor: z
      .boolean()
      .meta({ description: 'Whether this person is a story editor' })
      .exactOptional(),
    studioExecutive: z
      .boolean()
      .meta({ description: 'Whether this person is a studio executive' })
      .exactOptional(),
    stuntDepartment: z
      .boolean()
      .meta({ description: 'Whether this person is from stunt department' })
      .exactOptional(),
    transportationDepartment: z
      .boolean()
      .meta({ description: 'Whether this person is from transportation department' })
      .exactOptional(),
    videoGameProductionStaff: z
      .boolean()
      .meta({ description: 'Whether this person is video game production staff' })
      .exactOptional(),
    writer: z.boolean().meta({ description: 'Whether this person is a writer' }).exactOptional(),
  })
  .meta({ description: 'Base staff, returned in search results' })

export type StaffBase = z.infer<typeof StaffBaseSchema>

export const CompanyBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Company unique ID' }),
    name: z.string().meta({ description: 'Company name' }),
    broadcaster: z.boolean().meta({ description: "Whether it's a broadcaster" }).exactOptional(),
    collectibleCompany: z
      .boolean()
      .meta({ description: "Whether it's a collectible company" })
      .exactOptional(),
    conglomerate: z.boolean().meta({ description: "Whether it's a conglomerate" }).exactOptional(),
    digitalVisualEffectsCompany: z
      .boolean()
      .meta({ description: "Whether it's a digital visual effects company" })
      .exactOptional(),
    distributor: z.boolean().meta({ description: "Whether it's a distributor" }).exactOptional(),
    gameCompany: z.boolean().meta({ description: "Whether it's a game company" }).exactOptional(),
    filmEquipmentCompany: z
      .boolean()
      .meta({ description: "Whether it's a film equipment company" })
      .exactOptional(),
    makeUpEffectsStudio: z
      .boolean()
      .meta({ description: "Whether it's a make-up effects studio" })
      .exactOptional(),
    mattePaintingCompany: z
      .boolean()
      .meta({ description: "Whether it's a matte painting company" })
      .exactOptional(),
    modelAndMiniatureEffectsCompany: z
      .boolean()
      .meta({ description: "Whether it's a model and miniature effects company" })
      .exactOptional(),
    postProductionCompany: z
      .boolean()
      .meta({ description: "Whether it's a post-production company" })
      .exactOptional(),
    productionCompany: z
      .boolean()
      .meta({ description: "Whether it's a production company" })
      .exactOptional(),
    propCompany: z.boolean().meta({ description: "Whether it's a prop company" }).exactOptional(),
    recordLabel: z.boolean().meta({ description: "Whether it's a record label" }).exactOptional(),
    specialEffectsCompany: z
      .boolean()
      .meta({ description: "Whether it's a special effects company" })
      .exactOptional(),
    tvAndFilmProductionCompany: z
      .boolean()
      .meta({ description: "Whether it's a TV and film production company" })
      .exactOptional(),
    videoGameCompany: z
      .boolean()
      .meta({ description: "Whether it's a video game company" })
      .exactOptional(),
  })
  .meta({ description: 'Base company, returned in search results' })

export type CompanyBase = z.infer<typeof CompanyBaseSchema>

export const MaritalStatusSchema = z
  .enum([
    'SINGLE',
    'ENGAGED',
    'MARRIED',
    'DIVORCED',
    'REMARRIED',
    'SEPARATED',
    'WIDOWED',
    'CAPTAINS_WOMAN',
  ])
  .meta({ description: 'Marital status' })

export type MaritalStatus = z.infer<typeof MaritalStatusSchema>

export const CharacterBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Character unique ID' }),
    name: z.string().meta({ description: 'Character name' }),
    gender: GenderSchema.exactOptional(),
    yearOfBirth: z.int().meta({ description: 'Year the character was born' }).exactOptional(),
    monthOfBirth: z.int().meta({ description: 'Month the character was born' }).exactOptional(),
    dayOfBirth: z.int().meta({ description: 'Day the character was born' }).exactOptional(),
    placeOfBirth: z.string().meta({ description: 'Place of birth' }).exactOptional(),
    yearOfDeath: z.int().meta({ description: 'Year the character died' }).exactOptional(),
    monthOfDeath: z.int().meta({ description: 'Month the character died' }).exactOptional(),
    dayOfDeath: z.int().meta({ description: 'Day the character died' }).exactOptional(),
    placeOfDeath: z.string().meta({ description: 'Place of death' }).exactOptional(),
    height: z.int().meta({ description: 'Height in centimeters' }).exactOptional(),
    weight: z.int().meta({ description: 'Weight in kilograms' }).exactOptional(),
    deceased: z
      .boolean()
      .meta({ description: 'Whether this character is deceased' })
      .exactOptional(),
    bloodType: BloodTypeSchema.exactOptional(),
    maritalStatus: MaritalStatusSchema.exactOptional(),
    serialNumber: z.string().meta({ description: 'Serial number' }).exactOptional(),
    hologramActivationDate: z
      .string()
      .meta({ description: 'Hologram activation date' })
      .exactOptional(),
    hologramStatus: z.string().meta({ description: 'Hologram status' }).exactOptional(),
    hologramDateStatus: z.string().meta({ description: 'Hologram date status' }).exactOptional(),
    hologram: z
      .boolean()
      .meta({ description: 'Whether this character is a hologram' })
      .exactOptional(),
    fictionalCharacter: z
      .boolean()
      .meta({
        description:
          'Whether this character is a fictional character (from universe point of view)',
      })
      .exactOptional(),
    mirror: z
      .boolean()
      .meta({ description: 'Whether this character is from mirror universe' })
      .exactOptional(),
    alternateReality: z
      .boolean()
      .meta({ description: 'Whether this character is from alternate reality' })
      .exactOptional(),
  })
  .meta({ description: 'Base character, returned in search results' })

export type CharacterBase = z.infer<typeof CharacterBaseSchema>

export const ReferenceTypeSchema = z.enum(['ASIN', 'ISBN']).meta({ description: 'Reference type' })

export type ReferenceType = z.infer<typeof ReferenceTypeSchema>

export const ReferenceSchema = z
  .object({
    uid: z.string().meta({ description: 'Reference unique ID' }).exactOptional(),
    referenceType: ReferenceTypeSchema.exactOptional(),
    referenceNumber: z.string().meta({ description: 'Reference number' }).exactOptional(),
  })
  .meta({ description: 'Reference of book, comics, video release, etc.' })

export type Reference = z.infer<typeof ReferenceSchema>

export const BookCollectionBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Book collection unique ID' }).exactOptional(),
    title: z.string().meta({ description: 'Book collection title' }).exactOptional(),
    publishedYear: z
      .int()
      .meta({ description: 'Year the book collection was published' })
      .exactOptional(),
    publishedMonth: z
      .int()
      .meta({ description: 'Month the book collection was published' })
      .exactOptional(),
    publishedDay: z
      .int()
      .meta({ description: 'Day the book collection was published' })
      .exactOptional(),
    numberOfPages: z.int().meta({ description: 'Number of pages' }).exactOptional(),
    stardateFrom: z
      .float32()
      .meta({ description: 'Starting stardate of book collection stories' })
      .exactOptional(),
    stardateTo: z
      .float32()
      .meta({ description: 'Ending stardate of book collection stories' })
      .exactOptional(),
    yearFrom: z
      .int()
      .meta({ description: 'Starting year of book collection stories' })
      .exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of book collection stories' }).exactOptional(),
  })
  .meta({ description: 'Base book collection, returned in search results' })

export type BookCollectionBase = z.infer<typeof BookCollectionBaseSchema>

export const BookFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Book unique ID' }),
    title: z.string().meta({ description: 'Book title' }),
    publishedYear: z.int().meta({ description: 'Year the book was published' }).exactOptional(),
    publishedMonth: z.int().meta({ description: 'Month the book was published' }).exactOptional(),
    publishedDay: z.int().meta({ description: 'Day the book was published' }).exactOptional(),
    numberOfPages: z.int().meta({ description: 'Number of pages' }).exactOptional(),
    stardateFrom: z
      .float32()
      .meta({ description: 'Starting stardate of book story' })
      .exactOptional(),
    stardateTo: z.float32().meta({ description: 'Ending stardate of book story' }).exactOptional(),
    yearFrom: z.int().meta({ description: 'Starting year of book story' }).exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of book story' }).exactOptional(),
    novel: z.boolean().meta({ description: "Whether it's a novel" }),
    referenceBook: z.boolean().meta({ description: "Whether it's a reference book" }),
    biographyBook: z.boolean().meta({ description: "Whether it's a biography book" }),
    rolePlayingBook: z.boolean().meta({ description: "Whether it's a role playing book" }),
    eBook: z.boolean().meta({ description: "Whether it's an e-book" }),
    anthology: z.boolean().meta({ description: "Whether it's an anthology" }),
    novelization: z.boolean().meta({ description: "Whether it's a novelization" }),
    audiobook: z
      .boolean()
      .meta({
        description:
          "Whether it's an audiobook, or has been release as an audiobook in addition to other form",
      }),
    audiobookAbridged: z
      .boolean()
      .meta({ description: "If it's an audiobook, whether it's been abridged" }),
    audiobookPublishedYear: z
      .int()
      .meta({ description: 'Year the audiobook was published' })
      .exactOptional(),
    audiobookPublishedMonth: z
      .int()
      .meta({ description: 'Month the audiobook was published' })
      .exactOptional(),
    audiobookPublishedDay: z
      .int()
      .meta({ description: 'Day the audiobook was published' })
      .exactOptional(),
    audiobookRunTime: z
      .int()
      .meta({ description: 'Audiobook run time, in minutes' })
      .exactOptional(),
    productionNumber: z.string().meta({ description: 'Book production number' }).exactOptional(),
    bookSeries: z
      .array(BookSeriesBaseSchema)
      .meta({ description: 'Book series this book is included in' })
      .exactOptional(),
    authors: z.array(StaffBaseSchema).meta({ description: 'Authors of the book' }).exactOptional(),
    artists: z
      .array(StaffBaseSchema)
      .meta({ description: 'Artists involved in the book' })
      .exactOptional(),
    editors: z
      .array(StaffBaseSchema)
      .meta({ description: 'Editors involved in the book' })
      .exactOptional(),
    audiobookNarrators: z
      .array(StaffBaseSchema)
      .meta({ description: 'Audiobook narrators' })
      .exactOptional(),
    publishers: z.array(CompanyBaseSchema).meta({ description: 'Book publishers' }).exactOptional(),
    audiobookPublishers: z
      .array(CompanyBaseSchema)
      .meta({ description: 'Audiobook publishers' })
      .exactOptional(),
    characters: z
      .array(CharacterBaseSchema)
      .meta({ description: 'Characters appearing the book' })
      .exactOptional(),
    references: z.array(ReferenceSchema).meta({ description: 'References' }).exactOptional(),
    audiobookReferences: z
      .array(ReferenceSchema)
      .meta({ description: 'Audiobook references' })
      .exactOptional(),
    bookCollections: z
      .array(BookCollectionBaseSchema)
      .meta({ description: 'Book collections this book is included in' })
      .exactOptional(),
  })
  .meta({ description: 'Full book, returned when queried using UID' })

export type BookFull = z.infer<typeof BookFullSchema>

export const BookBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    books: z
      .array(BookBaseSchema)
      .meta({ description: 'List of books matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for books search' })

export type BookBaseResponse = z.infer<typeof BookBaseResponseSchema>

export const BookFullResponseSchema = z
  .object({ book: BookFullSchema.exactOptional() })
  .meta({ description: 'Response object for single book query' })

export type BookFullResponse = z.infer<typeof BookFullResponseSchema>

export const BookCollectionHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Book collection unique ID' }).exactOptional(),
    title: z.string().meta({ description: 'Book collection title' }).exactOptional(),
  })
  .meta({ description: 'Header book collection, embedded in other objects' })

export type BookCollectionHeader = z.infer<typeof BookCollectionHeaderSchema>

export const BookCollectionFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Book collection unique ID' }).exactOptional(),
    title: z.string().meta({ description: 'Book collection title' }).exactOptional(),
    publishedYear: z
      .int()
      .meta({ description: 'Year the book collection was published' })
      .exactOptional(),
    publishedMonth: z
      .int()
      .meta({ description: 'Month the book collection was published' })
      .exactOptional(),
    publishedDay: z
      .int()
      .meta({ description: 'Day the book collection was published' })
      .exactOptional(),
    numberOfPages: z.int().meta({ description: 'Number of pages' }).exactOptional(),
    stardateFrom: z
      .float32()
      .meta({ description: 'Starting stardate of book collection stories' })
      .exactOptional(),
    stardateTo: z
      .float32()
      .meta({ description: 'Ending stardate of book collection stories' })
      .exactOptional(),
    yearFrom: z
      .int()
      .meta({ description: 'Starting year of book collection stories' })
      .exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of book collection stories' }).exactOptional(),
    bookSeries: z
      .array(BookSeriesBaseSchema)
      .meta({ description: 'Book series this book collection is included in' })
      .exactOptional(),
    authors: z
      .array(StaffBaseSchema)
      .meta({ description: 'Authors of the book collection' })
      .exactOptional(),
    artists: z
      .array(StaffBaseSchema)
      .meta({ description: 'Artists involved in the book collection' })
      .exactOptional(),
    editors: z
      .array(StaffBaseSchema)
      .meta({ description: 'Editors involved in the book collection' })
      .exactOptional(),
    publishers: z
      .array(CompanyBaseSchema)
      .meta({ description: 'Book collection publishers' })
      .exactOptional(),
    characters: z
      .array(CharacterBaseSchema)
      .meta({ description: 'Characters appearing in the book collection' })
      .exactOptional(),
    references: z.array(ReferenceSchema).meta({ description: 'References' }).exactOptional(),
    books: z
      .array(BookBaseSchema)
      .meta({ description: 'Books included in this book collection' })
      .exactOptional(),
  })
  .meta({ description: 'Full book collection, returned when queried using UID' })

export type BookCollectionFull = z.infer<typeof BookCollectionFullSchema>

export const BookCollectionBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    bookCollections: z
      .array(BookCollectionBaseSchema)
      .meta({ description: 'List of book collections matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for book collections search' })

export type BookCollectionBaseResponse = z.infer<typeof BookCollectionBaseResponseSchema>

export const BookCollectionFullResponseSchema = z
  .object({ bookCollection: BookCollectionFullSchema.exactOptional() })
  .meta({ description: 'Response object for single book collection query' })

export type BookCollectionFullResponse = z.infer<typeof BookCollectionFullResponseSchema>

export const BookSeriesHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Book series unique ID' }).exactOptional(),
    title: z.string().meta({ description: 'Book series title' }).exactOptional(),
  })
  .meta({ description: 'Header book series, embedded in other objects' })

export type BookSeriesHeader = z.infer<typeof BookSeriesHeaderSchema>

export const BookSeriesFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Book series unique ID' }),
    title: z.string().meta({ description: 'Book series title' }),
    publishedYearFrom: z
      .int()
      .meta({ description: 'Year from which the book series was published' })
      .exactOptional(),
    publishedMonthFrom: z
      .int()
      .meta({ description: 'Month from which the book series was published' })
      .exactOptional(),
    publishedYearTo: z
      .int()
      .meta({ description: 'Year to which the book series was published' })
      .exactOptional(),
    publishedMonthTo: z
      .int()
      .meta({ description: 'Month to which the book series was published' })
      .exactOptional(),
    numberOfBooks: z.int().meta({ description: 'Number of books in book series' }).exactOptional(),
    yearFrom: z.int().meta({ description: 'Starting year of book series stories' }).exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of book series stories' }).exactOptional(),
    miniseries: z.boolean().meta({ description: "Whether it's a miniseries" }).exactOptional(),
    eBookSeries: z.boolean().meta({ description: "Whether it's a e-book series" }).exactOptional(),
    parentSeries: z
      .array(BookSeriesBaseSchema)
      .meta({ description: 'Book series this book series is included in' })
      .exactOptional(),
    childSeries: z
      .array(BookSeriesBaseSchema)
      .meta({ description: 'Child book series included in this book series' })
      .exactOptional(),
    publishers: z
      .array(CompanyBaseSchema)
      .meta({ description: 'Companies that published this book series' })
      .exactOptional(),
    books: z
      .array(BookBaseSchema)
      .meta({ description: 'Books included in this book series' })
      .exactOptional(),
  })
  .meta({ description: 'Full book series, returned when queried using UID' })

export type BookSeriesFull = z.infer<typeof BookSeriesFullSchema>

export const BookSeriesBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    bookSeries: z
      .array(BookSeriesBaseSchema)
      .meta({ description: 'List of book series matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for book series search' })

export type BookSeriesBaseResponse = z.infer<typeof BookSeriesBaseResponseSchema>

export const BookSeriesFullResponseSchema = z
  .object({ bookSeries: BookSeriesFullSchema.exactOptional() })
  .meta({ description: 'Response object for single book series query' })

export type BookSeriesFullResponse = z.infer<typeof BookSeriesFullResponseSchema>

export const CharacterHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Character unique ID' }),
    name: z.string().meta({ description: 'Character name' }),
  })
  .meta({ description: 'Header character, embedded in other objects' })

export type CharacterHeader = z.infer<typeof CharacterHeaderSchema>

export const PerformerBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Performer unique ID' }),
    name: z.string().meta({ description: 'Performer name' }),
    birthName: z.string().meta({ description: 'Performer birth name' }).exactOptional(),
    gender: GenderSchema.exactOptional(),
    dateOfBirth: z.iso.date().meta({ description: 'Date the performer was born' }).exactOptional(),
    placeOfBirth: z.string().meta({ description: 'Place the performer was born' }).exactOptional(),
    dateOfDeath: z.iso.date().meta({ description: 'Date the performer died' }).exactOptional(),
    placeOfDeath: z.string().meta({ description: 'Place the performer died' }).exactOptional(),
    animalPerformer: z
      .boolean()
      .meta({ description: "Whether it's an animal performer" })
      .exactOptional(),
    disPerformer: z
      .boolean()
      .meta({ description: "Whether it's a performer that appeared in Star Trek: Discovery" })
      .exactOptional(),
    ds9Performer: z
      .boolean()
      .meta({ description: "Whether it's a performer that appeared in Star Trek: Deep Space Nine" })
      .exactOptional(),
    entPerformer: z
      .boolean()
      .meta({ description: "Whether it's a performer that appeared in Star Trek: Enterprise" })
      .exactOptional(),
    filmPerformer: z
      .boolean()
      .meta({ description: "Whether it's a performer that appeared in a Star Trek movie" })
      .exactOptional(),
    standInPerformer: z
      .boolean()
      .meta({ description: "Whether it's a stand-in performer" })
      .exactOptional(),
    stuntPerformer: z
      .boolean()
      .meta({ description: "Whether it's a stunt performer" })
      .exactOptional(),
    tasPerformer: z
      .boolean()
      .meta({
        description: "Whether it's a performer that appeared in Star Trek: The Animated Series",
      })
      .exactOptional(),
    tngPerformer: z
      .boolean()
      .meta({
        description: "Whether it's a performer that appeared in Star Trek: The Next Generation",
      })
      .exactOptional(),
    tosPerformer: z
      .boolean()
      .meta({
        description: "Whether it's a performer that appeared in Star Trek: The Original Series",
      })
      .exactOptional(),
    videoGamePerformer: z
      .boolean()
      .meta({ description: "Whether it's a video game performer" })
      .exactOptional(),
    voicePerformer: z
      .boolean()
      .meta({ description: "Whether it's a voice performer" })
      .exactOptional(),
    voyPerformer: z
      .boolean()
      .meta({ description: "Whether it's a performer that appeared in Star Trek: Voyager" })
      .exactOptional(),
  })
  .meta({ description: 'Base performer, returned in search results' })

export type PerformerBase = z.infer<typeof PerformerBaseSchema>

export const SeriesHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Series unique ID' }),
    title: z.string().meta({ description: 'Series title' }),
  })
  .meta({ description: 'Header series, embedded in other objects' })

export type SeriesHeader = z.infer<typeof SeriesHeaderSchema>

export const SeasonHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Season unique ID' }),
    title: z.string().meta({ description: 'Season title' }),
  })
  .meta({ description: 'Header season, embedded in other objects' })

export type SeasonHeader = z.infer<typeof SeasonHeaderSchema>

export const EpisodeBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Episode unique ID' }),
    title: z.string().meta({ description: 'Episode title' }),
    titleGerman: z.string().meta({ description: 'Episode title in German' }).exactOptional(),
    titleItalian: z.string().meta({ description: 'Episode title in Italian' }).exactOptional(),
    titleJapanese: z.string().meta({ description: 'Episode title in Japanese' }).exactOptional(),
    series: SeriesHeaderSchema.exactOptional(),
    season: SeasonHeaderSchema.exactOptional(),
    seasonNumber: z.int().meta({ description: 'Season number' }).exactOptional(),
    episodeNumber: z.int().meta({ description: 'Episode number in season' }).exactOptional(),
    productionSerialNumber: z
      .string()
      .meta({ description: 'Production serial number' })
      .exactOptional(),
    featureLength: z
      .boolean()
      .meta({ description: "Whether it's a feature length episode" })
      .exactOptional(),
    stardateFrom: z
      .float32()
      .meta({ description: 'Starting stardate of episode story' })
      .exactOptional(),
    stardateTo: z
      .float32()
      .meta({ description: 'Ending stardate of episode story' })
      .exactOptional(),
    yearFrom: z.int().meta({ description: 'Starting year of episode story' }).exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of episode story' }).exactOptional(),
    usAirDate: z.iso
      .date()
      .meta({ description: 'Date the episode was first aired in the United States' })
      .exactOptional(),
    finalScriptDate: z.iso
      .date()
      .meta({ description: 'Date the episode script was completed' })
      .exactOptional(),
  })
  .meta({ description: 'Base episode, returned in search results' })

export type EpisodeBase = z.infer<typeof EpisodeBaseSchema>

export const StaffHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Staff unique ID' }),
    name: z.string().meta({ description: 'Staff name' }),
  })
  .meta({ description: 'Header staff, embedded in other objects' })

export type StaffHeader = z.infer<typeof StaffHeaderSchema>

export const MovieBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Movie unique ID' }),
    title: z.string().meta({ description: 'Movie title' }),
    mainDirector: StaffHeaderSchema.exactOptional(),
    titleBulgarian: z.string().meta({ description: 'Movie title in Bulgarian' }).exactOptional(),
    titleCatalan: z.string().meta({ description: 'Movie title in Catalan' }).exactOptional(),
    titleChineseTraditional: z
      .string()
      .meta({ description: 'Movie title in Chinese traditional' })
      .exactOptional(),
    titleGerman: z.string().meta({ description: 'Movie title in German' }).exactOptional(),
    titleItalian: z.string().meta({ description: 'Movie title in Italian' }).exactOptional(),
    titleJapanese: z.string().meta({ description: 'Movie title in Japanese' }).exactOptional(),
    titlePolish: z.string().meta({ description: 'Movie title in Polish' }).exactOptional(),
    titleRussian: z.string().meta({ description: 'Movie title in Russian' }).exactOptional(),
    titleSerbian: z.string().meta({ description: 'Movie title in Serbian' }).exactOptional(),
    titleSpanish: z.string().meta({ description: 'Movie title in Spanish' }).exactOptional(),
    stardateFrom: z
      .float32()
      .meta({ description: 'Starting stardate of movie story' })
      .exactOptional(),
    stardateTo: z.float32().meta({ description: 'Ending stardate of movie story' }).exactOptional(),
    yearFrom: z.int().meta({ description: 'Starting year of movie story' }).exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of movie story' }).exactOptional(),
    usReleaseDate: z.iso
      .date()
      .meta({ description: 'Date the movie was first released in the United States' })
      .exactOptional(),
  })
  .meta({ description: 'Base movie, returned in search results' })

export type MovieBase = z.infer<typeof MovieBaseSchema>

export const CharacterSpeciesSchema = z
  .object({
    uid: z.string().meta({ description: 'Entity unique ID' }).exactOptional(),
    name: z.string().meta({ description: 'Species name' }).exactOptional(),
    numerator: z.int().meta({ description: 'Numerator' }).exactOptional(),
    denominator: z.int().meta({ description: 'Denominator' }).exactOptional(),
  })
  .meta({ description: 'Species a character belongs to' })

export type CharacterSpecies = z.infer<typeof CharacterSpeciesSchema>

export const CharacterRelationSchema = z
  .object({
    type: z.string().meta({ description: 'Relation type' }).exactOptional(),
    source: CharacterHeaderSchema.exactOptional(),
    target: CharacterHeaderSchema.exactOptional(),
  })
  .meta({ description: 'Relation between characters' })

export type CharacterRelation = z.infer<typeof CharacterRelationSchema>

export const TitleBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Title unique ID' }),
    name: z.string().meta({ description: 'Title name' }),
    militaryRank: z.boolean().meta({ description: "Whether it's a military rank" }).exactOptional(),
    fleetRank: z.boolean().meta({ description: "Whether it's a fleet rank" }).exactOptional(),
    religiousTitle: z
      .boolean()
      .meta({ description: "Whether it's a religious title" })
      .exactOptional(),
    position: z.boolean().meta({ description: "Whether it's a position" }).exactOptional(),
    mirror: z
      .boolean()
      .meta({ description: 'Whether this title is from mirror universe' })
      .exactOptional(),
  })
  .meta({ description: 'Base title, returned in search results' })

export type TitleBase = z.infer<typeof TitleBaseSchema>

export const OccupationBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Occupation unique ID' }),
    name: z.string().meta({ description: 'Occupation name' }),
    legalOccupation: z
      .boolean()
      .meta({ description: "Whether it's a legal occupation" })
      .exactOptional(),
    medicalOccupation: z
      .boolean()
      .meta({ description: "Whether it's a medical occupation" })
      .exactOptional(),
    scientificOccupation: z
      .boolean()
      .meta({ description: "Whether it's a scientific occupation" })
      .exactOptional(),
  })
  .meta({ description: 'Base occupations, returned in search results' })

export type OccupationBase = z.infer<typeof OccupationBaseSchema>

export const OrganizationBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Organization unique ID' }),
    name: z.string().meta({ description: 'Organization name' }),
    government: z.boolean().meta({ description: "Whether it's a government" }).exactOptional(),
    intergovernmentalOrganization: z
      .boolean()
      .meta({ description: "Whether it's an intergovernmental organization" })
      .exactOptional(),
    researchOrganization: z
      .boolean()
      .meta({ description: "Whether it's a research organization" })
      .exactOptional(),
    sportOrganization: z
      .boolean()
      .meta({ description: "Whether it's a sport organization" })
      .exactOptional(),
    medicalOrganization: z
      .boolean()
      .meta({ description: "Whether it's a medical organization" })
      .exactOptional(),
    militaryOrganization: z
      .boolean()
      .meta({ description: "Whether it's a military organization" })
      .exactOptional(),
    militaryUnit: z.boolean().meta({ description: "Whether it's a military unit" }).exactOptional(),
    governmentAgency: z
      .boolean()
      .meta({ description: "Whether it's a government agency" })
      .exactOptional(),
    lawEnforcementAgency: z
      .boolean()
      .meta({ description: "Whether it's a law enforcement agency" })
      .exactOptional(),
    prisonOrPenalColony: z
      .boolean()
      .meta({ description: "Whether it's a prison or penal colony" })
      .exactOptional(),
    mirror: z
      .boolean()
      .meta({ description: 'Whether this organization is from mirror universe' })
      .exactOptional(),
    alternateReality: z
      .boolean()
      .meta({ description: 'Whether this location is from alternate reality' })
      .exactOptional(),
  })
  .meta({ description: 'Base organization, returned in search results' })

export type OrganizationBase = z.infer<typeof OrganizationBaseSchema>

export const CharacterFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Character unique ID' }),
    name: z.string().meta({ description: 'Character name' }),
    gender: GenderSchema.exactOptional(),
    yearOfBirth: z.int().meta({ description: 'Year the character was born' }).exactOptional(),
    monthOfBirth: z.int().meta({ description: 'Month the character was born' }).exactOptional(),
    dayOfBirth: z.int().meta({ description: 'Day the character was born' }).exactOptional(),
    placeOfBirth: z.string().meta({ description: 'Place of birth' }).exactOptional(),
    yearOfDeath: z.int().meta({ description: 'Year the character died' }).exactOptional(),
    monthOfDeath: z.int().meta({ description: 'Month the character died' }).exactOptional(),
    dayOfDeath: z.int().meta({ description: 'Day the character died' }).exactOptional(),
    placeOfDeath: z.string().meta({ description: 'Place of death' }).exactOptional(),
    height: z.int().meta({ description: 'Height in centimeters' }).exactOptional(),
    weight: z.int().meta({ description: 'Weight in kilograms' }).exactOptional(),
    deceased: z
      .boolean()
      .meta({ description: 'Whether this character is deceased' })
      .exactOptional(),
    bloodType: BloodTypeSchema.exactOptional(),
    maritalStatus: MaritalStatusSchema.exactOptional(),
    serialNumber: z.string().meta({ description: 'Serial number' }).exactOptional(),
    hologramActivationDate: z
      .string()
      .meta({ description: 'Hologram activation date' })
      .exactOptional(),
    hologramStatus: z.string().meta({ description: 'Hologram status' }).exactOptional(),
    hologramDateStatus: z.string().meta({ description: 'Hologram date status' }).exactOptional(),
    hologram: z
      .boolean()
      .meta({ description: 'Whether this character is a hologram' })
      .exactOptional(),
    fictionalCharacter: z
      .boolean()
      .meta({
        description:
          'Whether this character is a fictional character (from universe point of view)',
      })
      .exactOptional(),
    mirror: z
      .boolean()
      .meta({ description: 'Whether this character is from mirror universe' })
      .exactOptional(),
    alternateReality: z
      .boolean()
      .meta({ description: 'Whether this character is from alternate reality' })
      .exactOptional(),
    performers: z
      .array(PerformerBaseSchema)
      .meta({ description: 'Performers who played this character' })
      .exactOptional(),
    episodes: z
      .array(EpisodeBaseSchema)
      .meta({ description: 'Episodes in which this character appeared' })
      .exactOptional(),
    movies: z
      .array(MovieBaseSchema)
      .meta({ description: 'Movies in which this character appeared' })
      .exactOptional(),
    characterSpecies: z
      .array(CharacterSpeciesSchema)
      .meta({ description: 'Species this character belongs to' })
      .exactOptional(),
    characterRelations: z
      .array(CharacterRelationSchema)
      .meta({ description: 'Relations with other characters' })
      .exactOptional(),
    titles: z
      .array(TitleBaseSchema)
      .meta({ description: 'Titles this character holds' })
      .exactOptional(),
    occupations: z
      .array(OccupationBaseSchema)
      .meta({ description: 'Occupations of this character' })
      .exactOptional(),
    organizations: z
      .array(OrganizationBaseSchema)
      .meta({ description: 'Organizations this character has affiliation with' })
      .exactOptional(),
  })
  .meta({ description: 'Full character, returned when queried using UID' })

export type CharacterFull = z.infer<typeof CharacterFullSchema>

export const CharacterBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    characters: z
      .array(CharacterBaseSchema)
      .meta({ description: 'List of characters matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for characters search' })

export type CharacterBaseResponse = z.infer<typeof CharacterBaseResponseSchema>

export const CharacterFullResponseSchema = z
  .object({ character: CharacterFullSchema.exactOptional() })
  .meta({ description: 'Response object for single character query' })

export type CharacterFullResponse = z.infer<typeof CharacterFullResponseSchema>

export const ComicsHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Comics unique ID' }),
    title: z.string().meta({ description: 'Comics title' }),
  })
  .meta({ description: 'Header comics, embedded in other objects' })

export type ComicsHeader = z.infer<typeof ComicsHeaderSchema>

export const ComicsBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Comics unique ID' }),
    title: z.string().meta({ description: 'Comics title' }),
    publishedYear: z.int().meta({ description: 'Year the comics was published' }).exactOptional(),
    publishedMonth: z.int().meta({ description: 'Month the comics was published' }).exactOptional(),
    publishedDay: z.int().meta({ description: 'Day the comics was published' }).exactOptional(),
    coverYear: z.int().meta({ description: 'Cover publication year' }).exactOptional(),
    coverMonth: z.int().meta({ description: 'Cover publication month' }).exactOptional(),
    coverDay: z.int().meta({ description: 'Cover publication day' }).exactOptional(),
    numberOfPages: z.int().meta({ description: 'Number of pages' }).exactOptional(),
    stardateFrom: z
      .float32()
      .meta({ description: 'Starting stardate of comic story' })
      .exactOptional(),
    stardateTo: z.float32().meta({ description: 'Ending stardate of comic story' }).exactOptional(),
    yearFrom: z.int().meta({ description: 'Starting year of comic story' }).exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of comic story' }).exactOptional(),
    photonovel: z.boolean().meta({ description: "Whether it's a photonovel" }).exactOptional(),
    adaptation: z
      .boolean()
      .meta({ description: "Whether it's an adaptation of an episode or a movie" })
      .exactOptional(),
  })
  .meta({ description: 'Base comics, returned in search results' })

export type ComicsBase = z.infer<typeof ComicsBaseSchema>

export const ComicSeriesBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Comic series unique ID' }),
    title: z.string().meta({ description: 'Comic series title' }),
    publishedYearFrom: z
      .int()
      .meta({ description: 'Year from which the comic series was published' })
      .exactOptional(),
    publishedMonthFrom: z
      .int()
      .meta({ description: 'Month from which the comic series was published' })
      .exactOptional(),
    publishedDayFrom: z
      .int()
      .meta({ description: 'Day from which the comic series was published' })
      .exactOptional(),
    publishedYearTo: z
      .int()
      .meta({ description: 'Year to which the comic series was published' })
      .exactOptional(),
    publishedMonthTo: z
      .int()
      .meta({ description: 'Month to which the comic series was published' })
      .exactOptional(),
    publishedDayTo: z
      .int()
      .meta({ description: 'Day to which the comic series was published' })
      .exactOptional(),
    numberOfIssues: z.int().meta({ description: 'Number of issues' }).exactOptional(),
    stardateFrom: z
      .float32()
      .meta({ description: 'Starting stardate of comic series stories' })
      .exactOptional(),
    stardateTo: z
      .float32()
      .meta({ description: 'Ending stardate of comic series stories' })
      .exactOptional(),
    yearFrom: z
      .int()
      .meta({ description: 'Starting year of comic series stories' })
      .exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of comic series stories' }).exactOptional(),
    miniseries: z.boolean().meta({ description: "Whether it's a miniseries" }).exactOptional(),
    photonovelSeries: z
      .boolean()
      .meta({ description: "Whether it's a photonovel series" })
      .exactOptional(),
  })
  .meta({ description: 'Base comic series, returned in search results' })

export type ComicSeriesBase = z.infer<typeof ComicSeriesBaseSchema>

export const ComicCollectionBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Comic collection unique ID' }),
    title: z.string().meta({ description: 'Comic collection title' }),
    publishedYear: z
      .int()
      .meta({ description: 'Year the comic collection was published' })
      .exactOptional(),
    publishedMonth: z
      .int()
      .meta({ description: 'Month the comic collection was published' })
      .exactOptional(),
    publishedDay: z
      .int()
      .meta({ description: 'Day the comic collection was published' })
      .exactOptional(),
    coverYear: z.int().meta({ description: 'Cover publication year' }).exactOptional(),
    coverMonth: z.int().meta({ description: 'Cover publication month' }).exactOptional(),
    coverDay: z.int().meta({ description: 'Cover publication day' }).exactOptional(),
    numberOfPages: z.int().meta({ description: 'Number of pages' }).exactOptional(),
    stardateFrom: z
      .float32()
      .meta({ description: 'Starting stardate of comic collection stories' })
      .exactOptional(),
    stardateTo: z
      .float32()
      .meta({ description: 'Ending stardate of comic collection stories' })
      .exactOptional(),
    yearFrom: z
      .int()
      .meta({ description: 'Starting year of comic collection stories' })
      .exactOptional(),
    yearTo: z
      .int()
      .meta({ description: 'Ending year of comic collection stories' })
      .exactOptional(),
    photonovel: z
      .boolean()
      .meta({ description: "Whether it's a photonovel collection" })
      .exactOptional(),
  })
  .meta({ description: 'Base comic collection, returned in search results' })

export type ComicCollectionBase = z.infer<typeof ComicCollectionBaseSchema>

export const ComicsFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Comics unique ID' }),
    title: z.string().meta({ description: 'Comics title' }),
    publishedYear: z.int().meta({ description: 'Year the comics was published' }).exactOptional(),
    publishedMonth: z.int().meta({ description: 'Month the comics was published' }).exactOptional(),
    publishedDay: z.int().meta({ description: 'Day the comics was published' }).exactOptional(),
    coverYear: z.int().meta({ description: 'Cover publication year' }).exactOptional(),
    coverMonth: z.int().meta({ description: 'Cover publication month' }).exactOptional(),
    coverDay: z.int().meta({ description: 'Cover publication day' }).exactOptional(),
    numberOfPages: z.int().meta({ description: 'Number of pages' }).exactOptional(),
    stardateFrom: z
      .float32()
      .meta({ description: 'Starting stardate of comic story' })
      .exactOptional(),
    stardateTo: z.float32().meta({ description: 'Ending stardate of comic story' }).exactOptional(),
    yearFrom: z.int().meta({ description: 'Starting year of comic  story' }).exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of comic story' }).exactOptional(),
    photonovel: z.boolean().meta({ description: "Whether it's a photonovel" }).exactOptional(),
    adaptation: z
      .boolean()
      .meta({ description: "Whether it's an adaptation of an episode or a movie" })
      .exactOptional(),
    comicSeries: z
      .array(ComicSeriesBaseSchema)
      .meta({ description: 'Comic series this comics is included in' })
      .exactOptional(),
    writers: z
      .array(StaffBaseSchema)
      .meta({ description: 'Writers involved in the comics' })
      .exactOptional(),
    artists: z
      .array(StaffBaseSchema)
      .meta({ description: 'Artists involved in the comics' })
      .exactOptional(),
    editors: z
      .array(StaffBaseSchema)
      .meta({ description: 'Editors involved in the comics' })
      .exactOptional(),
    staff: z
      .array(StaffBaseSchema)
      .meta({ description: 'Other staff involved in the comics' })
      .exactOptional(),
    publishers: z
      .array(CompanyBaseSchema)
      .meta({ description: 'Comics publishers' })
      .exactOptional(),
    characters: z
      .array(CharacterBaseSchema)
      .meta({ description: 'Characters appearing in the comics' })
      .exactOptional(),
    references: z.array(ReferenceSchema).meta({ description: 'References' }).exactOptional(),
    comicCollections: z
      .array(ComicCollectionBaseSchema)
      .meta({ description: 'Comic collections this comics is included in' })
      .exactOptional(),
  })
  .meta({ description: 'Full comics, returned when queried using UID' })

export type ComicsFull = z.infer<typeof ComicsFullSchema>

export const ComicsBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    comics: z
      .array(ComicsBaseSchema)
      .meta({ description: 'List of comics matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for comics search' })

export type ComicsBaseResponse = z.infer<typeof ComicsBaseResponseSchema>

export const ComicsFullResponseSchema = z
  .object({ comics: ComicsFullSchema.exactOptional() })
  .meta({ description: 'Response object for single comics query' })

export type ComicsFullResponse = z.infer<typeof ComicsFullResponseSchema>

export const ComicCollectionHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Comic collection unique ID' }),
    title: z.string().meta({ description: 'Comic collection title' }),
  })
  .meta({ description: 'Header comic collection, embedded in other objects' })

export type ComicCollectionHeader = z.infer<typeof ComicCollectionHeaderSchema>

export const ComicCollectionFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Comic collection unique ID' }),
    title: z.string().meta({ description: 'Comic collection title' }),
    publishedYear: z
      .int()
      .meta({ description: 'Year the comic collection was published' })
      .exactOptional(),
    publishedMonth: z
      .int()
      .meta({ description: 'Month the comic collection was published' })
      .exactOptional(),
    publishedDay: z
      .int()
      .meta({ description: 'Day the comic collection was published' })
      .exactOptional(),
    coverYear: z.int().meta({ description: 'Cover publication year' }).exactOptional(),
    coverMonth: z.int().meta({ description: 'Cover publication month' }).exactOptional(),
    coverDay: z.int().meta({ description: 'Cover publication day' }).exactOptional(),
    numberOfPages: z.int().meta({ description: 'Number of pages' }).exactOptional(),
    stardateFrom: z
      .float32()
      .meta({ description: 'Starting stardate of comic collection stories' })
      .exactOptional(),
    stardateTo: z
      .float32()
      .meta({ description: 'Ending stardate of comic collection stories' })
      .exactOptional(),
    yearFrom: z
      .int()
      .meta({ description: 'Starting year of comic collection stories' })
      .exactOptional(),
    yearTo: z
      .int()
      .meta({ description: 'Ending year of comic collection stories' })
      .exactOptional(),
    photonovel: z
      .boolean()
      .meta({ description: "Whether it's a photonovel collection" })
      .exactOptional(),
    comicSeries: z
      .array(ComicSeriesBaseSchema)
      .meta({ description: 'Comic series this comic collection is included in' })
      .exactOptional(),
    writers: z
      .array(StaffBaseSchema)
      .meta({ description: 'Writers involved in the comic collection' })
      .exactOptional(),
    artists: z
      .array(StaffBaseSchema)
      .meta({ description: 'Artists involved in the comic collection' })
      .exactOptional(),
    editors: z
      .array(StaffBaseSchema)
      .meta({ description: 'Editors involved in the comic collection' })
      .exactOptional(),
    staff: z
      .array(StaffBaseSchema)
      .meta({ description: 'Other staff involved in the comic collection' })
      .exactOptional(),
    publishers: z
      .array(CompanyBaseSchema)
      .meta({ description: 'Comic collection publishers' })
      .exactOptional(),
    characters: z
      .array(CharacterBaseSchema)
      .meta({ description: 'Characters appearing in the comic collection' })
      .exactOptional(),
    references: z.array(ReferenceSchema).meta({ description: 'References' }).exactOptional(),
    comics: z
      .array(ComicsBaseSchema)
      .meta({ description: 'Comics included in this comic collection' })
      .exactOptional(),
  })
  .meta({ description: 'Full comic collection, returned when queried using UID' })

export type ComicCollectionFull = z.infer<typeof ComicCollectionFullSchema>

export const ComicCollectionBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    comicCollections: z
      .array(ComicCollectionBaseSchema)
      .meta({ description: 'List of comic collections matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for comic collections search' })

export type ComicCollectionBaseResponse = z.infer<typeof ComicCollectionBaseResponseSchema>

export const ComicCollectionFullResponseSchema = z
  .object({ comicCollection: ComicCollectionFullSchema.exactOptional() })
  .meta({ description: 'Response object for single comic collection query' })

export type ComicCollectionFullResponse = z.infer<typeof ComicCollectionFullResponseSchema>

export const ComicSeriesHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Comic series unique ID' }),
    title: z.string().meta({ description: 'Comic series title' }),
  })
  .meta({ description: 'Header book series, embedded in other objects' })

export type ComicSeriesHeader = z.infer<typeof ComicSeriesHeaderSchema>

export const ComicSeriesFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Comic series unique ID' }),
    title: z.string().meta({ description: 'Comic series title' }),
    publishedYearFrom: z
      .int()
      .meta({ description: 'Year from which the comic series was published' })
      .exactOptional(),
    publishedMonthFrom: z
      .int()
      .meta({ description: 'Month from which the comic series was published' })
      .exactOptional(),
    publishedDayFrom: z
      .int()
      .meta({ description: 'Day from which the comic series was published' })
      .exactOptional(),
    publishedYearTo: z
      .int()
      .meta({ description: 'Year to which the comic series was published' })
      .exactOptional(),
    publishedMonthTo: z
      .int()
      .meta({ description: 'Month to which the comic series was published' })
      .exactOptional(),
    publishedDayTo: z
      .int()
      .meta({ description: 'Day to which the comic series was published' })
      .exactOptional(),
    numberOfIssues: z.int().meta({ description: 'Number of issues' }).exactOptional(),
    stardateFrom: z
      .float32()
      .meta({ description: 'Starting stardate of comic series stories' })
      .exactOptional(),
    stardateTo: z
      .float32()
      .meta({ description: 'Ending stardate of comic series stories' })
      .exactOptional(),
    yearFrom: z
      .int()
      .meta({ description: 'Starting year of comic series stories' })
      .exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of comic series stories' }).exactOptional(),
    miniseries: z.boolean().meta({ description: "Whether it's a miniseries" }).exactOptional(),
    photonovelSeries: z
      .boolean()
      .meta({ description: "Whether it's a photonovel series" })
      .exactOptional(),
    parentSeries: z
      .array(ComicSeriesBaseSchema)
      .meta({ description: 'Comic series this comic series is included in' })
      .exactOptional(),
    childSeries: z
      .array(ComicSeriesBaseSchema)
      .meta({ description: 'Child comic series included in this comic series' })
      .exactOptional(),
    publishers: z
      .array(CompanyBaseSchema)
      .meta({ description: 'Companies that published this comic series' })
      .exactOptional(),
    comics: z
      .array(ComicsBaseSchema)
      .meta({ description: 'Comics included in this comic series' })
      .exactOptional(),
  })
  .meta({ description: 'Full comic series, returned when queried using UID' })

export type ComicSeriesFull = z.infer<typeof ComicSeriesFullSchema>

export const ComicSeriesBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    comicSeries: z
      .array(ComicSeriesBaseSchema)
      .meta({ description: 'List of comic series matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for comic series search' })

export type ComicSeriesBaseResponse = z.infer<typeof ComicSeriesBaseResponseSchema>

export const ComicSeriesFullResponseSchema = z
  .object({ comicSeries: ComicSeriesFullSchema.exactOptional() })
  .meta({ description: 'Response object for single comic series query' })

export type ComicSeriesFullResponse = z.infer<typeof ComicSeriesFullResponseSchema>

export const ComicStripHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Comic strip unique ID' }),
    title: z.string().meta({ description: 'Comic strip title' }),
  })
  .meta({ description: 'Header comic strip, embedded in other objects' })

export type ComicStripHeader = z.infer<typeof ComicStripHeaderSchema>

export const ComicStripBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Comic strip unique ID' }),
    title: z.string().meta({ description: 'Comic strip title' }),
    periodical: z
      .string()
      .meta({ description: 'Title of the periodical the comic strip was published in' })
      .exactOptional(),
    publishedYearFrom: z
      .int()
      .meta({ description: 'Year from which the comic strip was published' })
      .exactOptional(),
    publishedMonthFrom: z
      .int()
      .meta({ description: 'Month from which the comic strip was published' })
      .exactOptional(),
    publishedDayFrom: z
      .int()
      .meta({ description: 'Day from which the comic strip was published' })
      .exactOptional(),
    publishedYearTo: z
      .int()
      .meta({ description: 'Year to which the comic strip was published' })
      .exactOptional(),
    publishedMonthTo: z
      .int()
      .meta({ description: 'Month to which the comic strip was published' })
      .exactOptional(),
    publishedDayTo: z
      .int()
      .meta({ description: 'Day to which the comic strip was published' })
      .exactOptional(),
    numberOfPages: z.int().meta({ description: 'Number of pages' }).exactOptional(),
    yearFrom: z.int().meta({ description: 'Starting year of comic strip story' }).exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of comic strip story' }).exactOptional(),
  })
  .meta({ description: 'Base comic strip, returned in search results' })

export type ComicStripBase = z.infer<typeof ComicStripBaseSchema>

export const ComicStripFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Comic strip unique ID' }),
    title: z.string().meta({ description: 'Comic strip title' }),
    periodical: z
      .string()
      .meta({ description: 'Title of the periodical the comic strip was published in' })
      .exactOptional(),
    publishedYearFrom: z
      .int()
      .meta({ description: 'Year from which the comic strip was published' })
      .exactOptional(),
    publishedMonthFrom: z
      .int()
      .meta({ description: 'Month from which the comic strip was published' })
      .exactOptional(),
    publishedDayFrom: z
      .int()
      .meta({ description: 'Day from which the comic strip was published' })
      .exactOptional(),
    publishedYearTo: z
      .int()
      .meta({ description: 'Year to which the comic strip was published' })
      .exactOptional(),
    publishedMonthTo: z
      .int()
      .meta({ description: 'Month to which the comic strip was published' })
      .exactOptional(),
    publishedDayTo: z
      .int()
      .meta({ description: 'Day to which the comic strip was published' })
      .exactOptional(),
    numberOfPages: z.int().meta({ description: 'Number of pages' }).exactOptional(),
    yearFrom: z.int().meta({ description: 'Starting year of comic strip stories' }).exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of comic strip stories' }).exactOptional(),
    comicSeries: z
      .array(ComicSeriesBaseSchema)
      .meta({ description: 'Comic series this comic strip is included in' })
      .exactOptional(),
    writers: z
      .array(StaffBaseSchema)
      .meta({ description: 'Writers involved in the comic strip' })
      .exactOptional(),
    artists: z
      .array(StaffBaseSchema)
      .meta({ description: 'Artists involved in the comic strip' })
      .exactOptional(),
    characters: z
      .array(CharacterBaseSchema)
      .meta({ description: 'Characters appearing in the comic strip' })
      .exactOptional(),
  })
  .meta({ description: 'Full comic strip, returned when queried using UID' })

export type ComicStripFull = z.infer<typeof ComicStripFullSchema>

export const ComicStripBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    comicStrips: z
      .array(ComicStripBaseSchema)
      .meta({ description: 'List of comic strips matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for comic strip search' })

export type ComicStripBaseResponse = z.infer<typeof ComicStripBaseResponseSchema>

export const ComicStripFullResponseSchema = z
  .object({ comicStrip: ComicStripFullSchema.exactOptional() })
  .meta({ description: 'Response object for single comic strip query' })

export type ComicStripFullResponse = z.infer<typeof ComicStripFullResponseSchema>

export const CompanyFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Company unique ID' }),
    name: z.string().meta({ description: 'Company name' }),
    broadcaster: z.boolean().meta({ description: "Whether it's a broadcaster" }).exactOptional(),
    collectibleCompany: z
      .boolean()
      .meta({ description: "Whether it's a collectible company" })
      .exactOptional(),
    conglomerate: z.boolean().meta({ description: "Whether it's a conglomerate" }).exactOptional(),
    digitalVisualEffectsCompany: z
      .boolean()
      .meta({ description: "Whether it's a digital visual effects company" })
      .exactOptional(),
    distributor: z.boolean().meta({ description: "Whether it's a distributor" }).exactOptional(),
    gameCompany: z.boolean().meta({ description: "Whether it's a game company" }).exactOptional(),
    filmEquipmentCompany: z
      .boolean()
      .meta({ description: "Whether it's a film equipment company" })
      .exactOptional(),
    makeUpEffectsStudio: z
      .boolean()
      .meta({ description: "Whether it's a make-up effects studio" })
      .exactOptional(),
    mattePaintingCompany: z
      .boolean()
      .meta({ description: "Whether it's a matte painting company" })
      .exactOptional(),
    modelAndMiniatureEffectsCompany: z
      .boolean()
      .meta({ description: "Whether it's a model and miniature effects company" })
      .exactOptional(),
    postProductionCompany: z
      .boolean()
      .meta({ description: "Whether it's a post-production company" })
      .exactOptional(),
    productionCompany: z
      .boolean()
      .meta({ description: "Whether it's a production company" })
      .exactOptional(),
    propCompany: z.boolean().meta({ description: "Whether it's a prop company" }).exactOptional(),
    recordLabel: z.boolean().meta({ description: "Whether it's a record label" }).exactOptional(),
    specialEffectsCompany: z
      .boolean()
      .meta({ description: "Whether it's a special effects company" })
      .exactOptional(),
    tvAndFilmProductionCompany: z
      .boolean()
      .meta({ description: "Whether it's a TV and film production company" })
      .exactOptional(),
    videoGameCompany: z
      .boolean()
      .meta({ description: "Whether it's a video game company" })
      .exactOptional(),
  })
  .meta({ description: 'Full company, returned when queried using UID' })

export type CompanyFull = z.infer<typeof CompanyFullSchema>

export const CompanyHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Company unique ID' }),
    name: z.string().meta({ description: 'Company title' }),
  })
  .meta({ description: 'Header company, embedded in other objects' })

export type CompanyHeader = z.infer<typeof CompanyHeaderSchema>

export const CompanyBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    companies: z
      .array(CompanyBaseSchema)
      .meta({ description: 'List of companies matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for companies search' })

export type CompanyBaseResponse = z.infer<typeof CompanyBaseResponseSchema>

export const CompanyFullResponseSchema = z
  .object({ company: CompanyFullSchema.exactOptional() })
  .meta({ description: 'Response object for single company query' })

export type CompanyFullResponse = z.infer<typeof CompanyFullResponseSchema>

export const ConflictBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Conflict unique ID' }),
    name: z.string().meta({ description: 'Conflict name' }),
    yearFrom: z.int().meta({ description: 'Starting year of the conflict' }).exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of the conflict' }).exactOptional(),
    earthConflict: z
      .boolean()
      .meta({ description: 'Whether it was an Earth conflict' })
      .exactOptional(),
    federationWar: z
      .boolean()
      .meta({ description: 'Whether this conflict is part of war involving Federation' })
      .exactOptional(),
    klingonWar: z
      .boolean()
      .meta({ description: 'Whether this conflict is part of war involving the Klingons' })
      .exactOptional(),
    dominionWarBattle: z
      .boolean()
      .meta({ description: 'Whether this conflict is a Dominion war battle' })
      .exactOptional(),
    alternateReality: z
      .boolean()
      .meta({ description: 'Whether this conflict is from alternate reality' })
      .exactOptional(),
  })
  .meta({ description: 'Base conflict, returned in search results' })

export type ConflictBase = z.infer<typeof ConflictBaseSchema>

export const LocationBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Location unique ID' }),
    name: z.string().meta({ description: 'Location name' }),
    earthlyLocation: z
      .boolean()
      .meta({ description: "Whether it's an earthly location" })
      .exactOptional(),
    fictionalLocation: z
      .boolean()
      .meta({ description: "Whether it's a fictional location" })
      .exactOptional(),
    religiousLocation: z
      .boolean()
      .meta({ description: "Whether it's a religious location" })
      .exactOptional(),
    geographicalLocation: z
      .boolean()
      .meta({ description: "Whether it's a geographical location" })
      .exactOptional(),
    bodyOfWater: z.boolean().meta({ description: "Whether it's a body of water" }).exactOptional(),
    country: z.boolean().meta({ description: "Whether it's a country" }).exactOptional(),
    subnationalEntity: z
      .boolean()
      .meta({ description: "Whether it's a subnational entity" })
      .exactOptional(),
    settlement: z.boolean().meta({ description: "Whether it's a settlement" }).exactOptional(),
    usSettlement: z.boolean().meta({ description: "Whether it's a US settlement" }).exactOptional(),
    bajoranSettlement: z
      .boolean()
      .meta({ description: "Whether it's a Bajoran settlement" })
      .exactOptional(),
    colony: z.boolean().meta({ description: "Whether it's a colony" }).exactOptional(),
    landform: z.boolean().meta({ description: "Whether it's a landform" }).exactOptional(),
    landmark: z.boolean().meta({ description: "Whether it's a landmark" }).exactOptional(),
    road: z.boolean().meta({ description: "Whether it's a road" }).exactOptional(),
    structure: z.boolean().meta({ description: "Whether it's a structure" }).exactOptional(),
    shipyard: z.boolean().meta({ description: "Whether it's a shipyard" }).exactOptional(),
    buildingInterior: z
      .boolean()
      .meta({ description: "Whether it's a building interior" })
      .exactOptional(),
    establishment: z
      .boolean()
      .meta({ description: "Whether it's a establishment" })
      .exactOptional(),
    medicalEstablishment: z
      .boolean()
      .meta({ description: "Whether it's a medical establishment" })
      .exactOptional(),
    ds9Establishment: z
      .boolean()
      .meta({ description: "Whether it's a DS9 establishment" })
      .exactOptional(),
    school: z.boolean().meta({ description: "Whether it's a school" }).exactOptional(),
    mirror: z
      .boolean()
      .meta({ description: 'Whether this location is from mirror universe' })
      .exactOptional(),
    alternateReality: z
      .boolean()
      .meta({ description: 'Whether this location is from alternate reality' })
      .exactOptional(),
  })
  .meta({ description: 'Base location, returned in search results' })

export type LocationBase = z.infer<typeof LocationBaseSchema>

export const ConflictFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Conflict unique ID' }),
    name: z.string().meta({ description: 'Conflict name' }),
    yearFrom: z.int().meta({ description: 'Starting year of the conflict' }).exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of the conflict' }).exactOptional(),
    earthConflict: z
      .boolean()
      .meta({ description: 'Whether it is an Earth conflict' })
      .exactOptional(),
    federationWar: z
      .boolean()
      .meta({ description: 'Whether this conflict is a part of war involving Federation' })
      .exactOptional(),
    klingonWar: z
      .boolean()
      .meta({ description: 'Whether this conflict is a part of war involving the Klingons' })
      .exactOptional(),
    dominionWarBattle: z
      .boolean()
      .meta({ description: 'Whether this conflict is a Dominion war battle' })
      .exactOptional(),
    alternateReality: z
      .boolean()
      .meta({ description: 'Whether this conflict is from alternate reality' })
      .exactOptional(),
    locations: z
      .array(LocationBaseSchema)
      .meta({ description: 'Locations this conflict occurred at' })
      .exactOptional(),
    firstSideBelligerents: z
      .array(OrganizationBaseSchema)
      .meta({ description: 'Organization involved in conflict on first side' })
      .exactOptional(),
    firstSideCommanders: z
      .array(CharacterBaseSchema)
      .meta({ description: 'Commanders involved in conflict on first side' })
      .exactOptional(),
    secondSideBelligerents: z
      .array(OrganizationBaseSchema)
      .meta({ description: 'Organization involved in conflict on second side' })
      .exactOptional(),
    secondSideCommanders: z
      .array(CharacterBaseSchema)
      .meta({ description: 'Commanders involved in conflict on second side' })
      .exactOptional(),
  })
  .meta({ description: 'Base conflict, returned in search results' })

export type ConflictFull = z.infer<typeof ConflictFullSchema>

export const ConflictHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Conflict unique ID' }),
    name: z.string().meta({ description: 'Conflict name' }),
  })
  .meta({ description: 'Header conflict, embedded in other objects' })

export type ConflictHeader = z.infer<typeof ConflictHeaderSchema>

export const ConflictBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    conflicts: z
      .array(ConflictBaseSchema)
      .meta({ description: 'List of conflicts matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for conflicts search' })

export type ConflictBaseResponse = z.infer<typeof ConflictBaseResponseSchema>

export const ConflictFullResponseSchema = z
  .object({ conflict: ConflictFullSchema.exactOptional() })
  .meta({ description: 'Response object for single conflict query' })

export type ConflictFullResponse = z.infer<typeof ConflictFullResponseSchema>

export const ContentLanguageSchema = z
  .object({
    uid: z.string().meta({ description: 'Language unique ID' }).exactOptional(),
    name: z.string().meta({ description: 'Language name' }).exactOptional(),
    iso6391Code: z.string().meta({ description: 'ISO 639-1 code' }).exactOptional(),
  })
  .meta({ description: 'Rating of video release, etc.' })

export type ContentLanguage = z.infer<typeof ContentLanguageSchema>

export const ContentRatingSystemSchema = z
  .enum([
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
  ])
  .meta({ description: 'Content rating system' })

export type ContentRatingSystem = z.infer<typeof ContentRatingSystemSchema>

export const ContentRatingSchema = z
  .object({
    uid: z.string().meta({ description: 'Rating unique ID' }).exactOptional(),
    contentRatingSystem: ContentRatingSystemSchema.exactOptional(),
    rating: z
      .string()
      .meta({ description: 'Rating within specified content rating system' })
      .exactOptional(),
  })
  .meta({ description: 'Rating of video release, etc.' })

export type ContentRating = z.infer<typeof ContentRatingSchema>

export const CountrySchema = z
  .object({
    uid: z.string().meta({ description: 'Country unique ID' }).exactOptional(),
    name: z.string().meta({ description: 'Country name' }).exactOptional(),
    iso31661Alpha2Code: z.string().meta({ description: 'ISO 3166-1 alpha-2 code' }).exactOptional(),
  })
  .meta({ description: 'Real-world country' })

export type Country = z.infer<typeof CountrySchema>

export const ElementHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Element unique ID' }),
    name: z.string().meta({ description: 'Element name' }),
  })
  .meta({ description: 'Header element, embedded in other objects' })

export type ElementHeader = z.infer<typeof ElementHeaderSchema>

export const ElementBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Element unique ID' }),
    name: z.string().meta({ description: 'Element name' }),
    symbol: z.string().meta({ description: 'Element symbol' }).exactOptional(),
    atomicNumber: z.int().meta({ description: 'Element atomic number' }).exactOptional(),
    atomicWeight: z.int().meta({ description: 'Element atomic weight' }).exactOptional(),
    transuranium: z.boolean().meta({ description: "Whether it's a transuranium" }).exactOptional(),
    gammaSeries: z
      .boolean()
      .meta({ description: 'Whether it belongs to Gamma series' })
      .exactOptional(),
    hypersonicSeries: z
      .boolean()
      .meta({ description: 'Whether it belongs to Hypersonic series' })
      .exactOptional(),
    megaSeries: z
      .boolean()
      .meta({ description: 'Whether it belongs to Mega series' })
      .exactOptional(),
    omegaSeries: z
      .boolean()
      .meta({ description: 'Whether it belongs to Omega series' })
      .exactOptional(),
    transonicSeries: z
      .boolean()
      .meta({ description: 'Whether it belongs to Transonic series' })
      .exactOptional(),
    worldSeries: z
      .boolean()
      .meta({ description: 'Whether it belongs to World series' })
      .exactOptional(),
  })
  .meta({ description: 'Base element, returned in search results' })

export type ElementBase = z.infer<typeof ElementBaseSchema>

export const ElementFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Element unique ID' }),
    name: z.string().meta({ description: 'Element name' }),
    symbol: z.string().meta({ description: 'Element symbol' }).exactOptional(),
    atomicNumber: z.int().meta({ description: 'Element atomic number' }).exactOptional(),
    atomicWeight: z.int().meta({ description: 'Element atomic weight' }).exactOptional(),
    transuranium: z.boolean().meta({ description: "Whether it's a transuranium" }).exactOptional(),
    gammaSeries: z
      .boolean()
      .meta({ description: 'Whether it belongs to Gamma series' })
      .exactOptional(),
    hypersonicSeries: z
      .boolean()
      .meta({ description: 'Whether it belongs to Hypersonic series' })
      .exactOptional(),
    megaSeries: z
      .boolean()
      .meta({ description: 'Whether it belongs to Mega series' })
      .exactOptional(),
    omegaSeries: z
      .boolean()
      .meta({ description: 'Whether it belongs to Omega series' })
      .exactOptional(),
    transonicSeries: z
      .boolean()
      .meta({ description: 'Whether it belongs to Transonic series' })
      .exactOptional(),
    worldSeries: z
      .boolean()
      .meta({ description: 'Whether it belongs to World series' })
      .exactOptional(),
  })
  .meta({ description: 'Full element, returned when queried using UID' })

export type ElementFull = z.infer<typeof ElementFullSchema>

export const ElementBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    elements: z
      .array(ElementBaseSchema)
      .meta({ description: 'List of elements matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for elements search' })

export type ElementBaseResponse = z.infer<typeof ElementBaseResponseSchema>

export const ElementFullResponseSchema = z
  .object({ element: ElementFullSchema.exactOptional() })
  .meta({ description: 'Response object for single element query' })

export type ElementFullResponse = z.infer<typeof ElementFullResponseSchema>

export const EpisodeHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Episode unique ID' }),
    title: z.string().meta({ description: 'Episode title' }),
  })
  .meta({ description: 'Header episode, embedded in other objects' })

export type EpisodeHeader = z.infer<typeof EpisodeHeaderSchema>

export const SeriesBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Series unique ID' }),
    title: z.string().meta({ description: 'Series title' }),
    abbreviation: z.string().meta({ description: 'Series abbreviation' }),
    productionStartYear: z
      .int()
      .meta({ description: 'Year the series production started' })
      .exactOptional(),
    productionEndYear: z
      .int()
      .meta({ description: 'Year the series production ended' })
      .exactOptional(),
    originalRunStartDate: z.iso
      .date()
      .meta({ description: 'Date the series originally ran from' })
      .exactOptional(),
    originalRunEndDate: z.iso
      .date()
      .meta({ description: 'Date the series originally ran to' })
      .exactOptional(),
    seasonsCount: z.int().meta({ description: 'Number of seasons' }).exactOptional(),
    episodesCount: z.int().meta({ description: 'Number of episodes' }).exactOptional(),
    featureLengthEpisodesCount: z
      .int()
      .meta({ description: 'Number of feature length episodes' })
      .exactOptional(),
    productionCompany: CompanyHeaderSchema.exactOptional(),
    originalBroadcaster: CompanyHeaderSchema.exactOptional(),
  })
  .meta({ description: 'Base series, returned in search results' })

export type SeriesBase = z.infer<typeof SeriesBaseSchema>

export const SeasonBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Season unique ID' }),
    title: z.string().meta({ description: 'Season title' }),
    series: SeriesHeaderSchema.exactOptional(),
    seasonNumber: z.int().meta({ description: 'Season number in series' }).exactOptional(),
    numberOfEpisodes: z
      .int()
      .meta({ description: 'Number of episodes in this season' })
      .exactOptional(),
  })
  .meta({ description: 'Base season, returned in search results' })

export type SeasonBase = z.infer<typeof SeasonBaseSchema>

export const EpisodeFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Episode unique ID' }),
    title: z.string().meta({ description: 'Episode title' }),
    titleGerman: z.string().meta({ description: 'Episode title in German' }).exactOptional(),
    titleItalian: z.string().meta({ description: 'Episode title in Italian' }).exactOptional(),
    titleJapanese: z.string().meta({ description: 'Episode title in Japanese' }).exactOptional(),
    series: SeriesBaseSchema.exactOptional(),
    season: SeasonBaseSchema.exactOptional(),
    seasonNumber: z.int().meta({ description: 'Season number' }).exactOptional(),
    episodeNumber: z.int().meta({ description: 'Episode number in season' }).exactOptional(),
    productionSerialNumber: z
      .string()
      .meta({ description: 'Production serial number' })
      .exactOptional(),
    featureLength: z
      .boolean()
      .meta({ description: "Whether it's a feature length episode" })
      .exactOptional(),
    stardateFrom: z
      .float32()
      .meta({ description: 'Starting stardate of episode story' })
      .exactOptional(),
    stardateTo: z
      .float32()
      .meta({ description: 'Ending stardate of episode story' })
      .exactOptional(),
    yearFrom: z.int().meta({ description: 'Starting year of episode story' }).exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of episode story' }).exactOptional(),
    usAirDate: z.iso
      .date()
      .meta({ description: 'Date the episode was first aired in the United States' })
      .exactOptional(),
    finalScriptDate: z.iso
      .date()
      .meta({ description: 'Date the episode script was completed' })
      .exactOptional(),
    writers: z
      .array(StaffBaseSchema)
      .meta({ description: 'Writers involved in the episode' })
      .exactOptional(),
    teleplayAuthors: z
      .array(StaffBaseSchema)
      .meta({ description: 'Teleplay authors involved in the episode' })
      .exactOptional(),
    storyAuthors: z
      .array(StaffBaseSchema)
      .meta({ description: 'Story authors involved in the episode' })
      .exactOptional(),
    directors: z
      .array(StaffBaseSchema)
      .meta({ description: 'Directors authors involved in the episode' })
      .exactOptional(),
    performers: z
      .array(PerformerBaseSchema)
      .meta({ description: 'Performers appearing in the episode' })
      .exactOptional(),
    stuntPerformers: z
      .array(PerformerBaseSchema)
      .meta({ description: 'Stunt performers appearing in the episode' })
      .exactOptional(),
    standInPerformers: z
      .array(PerformerBaseSchema)
      .meta({ description: 'Stand-in performers appearing in the episode' })
      .exactOptional(),
    characters: z
      .array(CharacterBaseSchema)
      .meta({ description: 'Characters appearing in the episode' })
      .exactOptional(),
  })
  .meta({ description: 'Full episode, returned when queried using UID' })

export type EpisodeFull = z.infer<typeof EpisodeFullSchema>

export const EpisodeBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    episodes: z
      .array(EpisodeBaseSchema)
      .meta({ description: 'List of episodes matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for episodes search' })

export type EpisodeBaseResponse = z.infer<typeof EpisodeBaseResponseSchema>

export const EpisodeFullResponseSchema = z
  .object({ episode: EpisodeFullSchema.exactOptional() })
  .meta({ description: 'Response object for single episode query' })

export type EpisodeFullResponse = z.infer<typeof EpisodeFullResponseSchema>

export const ErrorSchema = z
  .object({
    code: z.string().meta({ description: 'Error code' }).exactOptional(),
    message: z.string().meta({ description: 'Error message' }).exactOptional(),
  })
  .meta({ description: 'Error object' })

export type Error = z.infer<typeof ErrorSchema>

export const FoodHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Food unique ID' }),
    name: z.string().meta({ description: 'Food name' }),
  })
  .meta({ description: 'Header food, embedded in other objects' })

export type FoodHeader = z.infer<typeof FoodHeaderSchema>

export const FoodBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Food unique ID' }),
    name: z.string().meta({ description: 'Food name' }),
    earthlyOrigin: z
      .boolean()
      .meta({ description: "Whether it's of earthly origin" })
      .exactOptional(),
    dessert: z.boolean().meta({ description: "Whether it's a dessert" }).exactOptional(),
    fruit: z.boolean().meta({ description: "Whether it's a fruit" }).exactOptional(),
    herbOrSpice: z
      .boolean()
      .meta({ description: "Whether it's a herb or a spice" })
      .exactOptional(),
    sauce: z.boolean().meta({ description: "Whether it's a sauce" }).exactOptional(),
    soup: z.boolean().meta({ description: "Whether it's a soup" }).exactOptional(),
    beverage: z.boolean().meta({ description: "Whether it's a beverage" }).exactOptional(),
    alcoholicBeverage: z
      .boolean()
      .meta({ description: "Whether it's an alcoholic beverage" })
      .exactOptional(),
    juice: z.boolean().meta({ description: "Whether it's a juice" }).exactOptional(),
    tea: z.boolean().meta({ description: "Whether it's a tea" }).exactOptional(),
  })
  .meta({ description: 'Base food, returned in search results' })

export type FoodBase = z.infer<typeof FoodBaseSchema>

export const FoodFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Food unique ID' }),
    name: z.string().meta({ description: 'Food name' }),
    earthlyOrigin: z
      .boolean()
      .meta({ description: "Whether it's of earthly origin" })
      .exactOptional(),
    dessert: z.boolean().meta({ description: "Whether it's a dessert" }).exactOptional(),
    fruit: z.boolean().meta({ description: "Whether it's a fruit" }).exactOptional(),
    herbOrSpice: z
      .boolean()
      .meta({ description: "Whether it's an herb or a spice" })
      .exactOptional(),
    sauce: z.boolean().meta({ description: "Whether it's a sauce" }).exactOptional(),
    soup: z.boolean().meta({ description: "Whether it's a soup" }).exactOptional(),
    beverage: z.boolean().meta({ description: "Whether it's a beverage" }).exactOptional(),
    alcoholicBeverage: z
      .boolean()
      .meta({ description: "Whether it's an alcoholic beverage" })
      .exactOptional(),
    juice: z.boolean().meta({ description: "Whether it's a juice" }).exactOptional(),
    tea: z.boolean().meta({ description: "Whether it's a tea" }).exactOptional(),
  })
  .meta({ description: 'Full food, returned when queried using UID' })

export type FoodFull = z.infer<typeof FoodFullSchema>

export const FoodBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    foods: z
      .array(FoodBaseSchema)
      .meta({ description: 'List of foods matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for foods search' })

export type FoodBaseResponse = z.infer<typeof FoodBaseResponseSchema>

export const FoodFullResponseSchema = z
  .object({ food: FoodFullSchema.exactOptional() })
  .meta({ description: 'Response object for single food query' })

export type FoodFullResponse = z.infer<typeof FoodFullResponseSchema>

export const GenreSchema = z
  .object({
    uid: z.string().meta({ description: 'Genre unique ID' }).exactOptional(),
    name: z.string().meta({ description: 'Genre name' }).exactOptional(),
  })
  .meta({ description: 'Genre of video games' })

export type Genre = z.infer<typeof GenreSchema>

export const LiteratureHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Literature unique ID' }),
    title: z.string().meta({ description: 'Literature title' }),
  })
  .meta({ description: 'Header literature, embedded in other objects' })

export type LiteratureHeader = z.infer<typeof LiteratureHeaderSchema>

export const LiteratureBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Literature unique ID' }),
    title: z.string().meta({ description: 'Literature title' }),
    earthlyOrigin: z
      .boolean()
      .meta({ description: "Whether it's of earthly origin" })
      .exactOptional(),
    shakespeareanWork: z
      .boolean()
      .meta({ description: "Whether it's a Shakespearean work" })
      .exactOptional(),
    report: z.boolean().meta({ description: "Whether it's a report" }).exactOptional(),
    scientificLiterature: z
      .boolean()
      .meta({ description: "Whether it's a scientific literature" })
      .exactOptional(),
    technicalManual: z
      .boolean()
      .meta({ description: "Whether it's a technical manual" })
      .exactOptional(),
    religiousLiterature: z
      .boolean()
      .meta({ description: "Whether it's a religious literature" })
      .exactOptional(),
  })
  .meta({ description: 'Base literature, returned in search results' })

export type LiteratureBase = z.infer<typeof LiteratureBaseSchema>

export const LiteratureFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Literature unique ID' }),
    title: z.string().meta({ description: 'Literature title' }),
    earthlyOrigin: z
      .boolean()
      .meta({ description: "Whether it's of earthly origin" })
      .exactOptional(),
    shakespeareanWork: z
      .boolean()
      .meta({ description: "Whether it's a Shakespearean work" })
      .exactOptional(),
    report: z.boolean().meta({ description: "Whether it's a report" }).exactOptional(),
    scientificLiterature: z
      .boolean()
      .meta({ description: "Whether it's a scientific literature" })
      .exactOptional(),
    technicalManual: z
      .boolean()
      .meta({ description: "Whether it's a technical manual" })
      .exactOptional(),
    religiousLiterature: z
      .boolean()
      .meta({ description: "Whether it's a religious literature" })
      .exactOptional(),
  })
  .meta({ description: 'Full literature, returned when queried using UID' })

export type LiteratureFull = z.infer<typeof LiteratureFullSchema>

export const LiteratureBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    literature: z
      .array(LiteratureBaseSchema)
      .meta({ description: 'List of literature matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for literature search' })

export type LiteratureBaseResponse = z.infer<typeof LiteratureBaseResponseSchema>

export const LiteratureFullResponseSchema = z
  .object({ literature: LiteratureFullSchema.exactOptional() })
  .meta({ description: 'Response object for single literature query' })

export type LiteratureFullResponse = z.infer<typeof LiteratureFullResponseSchema>

export const LocationHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Location unique ID' }),
    name: z.string().meta({ description: 'Location name' }),
  })
  .meta({ description: 'Header location, embedded in other objects' })

export type LocationHeader = z.infer<typeof LocationHeaderSchema>

export const LocationFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Location unique ID' }),
    name: z.string().meta({ description: 'Location name' }),
    earthlyLocation: z
      .boolean()
      .meta({ description: "Whether it's an earthly location" })
      .exactOptional(),
    fictionalLocation: z
      .boolean()
      .meta({ description: "Whether it's a fictional location" })
      .exactOptional(),
    religiousLocation: z
      .boolean()
      .meta({ description: "Whether it's a religious location" })
      .exactOptional(),
    geographicalLocation: z
      .boolean()
      .meta({ description: "Whether it's a geographical location" })
      .exactOptional(),
    bodyOfWater: z.boolean().meta({ description: "Whether it's a body of water" }).exactOptional(),
    country: z.boolean().meta({ description: "Whether it's a country" }).exactOptional(),
    subnationalEntity: z
      .boolean()
      .meta({ description: "Whether it's a subnational entity" })
      .exactOptional(),
    settlement: z.boolean().meta({ description: "Whether it's a settlement" }).exactOptional(),
    usSettlement: z.boolean().meta({ description: "Whether it's a US settlement" }).exactOptional(),
    bajoranSettlement: z
      .boolean()
      .meta({ description: "Whether it's a Bajoran settlement" })
      .exactOptional(),
    colony: z.boolean().meta({ description: "Whether it's a colony" }).exactOptional(),
    landform: z.boolean().meta({ description: "Whether it's a landform" }).exactOptional(),
    landmark: z.boolean().meta({ description: "Whether it's a landmark" }).exactOptional(),
    road: z.boolean().meta({ description: "Whether it's a road" }).exactOptional(),
    structure: z.boolean().meta({ description: "Whether it's a structure" }).exactOptional(),
    shipyard: z.boolean().meta({ description: "Whether it's a shipyard" }).exactOptional(),
    buildingInterior: z
      .boolean()
      .meta({ description: "Whether it's a building interior" })
      .exactOptional(),
    establishment: z
      .boolean()
      .meta({ description: "Whether it's a establishment" })
      .exactOptional(),
    medicalEstablishment: z
      .boolean()
      .meta({ description: "Whether it's a medical establishment" })
      .exactOptional(),
    ds9Establishment: z
      .boolean()
      .meta({ description: "Whether it's a DS9 establishment" })
      .exactOptional(),
    school: z.boolean().meta({ description: "Whether it's a school" }).exactOptional(),
    mirror: z
      .boolean()
      .meta({ description: 'Whether this location is from mirror universe' })
      .exactOptional(),
    alternateReality: z
      .boolean()
      .meta({ description: 'Whether this location is from alternate reality' })
      .exactOptional(),
  })
  .meta({ description: 'Full location, returned when queried using UID' })

export type LocationFull = z.infer<typeof LocationFullSchema>

export const LocationBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    locations: z
      .array(LocationBaseSchema)
      .meta({ description: 'List of locations matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for locations search' })

export type LocationBaseResponse = z.infer<typeof LocationBaseResponseSchema>

export const LocationFullResponseSchema = z
  .object({ location: LocationFullSchema.exactOptional() })
  .meta({ description: 'Response object for single location query' })

export type LocationFullResponse = z.infer<typeof LocationFullResponseSchema>

export const MagazineHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Magazine unique ID' }),
    title: z.string().meta({ description: 'Magazine title' }),
  })
  .meta({ description: 'Header magazine, embedded in other objects' })

export type MagazineHeader = z.infer<typeof MagazineHeaderSchema>

export const MagazineBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Magazine unique ID' }),
    title: z.string().meta({ description: 'Magazine title' }),
    publishedYear: z.int().meta({ description: 'Year the magazine was published' }).exactOptional(),
    publishedMonth: z
      .int()
      .meta({ description: 'Month the magazine was published' })
      .exactOptional(),
    publishedDay: z.int().meta({ description: 'Day the magazine was published' }).exactOptional(),
    coverYear: z.int().meta({ description: 'Cover publication year' }).exactOptional(),
    coverMonth: z.int().meta({ description: 'Cover publication month' }).exactOptional(),
    coverDay: z.int().meta({ description: 'Cover publication day' }).exactOptional(),
    numberOfPages: z.int().meta({ description: 'Number of pages' }).exactOptional(),
    issueNumber: z.string().meta({ description: 'Magazine issue number' }).exactOptional(),
  })
  .meta({ description: 'Base magazine, returned in search results' })

export type MagazineBase = z.infer<typeof MagazineBaseSchema>

export const MagazineSeriesBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Magazine series unique ID' }),
    title: z.string().meta({ description: 'Magazine series title' }),
    publishedYearFrom: z
      .int()
      .meta({ description: 'Year from which the magazine series was published' })
      .exactOptional(),
    publishedMonthFrom: z
      .int()
      .meta({ description: 'Month from which the magazine series was published' })
      .exactOptional(),
    publishedYearTo: z
      .int()
      .meta({ description: 'Year to which the magazine series was published' })
      .exactOptional(),
    publishedMonthTo: z
      .int()
      .meta({ description: 'Month to which the magazine series was published' })
      .exactOptional(),
    numberOfIssues: z.int().meta({ description: 'Number of issues' }).exactOptional(),
  })
  .meta({ description: 'Base magazine series, returned in search results' })

export type MagazineSeriesBase = z.infer<typeof MagazineSeriesBaseSchema>

export const MagazineFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Magazine unique ID' }),
    title: z.string().meta({ description: 'Magazine title' }),
    publishedYear: z.int().meta({ description: 'Year the magazine was published' }).exactOptional(),
    publishedMonth: z
      .int()
      .meta({ description: 'Month the magazine was published' })
      .exactOptional(),
    publishedDay: z.int().meta({ description: 'Day the magazine was published' }).exactOptional(),
    coverYear: z.int().meta({ description: 'Cover publication year' }).exactOptional(),
    coverMonth: z.int().meta({ description: 'Cover publication month' }).exactOptional(),
    coverDay: z.int().meta({ description: 'Cover publication day' }).exactOptional(),
    numberOfPages: z.int().meta({ description: 'Number of pages' }).exactOptional(),
    issueNumber: z.string().meta({ description: 'Magazine issue number' }).exactOptional(),
    magazineSeries: z
      .array(MagazineSeriesBaseSchema)
      .meta({ description: 'Magazine series this magazine is included in' })
      .exactOptional(),
    editors: z
      .array(StaffBaseSchema)
      .meta({ description: 'Editors involved in the magazine' })
      .exactOptional(),
    publishers: z
      .array(CompanyBaseSchema)
      .meta({ description: 'Magazine publishers' })
      .exactOptional(),
  })
  .meta({ description: 'Full magazine, returned when queried using UID' })

export type MagazineFull = z.infer<typeof MagazineFullSchema>

export const MagazineBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    magazines: z
      .array(MagazineBaseSchema)
      .meta({ description: 'List of magazines matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for magazine search' })

export type MagazineBaseResponse = z.infer<typeof MagazineBaseResponseSchema>

export const MagazineFullResponseSchema = z
  .object({ magazine: MagazineFullSchema.exactOptional() })
  .meta({ description: 'Response object for single magazine query' })

export type MagazineFullResponse = z.infer<typeof MagazineFullResponseSchema>

export const MagazineSeriesHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Magazine series unique ID' }),
    title: z.string().meta({ description: 'Magazine series title' }),
  })
  .meta({ description: 'Header book series, embedded in other objects' })

export type MagazineSeriesHeader = z.infer<typeof MagazineSeriesHeaderSchema>

export const MagazineSeriesFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Magazine series unique ID' }),
    title: z.string().meta({ description: 'Magazine series title' }),
    publishedYearFrom: z
      .int()
      .meta({ description: 'Year from which the magazine series was published' })
      .exactOptional(),
    publishedMonthFrom: z
      .int()
      .meta({ description: 'Month from which the magazine series was published' })
      .exactOptional(),
    publishedYearTo: z
      .int()
      .meta({ description: 'Year to which the magazine series was published' })
      .exactOptional(),
    publishedMonthTo: z
      .int()
      .meta({ description: 'Month to which the magazine series was published' })
      .exactOptional(),
    numberOfIssues: z.int().meta({ description: 'Number of issues' }).exactOptional(),
    publishers: z
      .array(CompanyBaseSchema)
      .meta({ description: 'Companies that published this magazine series' })
      .exactOptional(),
    editors: z
      .array(StaffBaseSchema)
      .meta({ description: 'Editors involved in the magazine series' })
      .exactOptional(),
    magazines: z
      .array(MagazineBaseSchema)
      .meta({ description: 'Magazines included in this magazine series' })
      .exactOptional(),
  })
  .meta({ description: 'Full magazine series, returned when queried using UID' })

export type MagazineSeriesFull = z.infer<typeof MagazineSeriesFullSchema>

export const MagazineSeriesBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    magazineSeries: z
      .array(MagazineSeriesBaseSchema)
      .meta({ description: 'List of magazine series matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for magazine series search' })

export type MagazineSeriesBaseResponse = z.infer<typeof MagazineSeriesBaseResponseSchema>

export const MagazineSeriesFullResponseSchema = z
  .object({ magazineSeries: MagazineSeriesFullSchema.exactOptional() })
  .meta({ description: 'Response object for single magazine series query' })

export type MagazineSeriesFullResponse = z.infer<typeof MagazineSeriesFullResponseSchema>

export const MaterialHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Material unique ID' }),
    name: z.string().meta({ description: 'Material name' }),
  })
  .meta({ description: 'Header material, embedded in other objects' })

export type MaterialHeader = z.infer<typeof MaterialHeaderSchema>

export const MaterialBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Material unique ID' }),
    name: z.string().meta({ description: 'Material name' }),
    chemicalCompound: z
      .boolean()
      .meta({ description: "Whether it's a chemical compound" })
      .exactOptional(),
    biochemicalCompound: z
      .boolean()
      .meta({ description: "Whether it's a biochemical compound" })
      .exactOptional(),
    drug: z.boolean().meta({ description: "Whether it's a drug" }).exactOptional(),
    poisonousSubstance: z
      .boolean()
      .meta({ description: "Whether it's a poisonous substance" })
      .exactOptional(),
    explosive: z.boolean().meta({ description: "Whether it's an explosive" }).exactOptional(),
    gemstone: z.boolean().meta({ description: "Whether it's a gemstone" }).exactOptional(),
    alloyOrComposite: z
      .boolean()
      .meta({ description: "Whether it's an alloy or a composite" })
      .exactOptional(),
    fuel: z.boolean().meta({ description: "Whether it's a fuel" }).exactOptional(),
    mineral: z.boolean().meta({ description: "Whether it's a mineral" }).exactOptional(),
    preciousMaterial: z
      .boolean()
      .meta({ description: "Whether it's a precious material" })
      .exactOptional(),
  })
  .meta({ description: 'Base material, returned in search results' })

export type MaterialBase = z.infer<typeof MaterialBaseSchema>

export const MaterialFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Material unique ID' }),
    name: z.string().meta({ description: 'Material name' }),
    chemicalCompound: z
      .boolean()
      .meta({ description: "Whether it's a chemical compound" })
      .exactOptional(),
    biochemicalCompound: z
      .boolean()
      .meta({ description: "Whether it's a biochemical compound" })
      .exactOptional(),
    drug: z.boolean().meta({ description: "Whether it's a drug" }).exactOptional(),
    poisonousSubstance: z
      .boolean()
      .meta({ description: "Whether it's a poisonous substance" })
      .exactOptional(),
    explosive: z.boolean().meta({ description: "Whether it's an explosive" }).exactOptional(),
    gemstone: z.boolean().meta({ description: "Whether it's a gemstone" }).exactOptional(),
    alloyOrComposite: z
      .boolean()
      .meta({ description: "Whether it's an alloy or a composite" })
      .exactOptional(),
    fuel: z.boolean().meta({ description: "Whether it's a fuel" }).exactOptional(),
    mineral: z.boolean().meta({ description: "Whether it's a mineral" }).exactOptional(),
    preciousMaterial: z
      .boolean()
      .meta({ description: "Whether it's a precious material" })
      .exactOptional(),
  })
  .meta({ description: 'Full material, returned when queried using UID' })

export type MaterialFull = z.infer<typeof MaterialFullSchema>

export const MaterialBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    materials: z
      .array(MaterialBaseSchema)
      .meta({ description: 'List of materials matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for materials search' })

export type MaterialBaseResponse = z.infer<typeof MaterialBaseResponseSchema>

export const MaterialFullResponseSchema = z
  .object({ material: MaterialFullSchema.exactOptional() })
  .meta({ description: 'Response object for single material query' })

export type MaterialFullResponse = z.infer<typeof MaterialFullResponseSchema>

export const MedicalConditionHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Medical condition unique ID' }),
    name: z.string().meta({ description: 'Medical condition name' }),
  })
  .meta({ description: 'Header medical condition, embedded in other objects' })

export type MedicalConditionHeader = z.infer<typeof MedicalConditionHeaderSchema>

export const MedicalConditionBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Medical condition unique ID' }),
    name: z.string().meta({ description: 'Medical condition name' }),
    psychologicalCondition: z
      .boolean()
      .meta({ description: "Whether it's a psychological condition" })
      .exactOptional(),
  })
  .meta({ description: 'Base medical condition, returned in search results' })

export type MedicalConditionBase = z.infer<typeof MedicalConditionBaseSchema>

export const MedicalConditionFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Medical condition unique ID' }),
    name: z.string().meta({ description: 'Medical condition name' }),
    psychologicalCondition: z
      .boolean()
      .meta({ description: "Whether it's a psychological condition" })
      .exactOptional(),
  })
  .meta({ description: 'Full medical condition, returned when queried using UID' })

export type MedicalConditionFull = z.infer<typeof MedicalConditionFullSchema>

export const MedicalConditionBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    medicalConditions: z
      .array(MedicalConditionBaseSchema)
      .meta({ description: 'List of medical conditions matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for medical conditions search' })

export type MedicalConditionBaseResponse = z.infer<typeof MedicalConditionBaseResponseSchema>

export const MedicalConditionFullResponseSchema = z
  .object({ medicalCondition: MedicalConditionFullSchema.exactOptional() })
  .meta({ description: 'Response object for single medical condition query' })

export type MedicalConditionFullResponse = z.infer<typeof MedicalConditionFullResponseSchema>

export const MovieHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Movie unique ID' }),
    title: z.string().meta({ description: 'Movie title' }),
  })
  .meta({ description: 'Header movie, embedded in other objects' })

export type MovieHeader = z.infer<typeof MovieHeaderSchema>

export const MovieFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Movie unique ID' }),
    title: z.string().meta({ description: 'Movie title' }),
    mainDirector: StaffBaseSchema.exactOptional(),
    titleBulgarian: z.string().meta({ description: 'Movie title in Bulgarian' }).exactOptional(),
    titleCatalan: z.string().meta({ description: 'Movie title in Catalan' }).exactOptional(),
    titleChineseTraditional: z
      .string()
      .meta({ description: 'Movie title in Chinese traditional' })
      .exactOptional(),
    titleGerman: z.string().meta({ description: 'Movie title in German' }).exactOptional(),
    titleItalian: z.string().meta({ description: 'Movie title in Italian' }).exactOptional(),
    titleJapanese: z.string().meta({ description: 'Movie title in Japanese' }).exactOptional(),
    titlePolish: z.string().meta({ description: 'Movie title in Polish' }).exactOptional(),
    titleRussian: z.string().meta({ description: 'Movie title in Russian' }).exactOptional(),
    titleSerbian: z.string().meta({ description: 'Movie title in Serbian' }).exactOptional(),
    titleSpanish: z.string().meta({ description: 'Movie title in Spanish' }).exactOptional(),
    stardateFrom: z
      .float32()
      .meta({ description: 'Starting stardate of movie story' })
      .exactOptional(),
    stardateTo: z.float32().meta({ description: 'Ending stardate of movie story' }).exactOptional(),
    yearFrom: z.int().meta({ description: 'Starting year of movie story' }).exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of movie story' }).exactOptional(),
    usReleaseDate: z.iso
      .date()
      .meta({ description: 'Date the movie was first released in the United States' })
      .exactOptional(),
    writers: z
      .array(StaffBaseSchema)
      .meta({ description: 'Writers involved in the movie' })
      .exactOptional(),
    screenplayAuthors: z
      .array(StaffBaseSchema)
      .meta({ description: 'Screenplay authors involved in the movie' })
      .exactOptional(),
    storyAuthors: z
      .array(StaffBaseSchema)
      .meta({ description: 'Story authors authors involved in the movie' })
      .exactOptional(),
    directors: z
      .array(StaffBaseSchema)
      .meta({ description: 'Directors authors involved in the movie' })
      .exactOptional(),
    producers: z
      .array(StaffBaseSchema)
      .meta({ description: 'Producers authors involved in the movie' })
      .exactOptional(),
    staff: z
      .array(StaffBaseSchema)
      .meta({ description: 'Other staff involved in the movie' })
      .exactOptional(),
    performers: z
      .array(PerformerBaseSchema)
      .meta({ description: 'Performers appearing in the movie' })
      .exactOptional(),
    stuntPerformers: z
      .array(PerformerBaseSchema)
      .meta({ description: 'Stunt performers appearing in the movie' })
      .exactOptional(),
    standInPerformers: z
      .array(PerformerBaseSchema)
      .meta({ description: 'Stand-in performers appearing in the movie' })
      .exactOptional(),
    characters: z
      .array(CharacterBaseSchema)
      .meta({ description: 'Characters appearing in the movie' })
      .exactOptional(),
  })
  .meta({ description: 'Full movie, returned when queried using UID' })

export type MovieFull = z.infer<typeof MovieFullSchema>

export const MovieBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    movies: z
      .array(MovieBaseSchema)
      .meta({ description: 'List of movies matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for movies search' })

export type MovieBaseResponse = z.infer<typeof MovieBaseResponseSchema>

export const MovieFullResponseSchema = z
  .object({ movie: MovieFullSchema.exactOptional() })
  .meta({ description: 'Response object for single movie query' })

export type MovieFullResponse = z.infer<typeof MovieFullResponseSchema>

export const OccupationHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Occupation unique ID' }),
    name: z.string().meta({ description: 'Occupation name' }),
  })
  .meta({ description: 'Header occupation, embedded in other objects' })

export type OccupationHeader = z.infer<typeof OccupationHeaderSchema>

export const OccupationFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Occupation unique ID' }),
    name: z.string().meta({ description: 'Occupation name' }),
    legalOccupation: z
      .boolean()
      .meta({ description: "Whether it's a legal occupation" })
      .exactOptional(),
    medicalOccupation: z
      .boolean()
      .meta({ description: "Whether it's a medical occupation" })
      .exactOptional(),
    scientificOccupation: z
      .boolean()
      .meta({ description: "Whether it's a scientific occupation" })
      .exactOptional(),
    characters: z
      .array(CharacterBaseSchema)
      .meta({ description: 'Characters with this occupation' })
      .exactOptional(),
  })
  .meta({ description: 'Full occupation, returned when queried using UID' })

export type OccupationFull = z.infer<typeof OccupationFullSchema>

export const OccupationBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    occupations: z
      .array(OccupationBaseSchema)
      .meta({ description: 'List of occupations matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for occupations search' })

export type OccupationBaseResponse = z.infer<typeof OccupationBaseResponseSchema>

export const OccupationFullResponseSchema = z
  .object({ occupation: OccupationFullSchema.exactOptional() })
  .meta({ description: 'Response object for single occupation query' })

export type OccupationFullResponse = z.infer<typeof OccupationFullResponseSchema>

export const OrganizationHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Organization unique ID' }),
    name: z.string().meta({ description: 'Organization name' }),
  })
  .meta({ description: 'Header organization, embedded in other objects' })

export type OrganizationHeader = z.infer<typeof OrganizationHeaderSchema>

export const OrganizationFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Organization unique ID' }),
    name: z.string().meta({ description: 'Organization name' }),
    government: z.boolean().meta({ description: "Whether it's a government" }).exactOptional(),
    intergovernmentalOrganization: z
      .boolean()
      .meta({ description: "Whether it's an intergovernmental organization" })
      .exactOptional(),
    researchOrganization: z
      .boolean()
      .meta({ description: "Whether it's a research organization" })
      .exactOptional(),
    sportOrganization: z
      .boolean()
      .meta({ description: "Whether it's a sport organization" })
      .exactOptional(),
    medicalOrganization: z
      .boolean()
      .meta({ description: "Whether it's a medical organization" })
      .exactOptional(),
    militaryOrganization: z
      .boolean()
      .meta({ description: "Whether it's a military organization" })
      .exactOptional(),
    militaryUnit: z.boolean().meta({ description: "Whether it's a military unit" }).exactOptional(),
    governmentAgency: z
      .boolean()
      .meta({ description: "Whether it's a government agency" })
      .exactOptional(),
    lawEnforcementAgency: z
      .boolean()
      .meta({ description: "Whether it's a law enforcement agency" })
      .exactOptional(),
    prisonOrPenalColony: z
      .boolean()
      .meta({ description: "Whether it's a prison or penal colony" })
      .exactOptional(),
    mirror: z
      .boolean()
      .meta({ description: 'Whether this organization is from mirror universe' })
      .exactOptional(),
    alternateReality: z
      .boolean()
      .meta({ description: 'Whether this organization is from alternate reality' })
      .exactOptional(),
    characters: z
      .array(CharacterBaseSchema)
      .meta({ description: 'Characters belonging to this organization' })
      .exactOptional(),
  })
  .meta({ description: 'Full organization, returned when queried using UID' })

export type OrganizationFull = z.infer<typeof OrganizationFullSchema>

export const OrganizationBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    organizations: z
      .array(OrganizationBaseSchema)
      .meta({ description: 'List of organizations matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for organizations search' })

export type OrganizationBaseResponse = z.infer<typeof OrganizationBaseResponseSchema>

export const OrganizationFullResponseSchema = z
  .object({ organization: OrganizationFullSchema.exactOptional() })
  .meta({ description: 'Response object for single organization query' })

export type OrganizationFullResponse = z.infer<typeof OrganizationFullResponseSchema>

export const PerformerHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Performer unique ID' }),
    name: z.string().meta({ description: 'Performer name' }),
  })
  .meta({ description: 'Header performer, embedded in other objects' })

export type PerformerHeader = z.infer<typeof PerformerHeaderSchema>

export const PerformerFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Performer unique ID' }),
    name: z.string().meta({ description: 'Performer name' }),
    birthName: z.string().meta({ description: 'Performer birth name' }).exactOptional(),
    gender: GenderSchema.exactOptional(),
    dateOfBirth: z.iso.date().meta({ description: 'Date the performer was born' }).exactOptional(),
    placeOfBirth: z.string().meta({ description: 'Place the performer was born' }).exactOptional(),
    dateOfDeath: z.iso.date().meta({ description: 'Date the performer died' }).exactOptional(),
    placeOfDeath: z.string().meta({ description: 'Place the performer died' }).exactOptional(),
    animalPerformer: z
      .boolean()
      .meta({ description: "Whether it's an animal performer" })
      .exactOptional(),
    disPerformer: z
      .boolean()
      .meta({ description: "Whether it's a performer that appeared in Star Trek: Discovery" })
      .exactOptional(),
    ds9Performer: z
      .boolean()
      .meta({ description: "Whether it's a performer that appeared in Star Trek: Deep Space Nine" })
      .exactOptional(),
    entPerformer: z
      .boolean()
      .meta({ description: "Whether it's a performer that appeared in Star Trek: Enterprise" })
      .exactOptional(),
    filmPerformer: z
      .boolean()
      .meta({ description: "Whether it's a performer that appeared in a Star Trek movie" })
      .exactOptional(),
    standInPerformer: z
      .boolean()
      .meta({ description: "Whether it's a stand-in performer" })
      .exactOptional(),
    stuntPerformer: z
      .boolean()
      .meta({ description: "Whether it's a stunt performer" })
      .exactOptional(),
    tasPerformer: z
      .boolean()
      .meta({
        description: "Whether it's a performer that appeared in Star Trek: The Animated Series",
      })
      .exactOptional(),
    tngPerformer: z
      .boolean()
      .meta({
        description: "Whether it's a performer that appeared in Star Trek: The Next Generation",
      })
      .exactOptional(),
    tosPerformer: z
      .boolean()
      .meta({
        description: "Whether it's a performer that appeared in Star Trek: The Original Series",
      })
      .exactOptional(),
    videoGamePerformer: z
      .boolean()
      .meta({ description: "Whether it's a video game performer" })
      .exactOptional(),
    voicePerformer: z
      .boolean()
      .meta({ description: "Whether it's a voice performer" })
      .exactOptional(),
    voyPerformer: z
      .boolean()
      .meta({ description: "Whether it's a performer that appeared in Star Trek: Voyager" })
      .exactOptional(),
    episodesPerformances: z
      .array(EpisodeBaseSchema)
      .meta({ description: 'Episodes in which this person appeared as a performer' })
      .exactOptional(),
    episodesStuntPerformances: z
      .array(EpisodeBaseSchema)
      .meta({ description: 'Episodes in which this person appeared as a stunt performer' })
      .exactOptional(),
    episodesStandInPerformances: z
      .array(EpisodeBaseSchema)
      .meta({ description: 'Episodes in which this person appeared as a stand-in performer' })
      .exactOptional(),
    moviesPerformances: z
      .array(MovieBaseSchema)
      .meta({ description: 'Movies in which this person appeared as a performer' })
      .exactOptional(),
    moviesStuntPerformances: z
      .array(MovieBaseSchema)
      .meta({ description: 'Movies in which this person appeared as a stunt performer' })
      .exactOptional(),
    moviesStandInPerformances: z
      .array(MovieBaseSchema)
      .meta({ description: 'Movies in which this person appeared as a stand-in performer' })
      .exactOptional(),
    characters: z
      .array(CharacterBaseSchema)
      .meta({ description: 'Characters played by this performer' })
      .exactOptional(),
  })
  .meta({ description: 'Full performer, returned when queried using UID' })

export type PerformerFull = z.infer<typeof PerformerFullSchema>

export const PerformerBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    performers: z
      .array(PerformerBaseSchema)
      .meta({ description: 'List of performers matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for performers search' })

export type PerformerBaseResponse = z.infer<typeof PerformerBaseResponseSchema>

export const PerformerFullResponseSchema = z
  .object({ performer: PerformerFullSchema.exactOptional() })
  .meta({ description: 'Response object for single performer query' })

export type PerformerFullResponse = z.infer<typeof PerformerFullResponseSchema>

export const PlatformSchema = z
  .object({
    uid: z.string().meta({ description: 'Platform unique ID' }).exactOptional(),
    name: z.string().meta({ description: 'Platform name' }).exactOptional(),
  })
  .meta({ description: 'Platform of video games' })

export type Platform = z.infer<typeof PlatformSchema>

export const ProductionRunUnitSchema = z
  .enum(['BOX', 'SET'])
  .meta({ description: 'Production run unit' })

export type ProductionRunUnit = z.infer<typeof ProductionRunUnitSchema>

export const SeasonFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Season unique ID' }),
    title: z.string().meta({ description: 'Season title' }),
    series: SeriesBaseSchema.exactOptional(),
    seasonNumber: z.int().meta({ description: 'Season number in series' }).exactOptional(),
    numberOfEpisodes: z
      .int()
      .meta({ description: 'Number of episodes in this season' })
      .exactOptional(),
    episodes: z
      .array(EpisodeBaseSchema)
      .meta({ description: 'Episodes in this season' })
      .exactOptional(),
  })
  .meta({ description: 'Full location, returned when queried using UID' })

export type SeasonFull = z.infer<typeof SeasonFullSchema>

export const SeasonBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    seasons: z
      .array(SeasonBaseSchema)
      .meta({ description: 'List of seasons matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for seasons search' })

export type SeasonBaseResponse = z.infer<typeof SeasonBaseResponseSchema>

export const SeasonFullResponseSchema = z
  .object({ season: SeasonFullSchema.exactOptional() })
  .meta({ description: 'Response object for single season query' })

export type SeasonFullResponse = z.infer<typeof SeasonFullResponseSchema>

export const SeriesFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Series unique ID' }),
    title: z.string().meta({ description: 'Series title' }),
    abbreviation: z.string().meta({ description: 'Series abbreviation' }),
    productionStartYear: z
      .int()
      .meta({ description: 'Year the series production started' })
      .exactOptional(),
    productionEndYear: z
      .int()
      .meta({ description: 'Year the series production ended' })
      .exactOptional(),
    originalRunStartDate: z.iso
      .date()
      .meta({ description: 'Date the series originally ran from' })
      .exactOptional(),
    originalRunEndDate: z.iso
      .date()
      .meta({ description: 'Date the series originally ran to' })
      .exactOptional(),
    seasonsCount: z.int().meta({ description: 'Number of seasons' }).exactOptional(),
    episodesCount: z.int().meta({ description: 'Number of episodes' }).exactOptional(),
    featureLengthEpisodesCount: z
      .int()
      .meta({ description: 'Number of feature length episodes' })
      .exactOptional(),
    productionCompany: CompanyBaseSchema.exactOptional(),
    originalBroadcaster: CompanyBaseSchema.exactOptional(),
    episodes: z
      .array(EpisodeBaseSchema)
      .meta({ description: 'Episodes in the series' })
      .exactOptional(),
    seasons: z
      .array(SeasonBaseSchema)
      .meta({ description: 'Seasons in the series' })
      .exactOptional(),
  })
  .meta({ description: 'Full series, returned when queried using UID' })

export type SeriesFull = z.infer<typeof SeriesFullSchema>

export const SeriesBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    series: z
      .array(SeriesBaseSchema)
      .meta({ description: 'List of series matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for series search' })

export type SeriesBaseResponse = z.infer<typeof SeriesBaseResponseSchema>

export const SeriesFullResponseSchema = z
  .object({ series: SeriesFullSchema.exactOptional() })
  .meta({ description: 'Response object for single series query' })

export type SeriesFullResponse = z.infer<typeof SeriesFullResponseSchema>

export const SoundtrackHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Soundtrack unique ID' }),
    title: z.string().meta({ description: 'Soundtrack title' }),
  })
  .meta({ description: 'Header soundtrack, embedded in other objects' })

export type SoundtrackHeader = z.infer<typeof SoundtrackHeaderSchema>

export const SoundtrackBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Soundtrack unique ID' }),
    title: z.string().meta({ description: 'Soundtrack title' }),
    releaseDate: z.iso.date().meta({ description: 'Release date' }).exactOptional(),
    length: z.int().meta({ description: 'Length, in seconds' }).exactOptional(),
  })
  .meta({ description: 'Base soundtrack, returned in search results' })

export type SoundtrackBase = z.infer<typeof SoundtrackBaseSchema>

export const SoundtrackFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Soundtrack unique ID' }),
    title: z.string().meta({ description: 'Soundtrack title' }),
    releaseDate: z.iso.date().meta({ description: 'Release date' }).exactOptional(),
    length: z.int().meta({ description: 'Length, in seconds' }).exactOptional(),
    labels: z
      .array(CompanyBaseSchema)
      .meta({ description: 'Labels this soundtrack was relesed by' })
      .exactOptional(),
    composers: z.array(StaffBaseSchema).meta({ description: 'Composers' }).exactOptional(),
    contributors: z
      .array(StaffBaseSchema)
      .meta({ description: 'Other musicians that contributed to this soundtrack' })
      .exactOptional(),
    orchestrators: z.array(StaffBaseSchema).meta({ description: 'Orchestrators' }).exactOptional(),
    references: z.array(ReferenceSchema).meta({ description: 'References' }).exactOptional(),
  })
  .meta({ description: 'Full soundtrack, returned when queried using UID' })

export type SoundtrackFull = z.infer<typeof SoundtrackFullSchema>

export const SoundtrackBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    soundtracks: z
      .array(SoundtrackBaseSchema)
      .meta({ description: 'List of soundtracks matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for soundtracks search' })

export type SoundtrackBaseResponse = z.infer<typeof SoundtrackBaseResponseSchema>

export const SoundtrackFullResponseSchema = z
  .object({ soundtrack: SoundtrackFullSchema.exactOptional() })
  .meta({ description: 'Response object for single soundtrack query' })

export type SoundtrackFullResponse = z.infer<typeof SoundtrackFullResponseSchema>

export const SpacecraftHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Spacecraft unique ID' }),
    name: z.string().meta({ description: 'Spacecraft name' }),
  })
  .meta({ description: 'Header spacecraft, embedded in other objects' })

export type SpacecraftHeader = z.infer<typeof SpacecraftHeaderSchema>

export const SpacecraftClassHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Spacecraft class unique ID' }),
    name: z.string().meta({ description: 'Spacecraft class name' }),
  })
  .meta({ description: 'Header spacecraft class, embedded in other objects' })

export type SpacecraftClassHeader = z.infer<typeof SpacecraftClassHeaderSchema>

export const SpacecraftBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Spacecraft unique ID' }),
    name: z.string().meta({ description: 'Spacecraft name' }),
    registry: z.string().meta({ description: 'Spacecraft registry' }).exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Status of a spacecraft (in prime reality, if spacecraft was in more than one realities)',
      })
      .exactOptional(),
    dateStatus: z
      .string()
      .meta({ description: 'Date the spacecraft status was last known' })
      .exactOptional(),
    spacecraftClass: SpacecraftClassHeaderSchema.exactOptional(),
    owner: OrganizationHeaderSchema.exactOptional(),
    operator: OrganizationHeaderSchema.exactOptional(),
  })
  .meta({ description: 'Base spacecraft, returned in search results' })

export type SpacecraftBase = z.infer<typeof SpacecraftBaseSchema>

export const SpeciesHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Species unique ID' }),
    name: z.string().meta({ description: 'Species name' }),
  })
  .meta({ description: 'Header species, embedded in other objects' })

export type SpeciesHeader = z.infer<typeof SpeciesHeaderSchema>

export const SpacecraftClassBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Spacecraft class unique ID' }),
    name: z.string().meta({ description: 'Spacecraft class name' }),
    numberOfDecks: z.int().meta({ description: 'Number of decks' }).exactOptional(),
    warpCapable: z
      .boolean()
      .meta({ description: "Whether it's a warp-capable spacecraft class" })
      .exactOptional(),
    alternateReality: z
      .boolean()
      .meta({ description: 'Whether this spacecraft class is from alternate reality' })
      .exactOptional(),
    activeFrom: z
      .string()
      .meta({ description: 'Starting period when this spacecraft class was in use' })
      .exactOptional(),
    activeTo: z
      .string()
      .meta({ description: 'Ending period when this spacecraft class was in use' })
      .exactOptional(),
    species: SpeciesHeaderSchema.exactOptional(),
    owner: OrganizationHeaderSchema.exactOptional(),
    operator: OrganizationHeaderSchema.exactOptional(),
    affiliation: OrganizationHeaderSchema.exactOptional(),
  })
  .meta({ description: 'Base spacecraft class, returned in search results' })

export type SpacecraftClassBase = z.infer<typeof SpacecraftClassBaseSchema>

export const SpacecraftTypeSchema = z
  .object({
    uid: z.string().meta({ description: 'Spacecraft type unique ID' }).exactOptional(),
    name: z.string().meta({ description: 'Spacecraft type name' }).exactOptional(),
  })
  .meta({ description: 'Rating of video release, etc.' })

export type SpacecraftType = z.infer<typeof SpacecraftTypeSchema>

export const SpacecraftFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Spacecraft unique ID' }),
    name: z.string().meta({ description: 'Spacecraft name' }),
    registry: z.string().meta({ description: 'Spacecraft registry' }).exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Status of a spacecraft (in prime reality, if spacecraft was in more than one realities)',
      })
      .exactOptional(),
    dateStatus: z
      .string()
      .meta({ description: 'Date the spacecraft status was last known' })
      .exactOptional(),
    spacecraftClass: SpacecraftClassBaseSchema.exactOptional(),
    owner: OrganizationBaseSchema.exactOptional(),
    operator: OrganizationBaseSchema.exactOptional(),
    spacecraftTypes: z
      .array(SpacecraftTypeSchema)
      .meta({ description: 'Spacecraft types' })
      .exactOptional(),
  })
  .meta({ description: 'Full spacecraft, returned when queried using UID' })

export type SpacecraftFull = z.infer<typeof SpacecraftFullSchema>

export const SpacecraftBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    spacecrafts: z
      .array(SpacecraftBaseSchema)
      .meta({ description: 'List of spacecrafts matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for spacecrafts search' })

export type SpacecraftBaseResponse = z.infer<typeof SpacecraftBaseResponseSchema>

export const SpacecraftFullResponseSchema = z
  .object({ spacecraft: SpacecraftFullSchema.exactOptional() })
  .meta({ description: 'Response object for single spacecraft query' })

export type SpacecraftFullResponse = z.infer<typeof SpacecraftFullResponseSchema>

export const SpacecraftClassFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Spacecraft class unique ID' }),
    name: z.string().meta({ description: 'Spacecraft class name' }),
    numberOfDecks: z.int().meta({ description: 'Number of decks' }).exactOptional(),
    warpCapable: z
      .boolean()
      .meta({ description: "Whether it's a warp-capable spacecraft class" })
      .exactOptional(),
    alternateReality: z
      .boolean()
      .meta({ description: 'Whether this spacecraft class is from alternate reality' })
      .exactOptional(),
    activeFrom: z
      .string()
      .meta({ description: 'Starting period when this spacecraft class was in use' })
      .exactOptional(),
    activeTo: z
      .string()
      .meta({ description: 'Ending period when this spacecraft class was in use' })
      .exactOptional(),
    species: SpeciesHeaderSchema.exactOptional(),
    owner: OrganizationBaseSchema.exactOptional(),
    operator: OrganizationBaseSchema.exactOptional(),
    affiliation: OrganizationBaseSchema.exactOptional(),
    spacecraftTypes: z
      .array(SpacecraftTypeSchema)
      .meta({ description: 'Spacecraft types' })
      .exactOptional(),
    spacecrafts: z.array(SpacecraftBaseSchema).meta({ description: 'Spacecrafts' }).exactOptional(),
  })
  .meta({ description: 'Full spacecraft class, returned when queried using UID' })

export type SpacecraftClassFull = z.infer<typeof SpacecraftClassFullSchema>

export const SpacecraftClassBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    spacecraftClasses: z
      .array(SpacecraftClassBaseSchema)
      .meta({ description: 'List of spacecraft classes matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for spacecraft classes search' })

export type SpacecraftClassBaseResponse = z.infer<typeof SpacecraftClassBaseResponseSchema>

export const SpacecraftClassFullResponseSchema = z
  .object({ spacecraftClass: SpacecraftClassFullSchema.exactOptional() })
  .meta({ description: 'Response object for single spacecraft class query' })

export type SpacecraftClassFullResponse = z.infer<typeof SpacecraftClassFullResponseSchema>

export const SpeciesBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Species unique ID' }),
    name: z.string().meta({ description: 'Species name' }),
    homeworld: AstronomicalObjectHeaderSchema.exactOptional(),
    quadrant: AstronomicalObjectHeaderSchema.exactOptional(),
    extinctSpecies: z
      .boolean()
      .meta({ description: "Whether it's an extinct species" })
      .exactOptional(),
    warpCapableSpecies: z
      .boolean()
      .meta({ description: "Whether it's a warp-capable species" })
      .exactOptional(),
    extraGalacticSpecies: z
      .boolean()
      .meta({ description: "Whether it's an extra-galactic species" })
      .exactOptional(),
    humanoidSpecies: z
      .boolean()
      .meta({ description: "Whether it's a humanoid species" })
      .exactOptional(),
    reptilianSpecies: z
      .boolean()
      .meta({ description: "Whether it's a reptilian species" })
      .exactOptional(),
    nonCorporealSpecies: z
      .boolean()
      .meta({ description: "Whether it's a non-corporeal species" })
      .exactOptional(),
    shapeshiftingSpecies: z
      .boolean()
      .meta({ description: "Whether it's a shapeshifting species" })
      .exactOptional(),
    spaceborneSpecies: z
      .boolean()
      .meta({ description: "Whether it's a spaceborne species" })
      .exactOptional(),
    telepathicSpecies: z
      .boolean()
      .meta({ description: "Whether it's a telepathic species" })
      .exactOptional(),
    transDimensionalSpecies: z
      .boolean()
      .meta({ description: "Whether it's a trans-dimensional species" })
      .exactOptional(),
    unnamedSpecies: z
      .boolean()
      .meta({ description: "Whether it's a unnamed species" })
      .exactOptional(),
    alternateReality: z
      .boolean()
      .meta({ description: 'Whether this species is from alternate reality' })
      .exactOptional(),
  })
  .meta({ description: 'Base species, returned in search results' })

export type SpeciesBase = z.infer<typeof SpeciesBaseSchema>

export const SpeciesFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Species unique ID' }),
    name: z.string().meta({ description: 'Species name' }),
    homeworld: AstronomicalObjectBaseSchema.exactOptional(),
    quadrant: AstronomicalObjectBaseSchema.exactOptional(),
    extinctSpecies: z
      .boolean()
      .meta({ description: "Whether it's an extinct species" })
      .exactOptional(),
    warpCapableSpecies: z
      .boolean()
      .meta({ description: "Whether it's a warp-capable species" })
      .exactOptional(),
    extraGalacticSpecies: z
      .boolean()
      .meta({ description: "Whether it's an extra-galactic species" })
      .exactOptional(),
    humanoidSpecies: z
      .boolean()
      .meta({ description: "Whether it's a humanoid species" })
      .exactOptional(),
    reptilianSpecies: z
      .boolean()
      .meta({ description: "Whether it's a reptilian species" })
      .exactOptional(),
    nonCorporealSpecies: z
      .boolean()
      .meta({ description: "Whether it's a non-corporeal species" })
      .exactOptional(),
    shapeshiftingSpecies: z
      .boolean()
      .meta({ description: "Whether it's a shapeshifting species" })
      .exactOptional(),
    spaceborneSpecies: z
      .boolean()
      .meta({ description: "Whether it's a spaceborne species" })
      .exactOptional(),
    telepathicSpecies: z
      .boolean()
      .meta({ description: "Whether it's a telepathic species" })
      .exactOptional(),
    transDimensionalSpecies: z
      .boolean()
      .meta({ description: "Whether it's a trans-dimensional species" })
      .exactOptional(),
    unnamedSpecies: z
      .boolean()
      .meta({ description: "Whether it's a unnamed species" })
      .exactOptional(),
    alternateReality: z
      .boolean()
      .meta({ description: 'Whether this species is from alternate reality' })
      .exactOptional(),
    characters: z
      .array(CharacterBaseSchema)
      .meta({ description: 'Characters belonging to the species' })
      .exactOptional(),
  })
  .meta({ description: 'Full species, returned when queried using UID' })

export type SpeciesFull = z.infer<typeof SpeciesFullSchema>

export const SpeciesBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    species: z
      .array(SpeciesBaseSchema)
      .meta({ description: 'List of species matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for species search' })

export type SpeciesBaseResponse = z.infer<typeof SpeciesBaseResponseSchema>

export const SpeciesFullResponseSchema = z
  .object({ species: SpeciesFullSchema.exactOptional() })
  .meta({ description: 'Response object for single species query' })

export type SpeciesFullResponse = z.infer<typeof SpeciesFullResponseSchema>

export const StaffFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Staff unique ID' }),
    name: z.string().meta({ description: 'Staff name' }),
    birthName: z.string().meta({ description: 'Staff birth name' }).exactOptional(),
    gender: GenderSchema.exactOptional(),
    dateOfBirth: z.iso.date().meta({ description: 'Date the staff was born' }).exactOptional(),
    placeOfBirth: z.string().meta({ description: 'Place the staff was born' }).exactOptional(),
    dateOfDeath: z.iso.date().meta({ description: 'Date the staff died' }).exactOptional(),
    placeOfDeath: z.string().meta({ description: 'Place the staff died' }).exactOptional(),
    artDepartment: z
      .boolean()
      .meta({ description: 'Whether this person is from art department' })
      .exactOptional(),
    artDirector: z
      .boolean()
      .meta({ description: 'Whether this person is an art director' })
      .exactOptional(),
    productionDesigner: z
      .boolean()
      .meta({ description: 'Whether this person is a production designer' })
      .exactOptional(),
    cameraAndElectricalDepartment: z
      .boolean()
      .meta({ description: 'Whether this person is from camera and electrical department' })
      .exactOptional(),
    cinematographer: z
      .boolean()
      .meta({ description: 'Whether this person is a cinematographer' })
      .exactOptional(),
    castingDepartment: z
      .boolean()
      .meta({ description: 'Whether this person is from casting department' })
      .exactOptional(),
    costumeDepartment: z
      .boolean()
      .meta({ description: 'Whether this person is from costume department' })
      .exactOptional(),
    costumeDesigner: z
      .boolean()
      .meta({ description: 'Whether this person is a custume designer' })
      .exactOptional(),
    director: z
      .boolean()
      .meta({ description: 'Whether this person is a director' })
      .exactOptional(),
    assistantOrSecondUnitDirector: z
      .boolean()
      .meta({
        description: 'Whether this person is an assistant or secound unit director director',
      })
      .exactOptional(),
    exhibitAndAttractionStaff: z
      .boolean()
      .meta({ description: 'Whether this person is an exhibit and attraction staff' })
      .exactOptional(),
    filmEditor: z
      .boolean()
      .meta({ description: 'Whether this person is a film editor' })
      .exactOptional(),
    linguist: z
      .boolean()
      .meta({ description: 'Whether this person is a linguist' })
      .exactOptional(),
    locationStaff: z
      .boolean()
      .meta({ description: 'Whether this person is a location staff' })
      .exactOptional(),
    makeupStaff: z
      .boolean()
      .meta({ description: 'Whether this person is a make-up staff' })
      .exactOptional(),
    musicDepartment: z
      .boolean()
      .meta({ description: 'Whether this person is from music department' })
      .exactOptional(),
    composer: z
      .boolean()
      .meta({ description: 'Whether this person is a composer' })
      .exactOptional(),
    personalAssistant: z
      .boolean()
      .meta({ description: 'Whether this person is a personal assistant' })
      .exactOptional(),
    producer: z
      .boolean()
      .meta({ description: 'Whether this person is a producer' })
      .exactOptional(),
    productionAssociate: z
      .boolean()
      .meta({ description: 'Whether this person is a production associate' })
      .exactOptional(),
    productionStaff: z
      .boolean()
      .meta({ description: 'Whether this person is a production staff' })
      .exactOptional(),
    publicationStaff: z
      .boolean()
      .meta({ description: 'Whether this person is a publication staff' })
      .exactOptional(),
    scienceConsultant: z
      .boolean()
      .meta({ description: 'Whether this person is a science consultant' })
      .exactOptional(),
    soundDepartment: z
      .boolean()
      .meta({ description: 'Whether this person is from sound department' })
      .exactOptional(),
    specialAndVisualEffectsStaff: z
      .boolean()
      .meta({ description: 'Whether this person is a special and visual effects staff' })
      .exactOptional(),
    author: z.boolean().meta({ description: 'Whether this person is an author' }).exactOptional(),
    audioAuthor: z
      .boolean()
      .meta({ description: 'Whether this person is an audio author' })
      .exactOptional(),
    calendarArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a calendar artist' })
      .exactOptional(),
    comicArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a comic artist' })
      .exactOptional(),
    comicAuthor: z
      .boolean()
      .meta({ description: 'Whether this person is a comic author' })
      .exactOptional(),
    comicColorArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a comic color artist' })
      .exactOptional(),
    comicInteriorArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a comic interior artist' })
      .exactOptional(),
    comicInkArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a comic ink artist' })
      .exactOptional(),
    comicPencilArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a comic pencil artist' })
      .exactOptional(),
    comicLetterArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a comic letter artist' })
      .exactOptional(),
    comicStripArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a comic strip artist' })
      .exactOptional(),
    gameArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a game artist' })
      .exactOptional(),
    gameAuthor: z
      .boolean()
      .meta({ description: 'Whether this person is a game author' })
      .exactOptional(),
    novelArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a novel artist' })
      .exactOptional(),
    novelAuthor: z
      .boolean()
      .meta({ description: 'Whether this person is a novel author' })
      .exactOptional(),
    referenceArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a reference artist' })
      .exactOptional(),
    referenceAuthor: z
      .boolean()
      .meta({ description: 'Whether this person is a reference author' })
      .exactOptional(),
    publicationArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a publication artist' })
      .exactOptional(),
    publicationDesigner: z
      .boolean()
      .meta({ description: 'Whether this person is a publication designer' })
      .exactOptional(),
    publicationEditor: z
      .boolean()
      .meta({ description: 'Whether this person is a publication editor' })
      .exactOptional(),
    publicityArtist: z
      .boolean()
      .meta({ description: 'Whether this person is a publicity artist' })
      .exactOptional(),
    cbsDigitalStaff: z
      .boolean()
      .meta({ description: 'Whether this person is a part of CBS digital staff' })
      .exactOptional(),
    ilmProductionStaff: z
      .boolean()
      .meta({ description: 'Whether this person is a part of ILM production staff' })
      .exactOptional(),
    specialFeaturesStaff: z
      .boolean()
      .meta({ description: 'Whether this person is a special features artist' })
      .exactOptional(),
    storyEditor: z
      .boolean()
      .meta({ description: 'Whether this person is a story editor' })
      .exactOptional(),
    studioExecutive: z
      .boolean()
      .meta({ description: 'Whether this person is a studio executive' })
      .exactOptional(),
    stuntDepartment: z
      .boolean()
      .meta({ description: 'Whether this person is from stunt department' })
      .exactOptional(),
    transportationDepartment: z
      .boolean()
      .meta({ description: 'Whether this person is from transportation department' })
      .exactOptional(),
    videoGameProductionStaff: z
      .boolean()
      .meta({ description: 'Whether this person is video game production staff' })
      .exactOptional(),
    writer: z.boolean().meta({ description: 'Whether this person is a writer' }).exactOptional(),
    writtenEpisodes: z
      .array(EpisodeBaseSchema)
      .meta({ description: 'Episodes written by this person' })
      .exactOptional(),
    teleplayAuthoredEpisodes: z
      .array(EpisodeBaseSchema)
      .meta({ description: 'Episodes to which this person has written teleplay' })
      .exactOptional(),
    storyAuthoredEpisodes: z
      .array(EpisodeBaseSchema)
      .meta({ description: 'Episodes to which this person has written story' })
      .exactOptional(),
    directedEpisodes: z
      .array(EpisodeBaseSchema)
      .meta({ description: 'Episodes directed by this person' })
      .exactOptional(),
    episodes: z
      .array(EpisodeBaseSchema)
      .meta({ description: 'Episodes on which this person worked' })
      .exactOptional(),
    writtenMovies: z
      .array(MovieBaseSchema)
      .meta({ description: 'Movies written by this person' })
      .exactOptional(),
    screenplayAuthoredMovies: z
      .array(MovieBaseSchema)
      .meta({ description: 'Movies to which this person has written screenplay' })
      .exactOptional(),
    storyAuthoredMovies: z
      .array(MovieBaseSchema)
      .meta({ description: 'Movies to which this person has written story' })
      .exactOptional(),
    directedMovies: z
      .array(MovieBaseSchema)
      .meta({ description: 'Movies directed by this person' })
      .exactOptional(),
    producedMovies: z
      .array(MovieBaseSchema)
      .meta({ description: 'Movies produced by this person' })
      .exactOptional(),
    movies: z
      .array(MovieBaseSchema)
      .meta({ description: 'Movies on which this person worked' })
      .exactOptional(),
  })
  .meta({ description: 'Full staff, returned when queried using UID' })

export type StaffFull = z.infer<typeof StaffFullSchema>

export const StaffBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    staff: z
      .array(StaffBaseSchema)
      .meta({ description: 'List of staff matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for staff search' })

export type StaffBaseResponse = z.infer<typeof StaffBaseResponseSchema>

export const StaffFullResponseSchema = z
  .object({ staff: StaffFullSchema.exactOptional() })
  .meta({ description: 'Response object for single staff query' })

export type StaffFullResponse = z.infer<typeof StaffFullResponseSchema>

export const TechnologyHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Technology unique ID' }),
    name: z.string().meta({ description: 'Technology name' }),
  })
  .meta({ description: 'Header technology, embedded in other objects' })

export type TechnologyHeader = z.infer<typeof TechnologyHeaderSchema>

export const TechnologyBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Technology unique ID' }),
    name: z.string().meta({ description: 'Technology name' }),
    borgTechnology: z
      .boolean()
      .meta({ description: "Whether it's a Borg technology" })
      .exactOptional(),
    borgComponent: z
      .boolean()
      .meta({ description: "Whether it's a Borg component" })
      .exactOptional(),
    communicationsTechnology: z
      .boolean()
      .meta({ description: "Whether it's a communications technology" })
      .exactOptional(),
    computerTechnology: z
      .boolean()
      .meta({ description: "Whether it's a computer technology" })
      .exactOptional(),
    computerProgramming: z
      .boolean()
      .meta({ description: "Whether it's a technology related to computer programming" })
      .exactOptional(),
    subroutine: z.boolean().meta({ description: "Whether it's a subroutine" }).exactOptional(),
    database: z.boolean().meta({ description: "Whether it's a database" }).exactOptional(),
    energyTechnology: z
      .boolean()
      .meta({ description: "Whether it's a energy technology" })
      .exactOptional(),
    fictionalTechnology: z
      .boolean()
      .meta({ description: "Whether it's a fictional technology" })
      .exactOptional(),
    holographicTechnology: z
      .boolean()
      .meta({ description: "Whether it's a holographic technology" })
      .exactOptional(),
    identificationTechnology: z
      .boolean()
      .meta({ description: "Whether it's a identification technology" })
      .exactOptional(),
    lifeSupportTechnology: z
      .boolean()
      .meta({ description: "Whether it's a life support technology" })
      .exactOptional(),
    sensorTechnology: z
      .boolean()
      .meta({ description: "Whether it's a sensor technology" })
      .exactOptional(),
    shieldTechnology: z
      .boolean()
      .meta({ description: "Whether it's a shield technology" })
      .exactOptional(),
    tool: z.boolean().meta({ description: "Whether it's a tool" }).exactOptional(),
    culinaryTool: z.boolean().meta({ description: "Whether it's a culinary tool" }).exactOptional(),
    engineeringTool: z
      .boolean()
      .meta({ description: "Whether it's a engineering tool" })
      .exactOptional(),
    householdTool: z
      .boolean()
      .meta({ description: "Whether it's a household tool" })
      .exactOptional(),
    medicalEquipment: z
      .boolean()
      .meta({ description: "Whether it's a medical equipment" })
      .exactOptional(),
    transporterTechnology: z
      .boolean()
      .meta({ description: "Whether it's a transporter technology" })
      .exactOptional(),
  })
  .meta({ description: 'Base technology, returned in search results' })

export type TechnologyBase = z.infer<typeof TechnologyBaseSchema>

export const TechnologyFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Technology unique ID' }),
    name: z.string().meta({ description: 'Technology name' }),
    borgTechnology: z
      .boolean()
      .meta({ description: "Whether it's a Borg technology" })
      .exactOptional(),
    borgComponent: z
      .boolean()
      .meta({ description: "Whether it's a Borg component" })
      .exactOptional(),
    communicationsTechnology: z
      .boolean()
      .meta({ description: "Whether it's a communications technology" })
      .exactOptional(),
    computerTechnology: z
      .boolean()
      .meta({ description: "Whether it's a computer technology" })
      .exactOptional(),
    computerProgramming: z
      .boolean()
      .meta({ description: "Whether it's a technology related to computer programming" })
      .exactOptional(),
    subroutine: z.boolean().meta({ description: "Whether it's a subroutine" }).exactOptional(),
    database: z.boolean().meta({ description: "Whether it's a database" }).exactOptional(),
    energyTechnology: z
      .boolean()
      .meta({ description: "Whether it's a energy technology" })
      .exactOptional(),
    fictionalTechnology: z
      .boolean()
      .meta({ description: "Whether it's a fictional technology" })
      .exactOptional(),
    holographicTechnology: z
      .boolean()
      .meta({ description: "Whether it's a holographic technology" })
      .exactOptional(),
    identificationTechnology: z
      .boolean()
      .meta({ description: "Whether it's a identification technology" })
      .exactOptional(),
    lifeSupportTechnology: z
      .boolean()
      .meta({ description: "Whether it's a life support technology" })
      .exactOptional(),
    sensorTechnology: z
      .boolean()
      .meta({ description: "Whether it's a sensor technology" })
      .exactOptional(),
    shieldTechnology: z
      .boolean()
      .meta({ description: "Whether it's a shield technology" })
      .exactOptional(),
    tool: z.boolean().meta({ description: "Whether it's a tool" }).exactOptional(),
    culinaryTool: z.boolean().meta({ description: "Whether it's a culinary tool" }).exactOptional(),
    engineeringTool: z
      .boolean()
      .meta({ description: "Whether it's a engineering tool" })
      .exactOptional(),
    householdTool: z
      .boolean()
      .meta({ description: "Whether it's a household tool" })
      .exactOptional(),
    medicalEquipment: z
      .boolean()
      .meta({ description: "Whether it's a medical equipment" })
      .exactOptional(),
    transporterTechnology: z
      .boolean()
      .meta({ description: "Whether it's a transporter technology" })
      .exactOptional(),
  })
  .meta({ description: 'Full technology, returned when queried using UID' })

export type TechnologyFull = z.infer<typeof TechnologyFullSchema>

export const TechnologyBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    technology: z
      .array(TechnologyBaseSchema)
      .meta({ description: 'List of technology matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for technology search' })

export type TechnologyBaseResponse = z.infer<typeof TechnologyBaseResponseSchema>

export const TechnologyFullResponseSchema = z
  .object({ technology: TechnologyFullSchema.exactOptional() })
  .meta({ description: 'Response object for single technology query' })

export type TechnologyFullResponse = z.infer<typeof TechnologyFullResponseSchema>

export const TitleHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Title unique ID' }),
    name: z.string().meta({ description: 'Title name' }),
  })
  .meta({ description: 'Header title, embedded in other objects' })

export type TitleHeader = z.infer<typeof TitleHeaderSchema>

export const TitleFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Title unique ID' }),
    name: z.string().meta({ description: 'Title name' }),
    militaryRank: z.boolean().meta({ description: "Whether it's a military rank" }).exactOptional(),
    fleetRank: z.boolean().meta({ description: "Whether it's a fleet rank" }).exactOptional(),
    religiousTitle: z
      .boolean()
      .meta({ description: "Whether it's a religious title" })
      .exactOptional(),
    position: z.boolean().meta({ description: "Whether it's a position" }).exactOptional(),
    mirror: z
      .boolean()
      .meta({ description: 'Whether this title is from mirror universe' })
      .exactOptional(),
    characters: z
      .array(CharacterBaseSchema)
      .meta({ description: 'Characters that holds this title' })
      .exactOptional(),
  })
  .meta({ description: 'Full title, returned when queried using UID' })

export type TitleFull = z.infer<typeof TitleFullSchema>

export const TitleBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    titles: z
      .array(TitleBaseSchema)
      .meta({ description: 'List of titles matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for titles search' })

export type TitleBaseResponse = z.infer<typeof TitleBaseResponseSchema>

export const TitleFullResponseSchema = z
  .object({ title: TitleFullSchema.exactOptional() })
  .meta({ description: 'Response object for single title query' })

export type TitleFullResponse = z.infer<typeof TitleFullResponseSchema>

export const TradingCardHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Trading card unique ID' }),
    name: z.string().meta({ description: 'Trading card name' }),
  })
  .meta({ description: 'Header trading card, embedded in other objects' })

export type TradingCardHeader = z.infer<typeof TradingCardHeaderSchema>

export const TradingCardSetHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Trading card set unique ID' }),
    name: z.string().meta({ description: 'Trading card set name' }),
  })
  .meta({ description: 'Header trading card set, embedded in other objects' })

export type TradingCardSetHeader = z.infer<typeof TradingCardSetHeaderSchema>

export const TradingCardDeckHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Trading card deck unique ID' }),
    name: z.string().meta({ description: 'Trading card deck name' }),
  })
  .meta({ description: 'Header trading card deck, embedded in other objects' })

export type TradingCardDeckHeader = z.infer<typeof TradingCardDeckHeaderSchema>

export const TradingCardBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Trading card unique ID' }),
    name: z.string().meta({ description: 'Trading card name' }),
    number: z.string().meta({ description: 'Trading card number' }).exactOptional(),
    releaseYear: z
      .int()
      .meta({ description: 'Release year, if set was releases over multiple years' })
      .exactOptional(),
    productionRun: z
      .int()
      .meta({ description: 'Production run, if different from trading card set production run' })
      .exactOptional(),
    tradingCardSet: TradingCardSetHeaderSchema.exactOptional(),
    tradingCardDeck: TradingCardDeckHeaderSchema.exactOptional(),
  })
  .meta({ description: 'Base trading card, returned in search results' })

export type TradingCardBase = z.infer<typeof TradingCardBaseSchema>

export const TradingCardSetBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Trading card set unique ID' }),
    name: z.string().meta({ description: 'Trading card set name' }),
    releaseYear: z.int().meta({ description: 'Release year' }).exactOptional(),
    releaseMonth: z.int().meta({ description: 'Release month' }).exactOptional(),
    releaseDay: z.int().meta({ description: 'Release day' }).exactOptional(),
    cardsPerPack: z.int().meta({ description: 'Cards per deck' }).exactOptional(),
    packsPerBox: z.int().meta({ description: 'Packs per box' }).exactOptional(),
    boxesPerCase: z.int().meta({ description: 'Boxes per case' }).exactOptional(),
    productionRun: z.int().meta({ description: 'Production run' }).exactOptional(),
    productionRunUnit: ProductionRunUnitSchema.exactOptional(),
    cardWidth: z.number().meta({ description: 'Card width, in inches' }).exactOptional(),
    cardHeight: z.number().meta({ description: 'Card height, in inches' }).exactOptional(),
  })
  .meta({ description: 'Base trading card set, returned in search results' })

export type TradingCardSetBase = z.infer<typeof TradingCardSetBaseSchema>

export const TradingCardDeckBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Trading card deck unique ID' }),
    name: z.string().meta({ description: 'Trading card deck name' }),
    frequency: z
      .string()
      .meta({ description: "Frequency with which this deck occur in it's set" })
      .exactOptional(),
    tradingCardSet: TradingCardSetHeaderSchema.exactOptional(),
  })
  .meta({ description: 'Base trading card deck, returned in search results' })

export type TradingCardDeckBase = z.infer<typeof TradingCardDeckBaseSchema>

export const TradingCardFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Trading card unique ID' }),
    name: z.string().meta({ description: 'Trading card name' }),
    tradingCardSet: TradingCardSetBaseSchema.exactOptional(),
    tradingCardDeck: TradingCardDeckBaseSchema.exactOptional(),
    number: z.string().meta({ description: 'Trading card number' }).exactOptional(),
    releaseYear: z
      .int()
      .meta({ description: 'Release year, if set was releases over multiple years' })
      .exactOptional(),
    productionRun: z
      .int()
      .meta({ description: 'Production run, if different from trading card set production run' })
      .exactOptional(),
  })
  .meta({ description: 'Full trading card, returned when queried using UID' })

export type TradingCardFull = z.infer<typeof TradingCardFullSchema>

export const TradingCardBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    tradingCards: z
      .array(TradingCardBaseSchema)
      .meta({ description: 'List of trading cards matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for trading cards search' })

export type TradingCardBaseResponse = z.infer<typeof TradingCardBaseResponseSchema>

export const TradingCardFullResponseSchema = z
  .object({ tradingCard: TradingCardFullSchema.exactOptional() })
  .meta({ description: 'Response object for single trading card query' })

export type TradingCardFullResponse = z.infer<typeof TradingCardFullResponseSchema>

export const TradingCardDeckFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Trading card deck unique ID' }),
    name: z.string().meta({ description: 'Trading card deck name' }),
    frequency: z
      .string()
      .meta({ description: "Frequency with which this deck occur in it's set" })
      .exactOptional(),
    tradingCardSet: TradingCardSetHeaderSchema.exactOptional(),
    tradingCards: z
      .array(TradingCardBaseSchema)
      .meta({ description: 'Trading cards in this deck' })
      .exactOptional(),
  })
  .meta({ description: 'Full trading card deck, returned when queried using UID' })

export type TradingCardDeckFull = z.infer<typeof TradingCardDeckFullSchema>

export const TradingCardDeckBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    tradingCardDecks: z
      .array(TradingCardDeckBaseSchema)
      .meta({ description: 'List of trading card decks matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for trading card decks search' })

export type TradingCardDeckBaseResponse = z.infer<typeof TradingCardDeckBaseResponseSchema>

export const TradingCardDeckFullResponseSchema = z
  .object({ tradingCardDeck: TradingCardDeckFullSchema.exactOptional() })
  .meta({ description: 'Response object for single trading card deck query' })

export type TradingCardDeckFullResponse = z.infer<typeof TradingCardDeckFullResponseSchema>

export const TradingCardSetFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Trading card set unique ID' }),
    name: z.string().meta({ description: 'Trading card set name' }),
    releaseYear: z.int().meta({ description: 'Release year' }).exactOptional(),
    releaseMonth: z.int().meta({ description: 'Release month' }).exactOptional(),
    releaseDay: z.int().meta({ description: 'Release day' }).exactOptional(),
    cardsPerPack: z.int().meta({ description: 'Cards per deck' }).exactOptional(),
    packsPerBox: z.int().meta({ description: 'Packs per box' }).exactOptional(),
    boxesPerCase: z.int().meta({ description: 'Boxes per case' }).exactOptional(),
    productionRun: z.int().meta({ description: 'Production run' }).exactOptional(),
    productionRunUnit: ProductionRunUnitSchema.exactOptional(),
    cardWidth: z.number().meta({ description: 'Card width, in inches' }).exactOptional(),
    cardHeight: z.number().meta({ description: 'Card height, in inches' }).exactOptional(),
    manufacturers: z
      .array(CompanyBaseSchema)
      .meta({ description: 'Manufacturers' })
      .exactOptional(),
    tradingCardDecks: z
      .array(TradingCardDeckBaseSchema)
      .meta({ description: 'Trading card decks in this set' })
      .exactOptional(),
    tradingCards: z
      .array(TradingCardBaseSchema)
      .meta({ description: 'Trading cards in this set' })
      .exactOptional(),
    countriesOfOrigin: z
      .array(CountrySchema)
      .meta({ description: 'Countries of origin' })
      .exactOptional(),
  })
  .meta({ description: 'Full trading card set, returned when queried using UID' })

export type TradingCardSetFull = z.infer<typeof TradingCardSetFullSchema>

export const TradingCardSetBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    tradingCardSets: z
      .array(TradingCardSetBaseSchema)
      .meta({ description: 'List of trading card sets matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for trading card sets search' })

export type TradingCardSetBaseResponse = z.infer<typeof TradingCardSetBaseResponseSchema>

export const TradingCardSetFullResponseSchema = z
  .object({ tradingCardSet: TradingCardSetFullSchema.exactOptional() })
  .meta({ description: 'Response object for single trading card set query' })

export type TradingCardSetFullResponse = z.infer<typeof TradingCardSetFullResponseSchema>

export const VideoGameHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Video game unique ID' }),
    title: z.string().meta({ description: 'Video game title' }),
  })
  .meta({ description: 'Header video game, embedded in other objects' })

export type VideoGameHeader = z.infer<typeof VideoGameHeaderSchema>

export const VideoGameBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Video game unique ID' }),
    title: z.string().meta({ description: 'Video game title' }),
    releaseDate: z.iso.date().meta({ description: 'Release date' }).exactOptional(),
    stardateFrom: z
      .float32()
      .meta({ description: 'Starting stardate of video game story' })
      .exactOptional(),
    stardateTo: z
      .float32()
      .meta({ description: 'Ending stardate of video game story' })
      .exactOptional(),
    yearFrom: z.int().meta({ description: 'Starting year of video game story' }).exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of video game story' }).exactOptional(),
    systemRequirements: z.string().meta({ description: 'System requirements' }).exactOptional(),
  })
  .meta({ description: 'Base video game, returned in search results' })

export type VideoGameBase = z.infer<typeof VideoGameBaseSchema>

export const VideoGameFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Video game unique ID' }),
    title: z.string().meta({ description: 'Video game title' }),
    releaseDate: z.iso.date().meta({ description: 'Release date' }).exactOptional(),
    stardateFrom: z
      .float32()
      .meta({ description: 'Starting stardate of video game story' })
      .exactOptional(),
    stardateTo: z
      .float32()
      .meta({ description: 'Ending stardate of video game story' })
      .exactOptional(),
    yearFrom: z.int().meta({ description: 'Starting year of video game story' }).exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of video game story' }).exactOptional(),
    systemRequirements: z.string().meta({ description: 'System requirements' }).exactOptional(),
    publishers: z.array(CompanyBaseSchema).meta({ description: 'Publishers' }).exactOptional(),
    developers: z.array(CompanyBaseSchema).meta({ description: 'Developers' }).exactOptional(),
    platforms: z.array(PlatformSchema).meta({ description: 'Platforms' }).exactOptional(),
    genres: z.array(GenreSchema).meta({ description: 'Genres' }).exactOptional(),
    ratings: z.array(ContentRatingSchema).meta({ description: 'Ratings' }).exactOptional(),
    references: z.array(ReferenceSchema).meta({ description: 'References' }).exactOptional(),
  })
  .meta({ description: 'Full video game, returned when queried using UID' })

export type VideoGameFull = z.infer<typeof VideoGameFullSchema>

export const VideoGameBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    videoGames: z
      .array(VideoGameBaseSchema)
      .meta({ description: 'List of video games matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for video games search' })

export type VideoGameBaseResponse = z.infer<typeof VideoGameBaseResponseSchema>

export const VideoGameFullResponseSchema = z
  .object({ videoGame: VideoGameFullSchema.exactOptional() })
  .meta({ description: 'Response object for single video game query' })

export type VideoGameFullResponse = z.infer<typeof VideoGameFullResponseSchema>

export const VideoReleaseHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Video release unique ID' }),
    title: z.string().meta({ description: 'Video release title' }),
  })
  .meta({ description: 'Header video release, embedded in other objects' })

export type VideoReleaseHeader = z.infer<typeof VideoReleaseHeaderSchema>

export const VideoReleaseFormatSchema = z
  .enum([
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
  ])
  .meta({ description: 'Video release format' })

export type VideoReleaseFormat = z.infer<typeof VideoReleaseFormatSchema>

export const VideoReleaseBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Video release unique ID' }),
    title: z.string().meta({ description: 'Video release title' }),
    series: SeriesHeaderSchema.exactOptional(),
    season: SeasonHeaderSchema.exactOptional(),
    format: VideoReleaseFormatSchema.exactOptional(),
    numberOfEpisodes: z.int().meta({ description: 'Number of episodes' }).exactOptional(),
    numberOfFeatureLengthEpisodes: z
      .int()
      .meta({ description: 'Number of feature-length episodes' })
      .exactOptional(),
    numberOfDataCarriers: z
      .int()
      .meta({ description: 'Number of data carriers (like DVD, VCD, VHS etc.)' })
      .exactOptional(),
    runTime: z.int().meta({ description: 'Run time, in minutes' }).exactOptional(),
    yearFrom: z.int().meta({ description: 'Starting year of video release story' }).exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of video release story' }).exactOptional(),
    regionFreeReleaseDate: z.iso
      .date()
      .meta({ description: 'Region free release date' })
      .exactOptional(),
    region1AReleaseDate: z.iso
      .date()
      .meta({ description: 'Region 1/A release date' })
      .exactOptional(),
    region1SlimlineReleaseDate: z.iso
      .date()
      .meta({ description: 'Region 1 slimline release date' })
      .exactOptional(),
    region2BReleaseDate: z.iso
      .date()
      .meta({ description: 'Region 2/B release date' })
      .exactOptional(),
    region2SlimlineReleaseDate: z.iso
      .date()
      .meta({ description: 'Region 2 slimline release date' })
      .exactOptional(),
    region4AReleaseDate: z.iso
      .date()
      .meta({ description: 'Region 4 release date' })
      .exactOptional(),
    region4SlimlineReleaseDate: z.iso
      .date()
      .meta({ description: 'Region 4 slimline release date' })
      .exactOptional(),
    amazonDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on Amazon.com' })
      .exactOptional(),
    dailymotionDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on Dailymotion' })
      .exactOptional(),
    googlePlayDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on Google Play' })
      .exactOptional(),
    iTunesDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on iTunes' })
      .exactOptional(),
    ultraVioletDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on UltraViolet' })
      .exactOptional(),
    vimeoDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on Vimeo' })
      .exactOptional(),
    vuduDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on VUDU' })
      .exactOptional(),
    xboxSmartGlassDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on Xbox SmartGlass' })
      .exactOptional(),
    youTubeDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on YouTube' })
      .exactOptional(),
    netflixDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on Netflix' })
      .exactOptional(),
  })
  .meta({ description: 'Base video release, returned in search results' })

export type VideoReleaseBase = z.infer<typeof VideoReleaseBaseSchema>

export const VideoReleaseFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Video release unique ID' }),
    title: z.string().meta({ description: 'Video release title' }),
    series: SeriesBaseSchema.exactOptional(),
    season: SeasonBaseSchema.exactOptional(),
    format: VideoReleaseFormatSchema.exactOptional(),
    numberOfEpisodes: z.int().meta({ description: 'Number of episodes' }).exactOptional(),
    numberOfFeatureLengthEpisodes: z
      .int()
      .meta({ description: 'Number of feature-length episodes' })
      .exactOptional(),
    numberOfDataCarriers: z
      .int()
      .meta({ description: 'Number of data carriers (like DVD, VCD, VHS etc.)' })
      .exactOptional(),
    runTime: z.int().meta({ description: 'Run time, in minutes' }).exactOptional(),
    yearFrom: z.int().meta({ description: 'Starting year of video release story' }).exactOptional(),
    yearTo: z.int().meta({ description: 'Ending year of video release story' }).exactOptional(),
    regionFreeReleaseDate: z.iso
      .date()
      .meta({ description: 'Region free release date' })
      .exactOptional(),
    region1AReleaseDate: z.iso
      .date()
      .meta({ description: 'Region 1/A release date' })
      .exactOptional(),
    region1SlimlineReleaseDate: z.iso
      .date()
      .meta({ description: 'Region 1 slimline release date' })
      .exactOptional(),
    region2BReleaseDate: z.iso
      .date()
      .meta({ description: 'Region 2/B release date' })
      .exactOptional(),
    region2SlimlineReleaseDate: z.iso
      .date()
      .meta({ description: 'Region 2 slimline release date' })
      .exactOptional(),
    region4AReleaseDate: z.iso
      .date()
      .meta({ description: 'Region 4 release date' })
      .exactOptional(),
    region4SlimlineReleaseDate: z.iso
      .date()
      .meta({ description: 'Region 4 slimline release date' })
      .exactOptional(),
    amazonDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on Amazon.com' })
      .exactOptional(),
    dailymotionDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on Dailymotion' })
      .exactOptional(),
    googlePlayDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on Google Play' })
      .exactOptional(),
    iTunesDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on iTunes' })
      .exactOptional(),
    ultraVioletDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on UltraViolet' })
      .exactOptional(),
    vimeoDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on Vimeo' })
      .exactOptional(),
    vuduDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on VUDU' })
      .exactOptional(),
    xboxSmartGlassDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on Xbox SmartGlass' })
      .exactOptional(),
    youTubeDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on YouTube' })
      .exactOptional(),
    netflixDigitalRelease: z
      .boolean()
      .meta({ description: 'Whether this video has been release on Netflix' })
      .exactOptional(),
    references: z.array(ReferenceSchema).meta({ description: 'References' }).exactOptional(),
    ratings: z.array(ContentRatingSchema).meta({ description: 'Ratings' }).exactOptional(),
    languages: z
      .array(ContentLanguageSchema)
      .meta({ description: 'Languages of audio track' })
      .exactOptional(),
    languagesSubtitles: z
      .array(ContentLanguageSchema)
      .meta({ description: 'Languages of subtitles' })
      .exactOptional(),
    languagesDubbed: z
      .array(ContentLanguageSchema)
      .meta({ description: 'Languages that are available with dubbing' })
      .exactOptional(),
  })
  .meta({ description: 'Full video release, returned when queried using UID' })

export type VideoReleaseFull = z.infer<typeof VideoReleaseFullSchema>

export const VideoReleaseBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    videoReleases: z
      .array(VideoReleaseBaseSchema)
      .meta({ description: 'List of video releases matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for video releases search' })

export type VideoReleaseBaseResponse = z.infer<typeof VideoReleaseBaseResponseSchema>

export const VideoReleaseFullResponseSchema = z
  .object({ videoRelease: VideoReleaseFullSchema.exactOptional() })
  .meta({ description: 'Response object for single video release query' })

export type VideoReleaseFullResponse = z.infer<typeof VideoReleaseFullResponseSchema>

export const WeaponHeaderSchema = z
  .object({
    uid: z.string().meta({ description: 'Weapon unique ID' }),
    name: z.string().meta({ description: 'Weapon name' }),
  })
  .meta({ description: 'Header weapon, embedded in other objects' })

export type WeaponHeader = z.infer<typeof WeaponHeaderSchema>

export const WeaponBaseSchema = z
  .object({
    uid: z.string().meta({ description: 'Weapon unique ID' }),
    name: z.string().meta({ description: 'Weapon name' }),
    handHeldWeapon: z
      .boolean()
      .meta({ description: "Whether it's hand-help weapon" })
      .exactOptional(),
    laserTechnology: z
      .boolean()
      .meta({ description: "Whether it's a laser technology" })
      .exactOptional(),
    plasmaTechnology: z
      .boolean()
      .meta({ description: "Whether it's a plasma technology" })
      .exactOptional(),
    photonicTechnology: z
      .boolean()
      .meta({ description: "Whether it's a photonic technology" })
      .exactOptional(),
    phaserTechnology: z
      .boolean()
      .meta({ description: "Whether it's a phaser technology" })
      .exactOptional(),
    mirror: z
      .boolean()
      .meta({ description: 'Whether this weapon is from mirror universe' })
      .exactOptional(),
    alternateReality: z
      .boolean()
      .meta({ description: 'Whether this weapon is from alternate reality' })
      .exactOptional(),
  })
  .meta({ description: 'Base weapon, returned in search results' })

export type WeaponBase = z.infer<typeof WeaponBaseSchema>

export const WeaponFullSchema = z
  .object({
    uid: z.string().meta({ description: 'Weapon unique ID' }),
    name: z.string().meta({ description: 'Weapon name' }),
    handHeldWeapon: z
      .boolean()
      .meta({ description: "Whether it's a hand-help weapon" })
      .exactOptional(),
    laserTechnology: z
      .boolean()
      .meta({ description: "Whether it's a laser technology" })
      .exactOptional(),
    plasmaTechnology: z
      .boolean()
      .meta({ description: "Whether it's a plasma technology" })
      .exactOptional(),
    photonicTechnology: z
      .boolean()
      .meta({ description: "Whether it's a photonic technology" })
      .exactOptional(),
    phaserTechnology: z
      .boolean()
      .meta({ description: "Whether it's a phaser technology" })
      .exactOptional(),
    mirror: z
      .boolean()
      .meta({ description: 'Whether this weapon is from mirror universe' })
      .exactOptional(),
    alternateReality: z
      .boolean()
      .meta({ description: 'Whether this weapon is from alternate reality' })
      .exactOptional(),
  })
  .meta({ description: 'Full weapon, returned when queried using UID' })

export type WeaponFull = z.infer<typeof WeaponFullSchema>

export const WeaponBaseResponseSchema = z
  .object({
    page: ResponsePageSchema.exactOptional(),
    sort: ResponseSortSchema.exactOptional(),
    weapons: z
      .array(WeaponBaseSchema)
      .meta({ description: 'List of weapons matching given criteria' })
      .exactOptional(),
  })
  .meta({ description: 'Response object for weapons search' })

export type WeaponBaseResponse = z.infer<typeof WeaponBaseResponseSchema>

export const WeaponFullResponseSchema = z
  .object({ weapon: WeaponFullSchema.exactOptional() })
  .meta({ description: 'Response object for single weapon query' })

export type WeaponFullResponse = z.infer<typeof WeaponFullResponseSchema>

export const getAnimalHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: AnimalFullResponseSchema,
})

export const getAnimalSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: AnimalBaseResponseSchema,
})

export const postAnimalSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Animal name' }).exactOptional(),
    earthAnimal: z
      .stringbool()
      .meta({ description: 'Whether it should be an earth animal' })
      .exactOptional(),
    earthInsect: z
      .stringbool()
      .meta({ description: 'Whether it should be an earth insect' })
      .exactOptional(),
    avian: z.stringbool().meta({ description: 'Whether it should be an avian' }).exactOptional(),
    canine: z.stringbool().meta({ description: 'Whether it should be a canine' }).exactOptional(),
    feline: z.stringbool().meta({ description: 'Whether it should be a feline' }).exactOptional(),
  }),
  response: AnimalBaseResponseSchema,
})

export const getAstronomicalObjectHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: AstronomicalObjectFullResponseSchema,
})

export const getAstronomicalObjectSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: AstronomicalObjectBaseResponseSchema,
})

export const postAstronomicalObjectSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Astronomical object name' }).exactOptional(),
    astronomicalObjectType: z
      .string()
      .meta({ description: 'Type of astronomical object' })
      .exactOptional(),
    locationUid: z
      .string()
      .meta({ description: 'Unique ID of astronomical object containing objects being searched' })
      .exactOptional(),
  }),
  response: AstronomicalObjectBaseResponseSchema,
})

export const getBookHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: BookFullResponseSchema,
})

export const getBookSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: BookBaseResponseSchema,
})

export const postBookSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    title: z.string().meta({ description: 'Book title' }).exactOptional(),
    publishedYearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year the book was published' })
      .exactOptional(),
    publishedYearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year the book was published' })
      .exactOptional(),
    numberOfPagesFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal number of pages' })
      .exactOptional(),
    numberOfPagesTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Maximal number of pages' })
      .exactOptional(),
    stardateFrom: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .meta({ description: 'Starting stardate of book story' })
      .exactOptional(),
    stardateTo: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .meta({ description: 'Ending stardate of book story' })
      .exactOptional(),
    yearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year of book story' })
      .exactOptional(),
    yearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year of book story' })
      .exactOptional(),
    novel: z.stringbool().meta({ description: 'Whether it should be a novel' }).exactOptional(),
    referenceBook: z
      .stringbool()
      .meta({ description: 'Whether it should be a reference book' })
      .exactOptional(),
    biographyBook: z
      .stringbool()
      .meta({ description: 'Whether it should be a biography book' })
      .exactOptional(),
    rolePlayingBook: z
      .stringbool()
      .meta({ description: 'Whether it should be a role playing book' })
      .exactOptional(),
    eBook: z.stringbool().meta({ description: 'Whether it should be an e-book' }).exactOptional(),
    anthology: z
      .stringbool()
      .meta({ description: 'Whether it should be an anthology' })
      .exactOptional(),
    novelization: z
      .stringbool()
      .meta({ description: 'Whether it should be novelization' })
      .exactOptional(),
    audiobook: z
      .stringbool()
      .meta({ description: 'Whether it should be an audiobook' })
      .exactOptional(),
    audiobookAbridged: z
      .stringbool()
      .meta({ description: 'Whether it should be an audiobook, abridged' })
      .exactOptional(),
    audiobookPublishedYearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year the audiobook was published' })
      .exactOptional(),
    audiobookPublishedYearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year the audiobook was published' })
      .exactOptional(),
    audiobookRunTimeFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal audiobook run time, in minutes' })
      .exactOptional(),
    audiobookRunTimeTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Maximal audiobook run time, in minutes' })
      .exactOptional(),
  }),
  response: BookBaseResponseSchema,
})

export const getBookCollectionHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: BookCollectionFullResponseSchema,
})

export const getBookCollectionSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: BookCollectionBaseResponseSchema,
})

export const postBookCollectionSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    title: z.string().meta({ description: 'Book collection title' }).exactOptional(),
    publishedYearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year the book collection was published' })
      .exactOptional(),
    publishedYearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year the book collection was published' })
      .exactOptional(),
    numberOfPagesFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal number of pages' })
      .exactOptional(),
    numberOfPagesTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Maximal number of pages' })
      .exactOptional(),
    stardateFrom: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .meta({ description: 'Starting stardate of book collection stories' })
      .exactOptional(),
    stardateTo: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .meta({ description: 'Ending stardate of book collections stories' })
      .exactOptional(),
    yearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year of book collection stories' })
      .exactOptional(),
    yearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year of book collections stories' })
      .exactOptional(),
  }),
  response: BookCollectionBaseResponseSchema,
})

export const getBookSeriesHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: BookSeriesFullResponseSchema,
})

export const getBookSeriesSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: BookSeriesBaseResponseSchema,
})

export const postBookSeriesSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    title: z.string().meta({ description: 'Book series title' }).exactOptional(),
    publishedYearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year the book series was published' })
      .exactOptional(),
    publishedYearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year the book series was published' })
      .exactOptional(),
    numberOfBooksFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal number of books' })
      .exactOptional(),
    numberOfBooksTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Maximal number of books' })
      .exactOptional(),
    yearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year of book series stories' })
      .exactOptional(),
    yearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year of book series stories' })
      .exactOptional(),
    miniseries: z
      .stringbool()
      .meta({ description: 'Whether it should be a miniseries' })
      .exactOptional(),
    eBookSeries: z
      .stringbool()
      .meta({ description: 'Whether it should be an e-book series' })
      .exactOptional(),
  }),
  response: BookSeriesBaseResponseSchema,
})

export const getCharacterHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: CharacterFullResponseSchema,
})

export const getCharacterSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: CharacterBaseResponseSchema,
})

export const postCharacterSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Character name' }).exactOptional(),
    gender: z.string().meta({ description: 'Character gender' }).exactOptional(),
    deceased: z
      .stringbool()
      .meta({ description: 'Whether it should be a deceased character' })
      .exactOptional(),
    hologram: z
      .stringbool()
      .meta({ description: 'Whether it should be a hologram' })
      .exactOptional(),
    fictionalCharacter: z
      .stringbool()
      .meta({
        description: 'Whether it should be a fictional character (from universe point of view)',
      })
      .exactOptional(),
    mirror: z
      .stringbool()
      .meta({ description: 'Whether it should be a mirror universe character' })
      .exactOptional(),
    alternateReality: z
      .stringbool()
      .meta({ description: 'Whether it should be a alternate reality character' })
      .exactOptional(),
  }),
  response: CharacterBaseResponseSchema,
})

export const getComicsHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: ComicsFullResponseSchema,
})

export const getComicsSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: ComicsBaseResponseSchema,
})

export const postComicsSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    title: z.string().meta({ description: 'Comics title' }).exactOptional(),
    publishedYearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year the comics was published' })
      .exactOptional(),
    publishedYearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year the comics was published' })
      .exactOptional(),
    numberOfPagesFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal number of pages' })
      .exactOptional(),
    numberOfPagesTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Maximal number of pages' })
      .exactOptional(),
    stardateFrom: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .meta({ description: 'Starting stardate of comics story' })
      .exactOptional(),
    stardateTo: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .meta({ description: 'Ending stardate of comics story' })
      .exactOptional(),
    yearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year of comics story' })
      .exactOptional(),
    yearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year of comics story' })
      .exactOptional(),
    photonovel: z
      .stringbool()
      .meta({ description: 'Whether it should be a photonovel' })
      .exactOptional(),
    adaptation: z
      .stringbool()
      .meta({ description: 'Whether it should be an adaptation of an episode or a movie' })
      .exactOptional(),
  }),
  response: ComicsBaseResponseSchema,
})

export const getComicCollectionHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: ComicCollectionFullResponseSchema,
})

export const getComicCollectionSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: ComicCollectionBaseResponseSchema,
})

export const postComicCollectionSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    title: z.string().meta({ description: 'Comic collection title' }).exactOptional(),
    publishedYearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year the comic collection was published' })
      .exactOptional(),
    publishedYearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year the comic collection was published' })
      .exactOptional(),
    numberOfPagesFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal number of pages' })
      .exactOptional(),
    numberOfPagesTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Maximal number of pages' })
      .exactOptional(),
    stardateFrom: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .meta({ description: 'Starting stardate of comic collection stories' })
      .exactOptional(),
    stardateTo: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .meta({ description: 'Ending stardate of comic collections stories' })
      .exactOptional(),
    yearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year of comic collection stories' })
      .exactOptional(),
    yearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year of comic collections stories' })
      .exactOptional(),
    photonovel: z
      .stringbool()
      .meta({ description: 'Whether it should be an photonovel collection' })
      .exactOptional(),
  }),
  response: ComicCollectionBaseResponseSchema,
})

export const getComicSeriesHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: ComicSeriesFullResponseSchema,
})

export const getComicSeriesSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: ComicSeriesBaseResponseSchema,
})

export const postComicSeriesSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    title: z.string().meta({ description: 'Comic series title' }).exactOptional(),
    publishedYearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year the comic series was published' })
      .exactOptional(),
    publishedYearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year the comic series was published' })
      .exactOptional(),
    numberOfIssuesFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal number of issues' })
      .exactOptional(),
    numberOfIssuesTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Maximal number of issues' })
      .exactOptional(),
    stardateFrom: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .meta({ description: 'Starting stardate of comic series stories' })
      .exactOptional(),
    stardateTo: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .meta({ description: 'Starting stardate of comic series stories' })
      .exactOptional(),
    yearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year of comic series stories' })
      .exactOptional(),
    yearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year of comic series stories' })
      .exactOptional(),
    miniseries: z
      .stringbool()
      .meta({ description: 'Whether it should be a miniseries' })
      .exactOptional(),
    photonovelSeries: z
      .stringbool()
      .meta({ description: 'Whether it should be photonovel series' })
      .exactOptional(),
  }),
  response: ComicSeriesBaseResponseSchema,
})

export const getComicStripHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: ComicStripFullResponseSchema,
})

export const getComicStripSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: ComicStripBaseResponseSchema,
})

export const postComicStripSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    title: z.string().meta({ description: 'Comic strip title' }).exactOptional(),
    publishedYearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year the comic strip was published' })
      .exactOptional(),
    publishedYearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year the comic strip was published' })
      .exactOptional(),
    numberOfPagesFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal number of pages' })
      .exactOptional(),
    numberOfPagesTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Maximal number of pages' })
      .exactOptional(),
    yearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year of comic strip story' })
      .exactOptional(),
    yearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year of comic strip story' })
      .exactOptional(),
  }),
  response: ComicStripBaseResponseSchema,
})

export const getCompanyHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: CompanyFullResponseSchema,
})

export const getCompanySearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: CompanyBaseResponseSchema,
})

export const postCompanySearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Company name' }).exactOptional(),
    broadcaster: z
      .stringbool()
      .meta({ description: 'Whether it should be a broadcaster' })
      .exactOptional(),
    collectibleCompany: z
      .stringbool()
      .meta({ description: 'Whether it should be a collectible company' })
      .exactOptional(),
    conglomerate: z
      .stringbool()
      .meta({ description: 'Whether it should be a conglomerate' })
      .exactOptional(),
    digitalVisualEffectsCompany: z
      .stringbool()
      .meta({ description: 'Whether it should be a digital visual effects company' })
      .exactOptional(),
    distributor: z
      .stringbool()
      .meta({ description: 'Whether it should be a distributor' })
      .exactOptional(),
    gameCompany: z
      .stringbool()
      .meta({ description: 'Whether it should be a game company' })
      .exactOptional(),
    filmEquipmentCompany: z
      .stringbool()
      .meta({ description: 'Whether it should be a film equipment company' })
      .exactOptional(),
    makeUpEffectsStudio: z
      .stringbool()
      .meta({ description: 'Whether it should be a make-up effects studio' })
      .exactOptional(),
    mattePaintingCompany: z
      .stringbool()
      .meta({ description: 'Whether it should be a matte painting company' })
      .exactOptional(),
    modelAndMiniatureEffectsCompany: z
      .stringbool()
      .meta({ description: 'Whether it should be a model and miniature effects company' })
      .exactOptional(),
    postProductionCompany: z
      .stringbool()
      .meta({ description: 'Whether it should be a post-production company' })
      .exactOptional(),
    productionCompany: z
      .stringbool()
      .meta({ description: 'Whether it should be a production company' })
      .exactOptional(),
    propCompany: z
      .stringbool()
      .meta({ description: 'Whether it should be a prop company' })
      .exactOptional(),
    recordLabel: z
      .stringbool()
      .meta({ description: 'Whether it should be a record label' })
      .exactOptional(),
    specialEffectsCompany: z
      .stringbool()
      .meta({ description: 'Whether it should be a special effects company' })
      .exactOptional(),
    tvAndFilmProductionCompany: z
      .stringbool()
      .meta({ description: 'Whether it should be a TV and film production company' })
      .exactOptional(),
    videoGameCompany: z
      .stringbool()
      .meta({ description: 'Whether it should be a video game company' })
      .exactOptional(),
  }),
  response: CompanyBaseResponseSchema,
})

export const getConflictHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: ConflictFullResponseSchema,
})

export const getConflictSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: ConflictBaseResponseSchema,
})

export const postConflictSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Conflict name' }).exactOptional(),
    yearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year of the conflict' })
      .exactOptional(),
    yearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year of the conflict' })
      .exactOptional(),
    earthConflict: z
      .stringbool()
      .meta({ description: 'Whether it should be an Earth conflict' })
      .exactOptional(),
    federationWar: z
      .stringbool()
      .meta({ description: 'Whether this conflict should be a part of war involving Federation' })
      .exactOptional(),
    klingonWar: z
      .stringbool()
      .meta({ description: 'Whether this conflict should be a part of war involving the Klingons' })
      .exactOptional(),
    dominionWarBattle: z
      .stringbool()
      .meta({ description: 'Whether this conflict should be a Dominion war battle' })
      .exactOptional(),
    alternateReality: z
      .stringbool()
      .meta({ description: 'Whether this conflict should be from alternate reality' })
      .exactOptional(),
  }),
  response: ConflictBaseResponseSchema,
})

export const getElementHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: ElementFullResponseSchema,
})

export const getElementSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: ElementBaseResponseSchema,
})

export const postElementSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Element name' }).exactOptional(),
    symbol: z.string().meta({ description: 'Element symbol' }).exactOptional(),
    transuranium: z
      .stringbool()
      .meta({ description: 'Whether it should be a transuranium' })
      .exactOptional(),
    gammaSeries: z
      .stringbool()
      .meta({ description: 'Whether it should belong to Gamma series' })
      .exactOptional(),
    hypersonicSeries: z
      .stringbool()
      .meta({ description: 'Whether it should belong to Hypersonic series' })
      .exactOptional(),
    megaSeries: z
      .stringbool()
      .meta({ description: 'Whether it should belong to Mega series' })
      .exactOptional(),
    omegaSeries: z
      .stringbool()
      .meta({ description: 'Whether it should belong to Omega series' })
      .exactOptional(),
    transonicSeries: z
      .stringbool()
      .meta({ description: 'Whether it should belong to Transonic series' })
      .exactOptional(),
    worldSeries: z
      .stringbool()
      .meta({ description: 'Whether it should belong to World series' })
      .exactOptional(),
  }),
  response: ElementBaseResponseSchema,
})

export const getEpisodeHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: EpisodeFullResponseSchema,
})

export const getEpisodeSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: EpisodeBaseResponseSchema,
})

export const postEpisodeSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    title: z.string().meta({ description: 'Episode title' }).exactOptional(),
    seasonNumberFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal season number' })
      .exactOptional(),
    seasonNumberTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Maximal season number' })
      .exactOptional(),
    episodeNumberFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal episode number in season' })
      .exactOptional(),
    episodeNumberTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Maximal episode number in season' })
      .exactOptional(),
    productionSerialNumber: z
      .string()
      .meta({ description: 'Production serial number' })
      .exactOptional(),
    featureLength: z
      .stringbool()
      .meta({ description: 'Whether it should be a feature length episode' })
      .exactOptional(),
    stardateFrom: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .meta({ description: 'Starting stardate of episode story' })
      .exactOptional(),
    stardateTo: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .meta({ description: 'Ending stardate of episode story' })
      .exactOptional(),
    yearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year of episode story' })
      .exactOptional(),
    yearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year of episode story' })
      .exactOptional(),
    usAirDateFrom: z.iso
      .date()
      .meta({ description: 'Minimal date the episode was first aired in the United States' })
      .exactOptional(),
    usAirDateTo: z.iso
      .date()
      .meta({ description: 'Maximal date the episode was first aired in the United States' })
      .exactOptional(),
    finalScriptDateFrom: z.iso
      .date()
      .meta({ description: 'Minimal date the episode script was completed' })
      .exactOptional(),
    finalScriptDateTo: z.iso
      .date()
      .meta({ description: 'Maximal date the episode script was completed' })
      .exactOptional(),
  }),
  response: EpisodeBaseResponseSchema,
})

export const getFoodHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: FoodFullResponseSchema,
})

export const getFoodSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: FoodBaseResponseSchema,
})

export const postFoodSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Food name' }).exactOptional(),
    earthlyOrigin: z
      .stringbool()
      .meta({ description: 'Whether it should be of earthly origin' })
      .exactOptional(),
    dessert: z.stringbool().meta({ description: 'Whether it should be a dessert' }).exactOptional(),
    fruit: z.stringbool().meta({ description: 'Whether it should be a fruit' }).exactOptional(),
    herbOrSpice: z
      .stringbool()
      .meta({ description: 'Whether it should be an herb or a spice' })
      .exactOptional(),
    sauce: z.stringbool().meta({ description: 'Whether it should be a sauce' }).exactOptional(),
    soup: z.stringbool().meta({ description: 'Whether it should be a soup' }).exactOptional(),
    beverage: z
      .stringbool()
      .meta({ description: 'Whether it should be a beverage' })
      .exactOptional(),
    alcoholicBeverage: z
      .stringbool()
      .meta({ description: 'Whether it should be an alcoholic beverage' })
      .exactOptional(),
    juice: z.stringbool().meta({ description: 'Whether it should be a juice' }).exactOptional(),
    tea: z.stringbool().meta({ description: 'Whether it should be a tea' }).exactOptional(),
  }),
  response: FoodBaseResponseSchema,
})

export const getLiteratureHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: LiteratureFullResponseSchema,
})

export const getLiteratureSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: LiteratureBaseResponseSchema,
})

export const postLiteratureSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    title: z.string().meta({ description: 'Literature title' }).exactOptional(),
    earthlyOrigin: z
      .stringbool()
      .meta({ description: 'Whether it should be of earthly origin' })
      .exactOptional(),
    shakespeareanWork: z
      .stringbool()
      .meta({ description: 'Whether it should be a Shakespearean work' })
      .exactOptional(),
    report: z.stringbool().meta({ description: 'Whether it should be a report' }).exactOptional(),
    scientificLiterature: z
      .stringbool()
      .meta({ description: 'Whether it should be a scientific literature' })
      .exactOptional(),
    technicalManual: z
      .stringbool()
      .meta({ description: 'Whether it should be a technical manual' })
      .exactOptional(),
    religiousLiterature: z
      .stringbool()
      .meta({ description: 'Whether it should be a religious literature' })
      .exactOptional(),
  }),
  response: LiteratureBaseResponseSchema,
})

export const getLocationHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: LocationFullResponseSchema,
})

export const getLocationSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: LocationBaseResponseSchema,
})

export const postLocationSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Location name' }).exactOptional(),
    earthlyLocation: z
      .stringbool()
      .meta({ description: 'Whether it should be an earthly location' })
      .exactOptional(),
    fictionalLocation: z
      .stringbool()
      .meta({ description: 'Whether it should be a fictional location' })
      .exactOptional(),
    religiousLocation: z
      .stringbool()
      .meta({ description: 'Whether it should be a religious location' })
      .exactOptional(),
    geographicalLocation: z
      .stringbool()
      .meta({ description: 'Whether it should be a geographical location' })
      .exactOptional(),
    bodyOfWater: z
      .stringbool()
      .meta({ description: 'Whether it should be a body of water' })
      .exactOptional(),
    country: z.stringbool().meta({ description: 'Whether it should be a country' }).exactOptional(),
    subnationalEntity: z
      .stringbool()
      .meta({ description: 'Whether it should be a subnational entity' })
      .exactOptional(),
    settlement: z
      .stringbool()
      .meta({ description: 'Whether it should be a settlement' })
      .exactOptional(),
    usSettlement: z
      .stringbool()
      .meta({ description: 'Whether it should be a US settlement' })
      .exactOptional(),
    bajoranSettlement: z
      .stringbool()
      .meta({ description: 'Whether it should be a Bajoran settlement' })
      .exactOptional(),
    colony: z.stringbool().meta({ description: 'Whether it should be a colony' }).exactOptional(),
    landform: z
      .stringbool()
      .meta({ description: 'Whether it should be a landform' })
      .exactOptional(),
    landmark: z
      .stringbool()
      .meta({ description: 'Whether it should be a landmark' })
      .exactOptional(),
    road: z.stringbool().meta({ description: 'Whether it should be a road' }).exactOptional(),
    structure: z
      .stringbool()
      .meta({ description: 'Whether it should be a structure' })
      .exactOptional(),
    shipyard: z
      .stringbool()
      .meta({ description: 'Whether it should be a shipyard' })
      .exactOptional(),
    buildingInterior: z
      .stringbool()
      .meta({ description: 'Whether it should be a building interior' })
      .exactOptional(),
    establishment: z
      .stringbool()
      .meta({ description: 'Whether it should be a establishment' })
      .exactOptional(),
    medicalEstablishment: z
      .stringbool()
      .meta({ description: 'Whether it should be a medical establishment' })
      .exactOptional(),
    ds9Establishment: z
      .stringbool()
      .meta({ description: 'Whether it should be a DS9 establishment' })
      .exactOptional(),
    school: z.stringbool().meta({ description: 'Whether it should be a school' }).exactOptional(),
    mirror: z
      .stringbool()
      .meta({ description: 'Whether this location should be from mirror universe' })
      .exactOptional(),
    alternateReality: z
      .stringbool()
      .meta({ description: 'Whether this location should be from alternate reality' })
      .exactOptional(),
  }),
  response: LocationBaseResponseSchema,
})

export const getMagazineHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: MagazineFullResponseSchema,
})

export const getMagazineSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: MagazineBaseResponseSchema,
})

export const postMagazineSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    title: z.string().meta({ description: 'Magazine title' }).exactOptional(),
    publishedYearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year the magazine was published' })
      .exactOptional(),
    publishedYearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year the magazine was published' })
      .exactOptional(),
    numberOfPagesFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal number of pages' })
      .exactOptional(),
    numberOfPagesTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Maximal number of pages' })
      .exactOptional(),
  }),
  response: MagazineBaseResponseSchema,
})

export const getMagazineSeriesHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: MagazineSeriesFullResponseSchema,
})

export const getMagazineSeriesSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: MagazineSeriesBaseResponseSchema,
})

export const postMagazineSeriesSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    title: z.string().meta({ description: 'Magazine series title' }).exactOptional(),
    publishedYearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year the magazine series was published' })
      .exactOptional(),
    publishedYearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year the magazine series was published' })
      .exactOptional(),
    numberOfIssuesFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal number of issues' })
      .exactOptional(),
    numberOfIssuesTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Maximal number of issues' })
      .exactOptional(),
  }),
  response: MagazineSeriesBaseResponseSchema,
})

export const getMaterialHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: MaterialFullResponseSchema,
})

export const getMaterialSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: MaterialBaseResponseSchema,
})

export const postMaterialSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Material name' }).exactOptional(),
    chemicalCompound: z
      .stringbool()
      .meta({ description: 'Whether it should be a chemical compound' })
      .exactOptional(),
    biochemicalCompound: z
      .stringbool()
      .meta({ description: 'Whether it should be a biochemical compound' })
      .exactOptional(),
    drug: z.stringbool().meta({ description: 'Whether it should be a drug' }).exactOptional(),
    poisonousSubstance: z
      .stringbool()
      .meta({ description: 'Whether it should be a poisonous substance' })
      .exactOptional(),
    explosive: z
      .stringbool()
      .meta({ description: 'Whether it should be an explosive' })
      .exactOptional(),
    gemstone: z
      .stringbool()
      .meta({ description: 'Whether it should be a gemstone' })
      .exactOptional(),
    alloyOrComposite: z
      .stringbool()
      .meta({ description: 'Whether it should be an alloy or a composite' })
      .exactOptional(),
    fuel: z.stringbool().meta({ description: 'Whether it should be a fuel' }).exactOptional(),
    mineral: z.stringbool().meta({ description: 'Whether it should be a mineral' }).exactOptional(),
    preciousMaterial: z
      .stringbool()
      .meta({ description: 'Whether it should be a precious material' })
      .exactOptional(),
  }),
  response: MaterialBaseResponseSchema,
})

export const getMedicalConditionHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: MedicalConditionFullResponseSchema,
})

export const getMedicalConditionSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: MedicalConditionBaseResponseSchema,
})

export const postMedicalConditionSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Medical condition name' }).exactOptional(),
    psychologicalCondition: z
      .stringbool()
      .meta({ description: 'Whether it should be a psychological condition' })
      .exactOptional(),
  }),
  response: MedicalConditionBaseResponseSchema,
})

export const getMovieHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: MovieFullResponseSchema,
})

export const getMovieSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: MovieBaseResponseSchema,
})

export const postMovieSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    title: z.string().meta({ description: 'Movie title' }).exactOptional(),
    stardateFrom: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .meta({ description: 'Starting stardate of movie story' })
      .exactOptional(),
    stardateTo: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .meta({ description: 'Ending stardate of movie story' })
      .exactOptional(),
    yearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year of movie story' })
      .exactOptional(),
    yearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year of movie story' })
      .exactOptional(),
    usReleaseDateFrom: z.iso
      .date()
      .meta({ description: 'Minimal date the movie was first released in the United States' })
      .exactOptional(),
    usReleaseDateTo: z.iso
      .date()
      .meta({ description: 'Maximal date the movie was first released in the United States' })
      .exactOptional(),
  }),
  response: MovieBaseResponseSchema,
})

export const getOccupationHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: OccupationFullResponseSchema,
})

export const getOccupationSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: OccupationBaseResponseSchema,
})

export const postOccupationSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Occupation name' }).exactOptional(),
    legalOccupation: z
      .stringbool()
      .meta({ description: 'Whether it should be a legal occupation' })
      .exactOptional(),
    medicalOccupation: z
      .stringbool()
      .meta({ description: 'Whether it should be a medical occupation' })
      .exactOptional(),
    scientificOccupation: z
      .stringbool()
      .meta({ description: 'Whether it should be a scientific occupation' })
      .exactOptional(),
  }),
  response: OccupationBaseResponseSchema,
})

export const getOrganizationHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: OrganizationFullResponseSchema,
})

export const getOrganizationSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: OrganizationBaseResponseSchema,
})

export const postOrganizationSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Organization name' }).exactOptional(),
    government: z
      .stringbool()
      .meta({ description: 'Whether it should be a government' })
      .exactOptional(),
    intergovernmentalOrganization: z
      .stringbool()
      .meta({ description: 'Whether it should be an intergovernmental organization' })
      .exactOptional(),
    researchOrganization: z
      .stringbool()
      .meta({ description: 'Whether it should be a research organization' })
      .exactOptional(),
    sportOrganization: z
      .stringbool()
      .meta({ description: 'Whether it should be a sport organization' })
      .exactOptional(),
    medicalOrganization: z
      .stringbool()
      .meta({ description: 'Whether it should be a medical organization' })
      .exactOptional(),
    militaryOrganization: z
      .stringbool()
      .meta({ description: 'Whether it should be a military organization' })
      .exactOptional(),
    militaryUnit: z
      .stringbool()
      .meta({ description: 'Whether it should be a military unit' })
      .exactOptional(),
    governmentAgency: z
      .stringbool()
      .meta({ description: 'Whether it should be a government agency' })
      .exactOptional(),
    lawEnforcementAgency: z
      .stringbool()
      .meta({ description: 'Whether it should be a law enforcement agency' })
      .exactOptional(),
    prisonOrPenalColony: z
      .stringbool()
      .meta({ description: 'Whether it should be a prison or penal colony' })
      .exactOptional(),
    mirror: z
      .stringbool()
      .meta({ description: 'Whether this organization should be from mirror universe' })
      .exactOptional(),
    alternateReality: z
      .stringbool()
      .meta({ description: 'Whether this organization should be from alternate reality' })
      .exactOptional(),
  }),
  response: OrganizationBaseResponseSchema,
})

export const getPerformerHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: PerformerFullResponseSchema,
})

export const getPerformerSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: PerformerBaseResponseSchema,
})

export const postPerformerSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Performer name' }).exactOptional(),
    birthName: z.string().meta({ description: 'Performer birth name' }).exactOptional(),
    gender: z.string().meta({ description: 'Performer gender' }).exactOptional(),
    dateOfBirthFrom: z.iso
      .date()
      .meta({ description: 'Minimal date the performer was born' })
      .exactOptional(),
    dateOfBirthTo: z.iso
      .date()
      .meta({ description: 'Maximal date the performer was born' })
      .exactOptional(),
    placeOfBirth: z.string().meta({ description: 'Place the performer was born' }).exactOptional(),
    dateOfDeathFrom: z.iso
      .date()
      .meta({ description: 'Minimal date the performer died' })
      .exactOptional(),
    dateOfDeathTo: z.iso
      .date()
      .meta({ description: 'Maximal date the performer died' })
      .exactOptional(),
    placeOfDeath: z.string().meta({ description: 'Place the performer died' }).exactOptional(),
    animalPerformer: z
      .stringbool()
      .meta({ description: 'Whether it should be an animal performer' })
      .exactOptional(),
    disPerformer: z
      .stringbool()
      .meta({
        description: 'Whether it should be a performer that appeared in Star Trek: Discovery',
      })
      .exactOptional(),
    ds9Performer: z
      .stringbool()
      .meta({
        description: 'Whether it should be a performer that appeared in Star Trek: Deep Space Nine',
      })
      .exactOptional(),
    entPerformer: z
      .stringbool()
      .meta({
        description: 'Whether it should be a performer that appeared in Star Trek: Enterprise',
      })
      .exactOptional(),
    filmPerformer: z
      .stringbool()
      .meta({ description: 'Whether it should be a performer that appeared in a Star Trek movie' })
      .exactOptional(),
    standInPerformer: z
      .stringbool()
      .meta({ description: 'Whether it should be a stand-in performer' })
      .exactOptional(),
    stuntPerformer: z
      .stringbool()
      .meta({ description: 'Whether it should be a stunt performer' })
      .exactOptional(),
    tasPerformer: z
      .stringbool()
      .meta({
        description:
          'Whether it should be a performer that appeared in Star Trek: The Animated Series',
      })
      .exactOptional(),
    tngPerformer: z
      .stringbool()
      .meta({
        description:
          'Whether it should be a performer that appeared in Star Trek: The Next Generation',
      })
      .exactOptional(),
    tosPerformer: z
      .stringbool()
      .meta({
        description:
          'Whether it should be a performer that appeared in Star Trek: The Original Series',
      })
      .exactOptional(),
    videoGamePerformer: z
      .stringbool()
      .meta({ description: 'Whether it should be a video game performer' })
      .exactOptional(),
    voicePerformer: z
      .stringbool()
      .meta({ description: 'Whether it should be a voice performer' })
      .exactOptional(),
    voyPerformer: z
      .stringbool()
      .meta({ description: 'Whether it should be a performer that appeared in Star Trek: Voyager' })
      .exactOptional(),
  }),
  response: PerformerBaseResponseSchema,
})

export const getSeasonHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: SeasonFullResponseSchema,
})

export const getSeasonSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: SeasonBaseResponseSchema,
})

export const postSeasonSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    title: z.string().meta({ description: 'Season title' }).exactOptional(),
    seasonNumberFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal season number' })
      .exactOptional(),
    seasonNumberTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Maximal season number' })
      .exactOptional(),
    numberOfEpisodesFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal number of episodes in season' })
      .exactOptional(),
    numberOfEpisodesTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Maximal number of episodes in season' })
      .exactOptional(),
  }),
  response: SeasonBaseResponseSchema,
})

export const getSeriesHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: SeriesFullResponseSchema,
})

export const getSeriesSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: SeriesBaseResponseSchema,
})

export const postSeriesSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    title: z.string().meta({ description: 'Series title' }).exactOptional(),
    abbreviation: z.string().meta({ description: 'Series abbreviation' }).exactOptional(),
    productionStartYearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal year the series production started' })
      .exactOptional(),
    productionStartYearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Maximal year the series production started' })
      .exactOptional(),
    productionEndYearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal year the series production ended' })
      .exactOptional(),
    productionEndYearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Maximal year the series production ended' })
      .exactOptional(),
    originalRunStartDateFrom: z.iso
      .date()
      .meta({ description: 'Minimal date the series originally ran from' })
      .exactOptional(),
    originalRunStartDateTo: z.iso
      .date()
      .meta({ description: 'Maximal date the series originally ran from' })
      .exactOptional(),
    originalRunEndDateFrom: z.iso
      .date()
      .meta({ description: 'Minimal date the series originally ran to' })
      .exactOptional(),
    originalRunEndDateTo: z.iso
      .date()
      .meta({ description: 'Maximal date the series originally ran to' })
      .exactOptional(),
  }),
  response: SeriesBaseResponseSchema,
})

export const getSoundtrackHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: SoundtrackFullResponseSchema,
})

export const getSoundtrackSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: SoundtrackBaseResponseSchema,
})

export const postSoundtrackSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    title: z.string().meta({ description: 'Soundtrack title' }).exactOptional(),
    releaseDateFrom: z.iso.date().meta({ description: 'Minimal release date' }).exactOptional(),
    releaseDateTo: z.iso.date().meta({ description: 'Maximal release date' }).exactOptional(),
    lengthFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal length, in seconds' })
      .exactOptional(),
    lengthTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Maximal length, in seconds' })
      .exactOptional(),
  }),
  response: SoundtrackBaseResponseSchema,
})

export const getSpacecraftHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: SpacecraftFullResponseSchema,
})

export const getSpacecraftSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: SpacecraftBaseResponseSchema,
})

export const postSpacecraftSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({ name: z.string().meta({ description: 'Spacecraft name' }).exactOptional() }),
  response: SpacecraftBaseResponseSchema,
})

export const getSpacecraftClassHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: SpacecraftClassFullResponseSchema,
})

export const getSpacecraftClassSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: SpacecraftClassBaseResponseSchema,
})

export const postSpacecraftClassSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Spacecraft class name' }).exactOptional(),
    warpCapableSpecies: z
      .stringbool()
      .meta({ description: 'Whether it should be a warp-capable spacecraft class' })
      .exactOptional(),
    alternateReality: z
      .stringbool()
      .meta({ description: 'Whether this spacecraft class should be from alternate reality' })
      .exactOptional(),
  }),
  response: SpacecraftClassBaseResponseSchema,
})

export const getSpeciesHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: SpeciesFullResponseSchema,
})

export const getSpeciesSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: SpeciesBaseResponseSchema,
})

export const postSpeciesSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Species name' }).exactOptional(),
    extinctSpecies: z
      .stringbool()
      .meta({ description: 'Whether it should be an extinct species' })
      .exactOptional(),
    warpCapableSpecies: z
      .stringbool()
      .meta({ description: 'Whether it should be a warp-capable species' })
      .exactOptional(),
    extraGalacticSpecies: z
      .stringbool()
      .meta({ description: 'Whether it should be an extra-galactic species' })
      .exactOptional(),
    humanoidSpecies: z
      .stringbool()
      .meta({ description: 'Whether it should be a humanoid species' })
      .exactOptional(),
    reptilianSpecies: z
      .stringbool()
      .meta({ description: 'Whether it should be a reptilian species' })
      .exactOptional(),
    nonCorporealSpecies: z
      .stringbool()
      .meta({ description: 'Whether it should be a non-corporeal species' })
      .exactOptional(),
    shapeshiftingSpecies: z
      .stringbool()
      .meta({ description: 'Whether it should be a shapeshifting species' })
      .exactOptional(),
    spaceborneSpecies: z
      .stringbool()
      .meta({ description: 'Whether it should be a spaceborne species' })
      .exactOptional(),
    telepathicSpecies: z
      .stringbool()
      .meta({ description: 'Whether it should be a telepathic species' })
      .exactOptional(),
    transDimensionalSpecies: z
      .stringbool()
      .meta({ description: 'Whether it should be a trans-dimensional species' })
      .exactOptional(),
    unnamedSpecies: z
      .stringbool()
      .meta({ description: 'Whether it should be a unnamed species' })
      .exactOptional(),
    alternateReality: z
      .stringbool()
      .meta({ description: 'Whether this species should be from alternate reality' })
      .exactOptional(),
  }),
  response: SpeciesBaseResponseSchema,
})

export const getStaffHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: StaffFullResponseSchema,
})

export const getStaffSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: StaffBaseResponseSchema,
})

export const postStaffSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Staff name' }).exactOptional(),
    birthName: z.string().meta({ description: 'Staff birth name' }).exactOptional(),
    gender: z.string().meta({ description: 'Staff gender' }).exactOptional(),
    dateOfBirthFrom: z.iso
      .date()
      .meta({ description: 'Minimal date the staff was born' })
      .exactOptional(),
    dateOfBirthTo: z.iso
      .date()
      .meta({ description: 'Maximal date the staff was born' })
      .exactOptional(),
    placeOfBirth: z.string().meta({ description: 'Place the staff was born' }).exactOptional(),
    dateOfDeathFrom: z.iso
      .date()
      .meta({ description: 'Minimal date the staff died' })
      .exactOptional(),
    dateOfDeathTo: z.iso
      .date()
      .meta({ description: 'Maximal date the staff died' })
      .exactOptional(),
    placeOfDeath: z.string().meta({ description: 'Place the staff died' }).exactOptional(),
    artDepartment: z
      .stringbool()
      .meta({ description: 'Whether this person should be from art department' })
      .exactOptional(),
    artDirector: z
      .stringbool()
      .meta({ description: 'Whether this person should be an art director' })
      .exactOptional(),
    productionDesigner: z
      .stringbool()
      .meta({ description: 'Whether this person should be a production designer' })
      .exactOptional(),
    cameraAndElectricalDepartment: z
      .stringbool()
      .meta({ description: 'Whether this person should be from camera and electrical department' })
      .exactOptional(),
    cinematographer: z
      .stringbool()
      .meta({ description: 'Whether this person should be a cinematographer' })
      .exactOptional(),
    castingDepartment: z
      .stringbool()
      .meta({ description: 'Whether this person should be from casting department' })
      .exactOptional(),
    costumeDepartment: z
      .stringbool()
      .meta({ description: 'Whether this person should be from costume department' })
      .exactOptional(),
    costumeDesigner: z
      .stringbool()
      .meta({ description: 'Whether this person should be a custume designer' })
      .exactOptional(),
    director: z
      .stringbool()
      .meta({ description: 'Whether this person should be a director' })
      .exactOptional(),
    assistantOrSecondUnitDirector: z
      .stringbool()
      .meta({
        description: 'Whether this person should be an assistant or secound unit director director',
      })
      .exactOptional(),
    exhibitAndAttractionStaff: z
      .stringbool()
      .meta({ description: 'Whether this person should be an exhibit and attraction staff' })
      .exactOptional(),
    filmEditor: z
      .stringbool()
      .meta({ description: 'Whether this person should be a film editor' })
      .exactOptional(),
    linguist: z
      .stringbool()
      .meta({ description: 'Whether this person should be a linguist' })
      .exactOptional(),
    locationStaff: z
      .stringbool()
      .meta({ description: 'Whether this person should be a location staff' })
      .exactOptional(),
    makeupStaff: z
      .stringbool()
      .meta({ description: 'Whether this person should be a make-up staff' })
      .exactOptional(),
    musicDepartment: z
      .stringbool()
      .meta({ description: 'Whether this person should be from music department' })
      .exactOptional(),
    composer: z
      .stringbool()
      .meta({ description: 'Whether this person should be a composer' })
      .exactOptional(),
    personalAssistant: z
      .stringbool()
      .meta({ description: 'Whether this person should be a personal assistant' })
      .exactOptional(),
    producer: z
      .stringbool()
      .meta({ description: 'Whether this person should be a producer' })
      .exactOptional(),
    productionAssociate: z
      .stringbool()
      .meta({ description: 'Whether this person should be a production associate' })
      .exactOptional(),
    productionStaff: z
      .stringbool()
      .meta({ description: 'Whether this person should be a production staff' })
      .exactOptional(),
    publicationStaff: z
      .stringbool()
      .meta({ description: 'Whether this person should be a publication staff' })
      .exactOptional(),
    scienceConsultant: z
      .stringbool()
      .meta({ description: 'Whether this person should be a science consultant' })
      .exactOptional(),
    soundDepartment: z
      .stringbool()
      .meta({ description: 'Whether this person should be from sound department' })
      .exactOptional(),
    specialAndVisualEffectsStaff: z
      .stringbool()
      .meta({ description: 'Whether this person should be a special and visual effects staff' })
      .exactOptional(),
    author: z
      .stringbool()
      .meta({ description: 'Whether this person should be an author' })
      .exactOptional(),
    audioAuthor: z
      .stringbool()
      .meta({ description: 'Whether this person should be an audio author' })
      .exactOptional(),
    calendarArtist: z
      .stringbool()
      .meta({ description: 'Whether this person should be a calendar artist' })
      .exactOptional(),
    comicArtist: z
      .stringbool()
      .meta({ description: 'Whether this person should be a comic artist' })
      .exactOptional(),
    comicAuthor: z
      .stringbool()
      .meta({ description: 'Whether this person should be a comic author' })
      .exactOptional(),
    comicColorArtist: z
      .stringbool()
      .meta({ description: 'Whether this person should be a comic color artist' })
      .exactOptional(),
    comicInteriorArtist: z
      .stringbool()
      .meta({ description: 'Whether this person should be a comic interior artist' })
      .exactOptional(),
    comicInkArtist: z
      .stringbool()
      .meta({ description: 'Whether this person should be a comic ink artist' })
      .exactOptional(),
    comicPencilArtist: z
      .stringbool()
      .meta({ description: 'Whether this person should be a comic pencil artist' })
      .exactOptional(),
    comicLetterArtist: z
      .stringbool()
      .meta({ description: 'Whether this person should be a comic letter artist' })
      .exactOptional(),
    comicStripArtist: z
      .stringbool()
      .meta({ description: 'Whether this person should be a comic strip artist' })
      .exactOptional(),
    gameArtist: z
      .stringbool()
      .meta({ description: 'Whether this person should be a game artist' })
      .exactOptional(),
    gameAuthor: z
      .stringbool()
      .meta({ description: 'Whether this person should be a game author' })
      .exactOptional(),
    novelArtist: z
      .stringbool()
      .meta({ description: 'Whether this person should be a novel artist' })
      .exactOptional(),
    novelAuthor: z
      .stringbool()
      .meta({ description: 'Whether this person should be a novel author' })
      .exactOptional(),
    referenceArtist: z
      .stringbool()
      .meta({ description: 'Whether this person should be a reference artist' })
      .exactOptional(),
    referenceAuthor: z
      .stringbool()
      .meta({ description: 'Whether this person should be a reference author' })
      .exactOptional(),
    publicationArtist: z
      .stringbool()
      .meta({ description: 'Whether this person should be a publication artist' })
      .exactOptional(),
    publicationDesigner: z
      .stringbool()
      .meta({ description: 'Whether this person should be a publication designer' })
      .exactOptional(),
    publicationEditor: z
      .stringbool()
      .meta({ description: 'Whether this person should be a publication editor' })
      .exactOptional(),
    publicityArtist: z
      .stringbool()
      .meta({ description: 'Whether this person should be a publicity artist' })
      .exactOptional(),
    cbsDigitalStaff: z
      .stringbool()
      .meta({ description: 'Whether this person should be a part of CBS digital staff' })
      .exactOptional(),
    ilmProductionStaff: z
      .stringbool()
      .meta({ description: 'Whether this person should be a part of ILM production staff' })
      .exactOptional(),
    specialFeaturesStaff: z
      .stringbool()
      .meta({ description: 'Whether this person should be a special features artist' })
      .exactOptional(),
    storyEditor: z
      .stringbool()
      .meta({ description: 'Whether this person should be a story editor' })
      .exactOptional(),
    studioExecutive: z
      .stringbool()
      .meta({ description: 'Whether this person should be a studio executive' })
      .exactOptional(),
    stuntDepartment: z
      .stringbool()
      .meta({ description: 'Whether this person should be from stunt department' })
      .exactOptional(),
    transportationDepartment: z
      .stringbool()
      .meta({ description: 'Whether this person should be from transportation department' })
      .exactOptional(),
    videoGameProductionStaff: z
      .stringbool()
      .meta({ description: 'Whether this person is video game production staff' })
      .exactOptional(),
    writer: z
      .stringbool()
      .meta({ description: 'Whether this person should be a writer' })
      .exactOptional(),
  }),
  response: StaffBaseResponseSchema,
})

export const getTechnologyHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: TechnologyFullResponseSchema,
})

export const getTechnologySearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: TechnologyBaseResponseSchema,
})

export const postTechnologySearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Technology name' }).exactOptional(),
    borgTechnology: z
      .stringbool()
      .meta({ description: 'Whether it should be a Borg technology' })
      .exactOptional(),
    borgComponent: z
      .stringbool()
      .meta({ description: 'Whether it should be a Borg component' })
      .exactOptional(),
    communicationsTechnology: z
      .stringbool()
      .meta({ description: 'Whether it should be a communications technology' })
      .exactOptional(),
    computerTechnology: z
      .stringbool()
      .meta({ description: 'Whether it should be a computer technology' })
      .exactOptional(),
    computerProgramming: z
      .stringbool()
      .meta({ description: 'Whether it should be a technology related to computer programming' })
      .exactOptional(),
    subroutine: z
      .stringbool()
      .meta({ description: 'Whether it should be a subroutine' })
      .exactOptional(),
    database: z
      .stringbool()
      .meta({ description: 'Whether it should be a database' })
      .exactOptional(),
    energyTechnology: z
      .stringbool()
      .meta({ description: 'Whether it should be a energy technology' })
      .exactOptional(),
    fictionalTechnology: z
      .stringbool()
      .meta({ description: 'Whether it should be a fictional technology' })
      .exactOptional(),
    holographicTechnology: z
      .stringbool()
      .meta({ description: 'Whether it should be a holographic technology' })
      .exactOptional(),
    identificationTechnology: z
      .stringbool()
      .meta({ description: 'Whether it should be a identification technology' })
      .exactOptional(),
    lifeSupportTechnology: z
      .stringbool()
      .meta({ description: 'Whether it should be a life support technology' })
      .exactOptional(),
    sensorTechnology: z
      .stringbool()
      .meta({ description: 'Whether it should be a sensor technology' })
      .exactOptional(),
    shieldTechnology: z
      .stringbool()
      .meta({ description: 'Whether it should be a shield technology' })
      .exactOptional(),
    tool: z.stringbool().meta({ description: 'Whether it should be a tool' }).exactOptional(),
    culinaryTool: z
      .stringbool()
      .meta({ description: 'Whether it should be a culinary tool' })
      .exactOptional(),
    engineeringTool: z
      .stringbool()
      .meta({ description: 'Whether it should be a engineering tool' })
      .exactOptional(),
    householdTool: z
      .stringbool()
      .meta({ description: 'Whether it should be a household tool' })
      .exactOptional(),
    medicalEquipment: z
      .stringbool()
      .meta({ description: 'Whether it should be a medical equipment' })
      .exactOptional(),
    transporterTechnology: z
      .stringbool()
      .meta({ description: "Whether it's a transporter technology" })
      .exactOptional(),
  }),
  response: TechnologyBaseResponseSchema,
})

export const getTitleHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: TitleFullResponseSchema,
})

export const getTitleSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: TitleBaseResponseSchema,
})

export const postTitleSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Title name' }).exactOptional(),
    militaryRank: z
      .stringbool()
      .meta({ description: 'Whether it should be a military rank' })
      .exactOptional(),
    fleetRank: z
      .stringbool()
      .meta({ description: 'Whether it should be a fleet rank' })
      .exactOptional(),
    religiousTitle: z
      .stringbool()
      .meta({ description: 'Whether it should be a religious title' })
      .exactOptional(),
    position: z
      .stringbool()
      .meta({ description: 'Whether it should be a position' })
      .exactOptional(),
    mirror: z
      .stringbool()
      .meta({ description: 'Whether this title should be from mirror universe' })
      .exactOptional(),
  }),
  response: TitleBaseResponseSchema,
})

export const getTradingCardHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: TradingCardFullResponseSchema,
})

export const getTradingCardSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: TradingCardBaseResponseSchema,
})

export const postTradingCardSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Trading card name' }).exactOptional(),
    tradingCardDeckUid: z
      .string()
      .meta({ description: 'UID of trading card deck' })
      .exactOptional(),
    tradingCardSetUid: z.string().meta({ description: 'UID of trading card set' }).exactOptional(),
  }),
  response: TradingCardBaseResponseSchema,
})

export const getTradingCardDeckHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: TradingCardDeckFullResponseSchema,
})

export const getTradingCardDeckSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: TradingCardDeckBaseResponseSchema,
})

export const postTradingCardDeckSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Trading card deck name' }).exactOptional(),
    tradingCardSetUid: z.string().meta({ description: 'UID of trading card set' }).exactOptional(),
  }),
  response: TradingCardDeckBaseResponseSchema,
})

export const getTradingCardSetHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: TradingCardSetFullResponseSchema,
})

export const getTradingCardSetSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: TradingCardSetBaseResponseSchema,
})

export const postTradingCardSetSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Trading card set name' }).exactOptional(),
    releaseYearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year the trading card set was released' })
      .exactOptional(),
    releaseYearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year the trading card set was released' })
      .exactOptional(),
    cardsPerPackFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal number of cards per deck' })
      .exactOptional(),
    cardsPerPackTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal number of cards per deck' })
      .exactOptional(),
    packsPerBoxFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal number of packs per box' })
      .exactOptional(),
    packsPerBoxTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal number of packs per box' })
      .exactOptional(),
    boxesPerCaseFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal number of boxes per case' })
      .exactOptional(),
    boxesPerCaseTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal number of boxes per case' })
      .exactOptional(),
    productionRunFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal production run' })
      .exactOptional(),
    productionRunTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal production run' })
      .exactOptional(),
    productionRunUnit: z.string().meta({ description: 'Production run unit' }).exactOptional(),
    cardWidthFrom: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Minimal card width, in inches' })
      .exactOptional(),
    cardWidthTo: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Minimal card width, in inches' })
      .exactOptional(),
    cardHeightFrom: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Minimal card height, in inches' })
      .exactOptional(),
    cardHeightTo: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Minimal card height, in inches' })
      .exactOptional(),
  }),
  response: TradingCardSetBaseResponseSchema,
})

export const getVideoGameHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: VideoGameFullResponseSchema,
})

export const getVideoGameSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: VideoGameBaseResponseSchema,
})

export const postVideoGameSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    title: z.string().meta({ description: 'Video game title' }).exactOptional(),
    releaseDateFrom: z.iso
      .date()
      .meta({ description: 'Minimal date the video game was first released' })
      .exactOptional(),
    releaseDateTo: z.iso
      .date()
      .meta({ description: 'Minimal date the video game was first released' })
      .exactOptional(),
  }),
  response: VideoGameBaseResponseSchema,
})

export const getVideoReleaseHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: VideoReleaseFullResponseSchema,
})

export const getVideoReleaseSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: VideoReleaseBaseResponseSchema,
})

export const postVideoReleaseSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    title: z.string().meta({ description: 'Video release title' }).exactOptional(),
    yearFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Starting year of video release story' })
      .exactOptional(),
    yearTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Ending year of video release story' })
      .exactOptional(),
    runTimeFrom: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal run time, in minutes' })
      .exactOptional(),
    runTimeTo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ description: 'Minimal run time, in minutes' })
      .exactOptional(),
  }),
  response: VideoReleaseBaseResponseSchema,
})

export const getWeaponHandler = defineHandler({
  query: z.object({ uid: z.string(), apiKey: z.string().exactOptional() }),
  response: WeaponFullResponseSchema,
})

export const getWeaponSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  response: WeaponBaseResponseSchema,
})

export const postWeaponSearchHandler = defineHandler({
  query: z.object({
    pageNumber: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
  }),
  form: z.object({
    name: z.string().meta({ description: 'Weapon name' }).exactOptional(),
    handHeldWeapon: z
      .stringbool()
      .meta({ description: 'Whether it should be a hand-help weapon' })
      .exactOptional(),
    laserTechnology: z
      .stringbool()
      .meta({ description: 'Whether it should be a laser technology' })
      .exactOptional(),
    plasmaTechnology: z
      .stringbool()
      .meta({ description: 'Whether it should be a plasma technology' })
      .exactOptional(),
    photonicTechnology: z
      .stringbool()
      .meta({ description: 'Whether it should be a photonic technology' })
      .exactOptional(),
    phaserTechnology: z
      .stringbool()
      .meta({ description: 'Whether it should be a phaser technology' })
      .exactOptional(),
    mirror: z
      .stringbool()
      .meta({ description: 'Whether this weapon should be from mirror universe' })
      .exactOptional(),
    alternateReality: z
      .stringbool()
      .meta({ description: 'Whether this weapon should be from alternate reality' })
      .exactOptional(),
  }),
  response: WeaponBaseResponseSchema,
})
