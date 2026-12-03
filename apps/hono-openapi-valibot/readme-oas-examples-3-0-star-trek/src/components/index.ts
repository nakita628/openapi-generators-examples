import * as v from 'valibot'

export const AnimalHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Animal unique ID')),
      name: v.pipe(v.string(), v.description('Animal name')),
    }),
    v.description('Header animal, embedded in other objects'),
  ),
  v.metadata({ ref: 'AnimalHeader' }),
)

export type AnimalHeader = v.InferOutput<typeof AnimalHeaderSchema>

export const AnimalBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Animal unique ID')),
      name: v.pipe(v.string(), v.description('Animal name')),
      earthAnimal: v.optional(v.pipe(v.boolean(), v.description("Whether it's an earth animal"))),
      earthInsect: v.optional(v.pipe(v.boolean(), v.description("Whether it's an earth insect"))),
      avian: v.optional(v.pipe(v.boolean(), v.description("Whether it's an avian"))),
      canine: v.optional(v.pipe(v.boolean(), v.description("Whether it's a canine"))),
      feline: v.optional(v.pipe(v.boolean(), v.description("Whether it's a feline"))),
    }),
    v.description('Base animal, returned in search results'),
  ),
  v.metadata({ ref: 'AnimalBase' }),
)

export type AnimalBase = v.InferOutput<typeof AnimalBaseSchema>

export const AnimalFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Animal unique ID')),
      name: v.pipe(v.string(), v.description('Animal name')),
      earthAnimal: v.optional(v.pipe(v.boolean(), v.description("Whether it's an earth animal"))),
      earthInsect: v.optional(v.pipe(v.boolean(), v.description("Whether it's an earth insect"))),
      avian: v.optional(v.pipe(v.boolean(), v.description("Whether it's an avian"))),
      canine: v.optional(v.pipe(v.boolean(), v.description("Whether it's a canine"))),
      feline: v.optional(v.pipe(v.boolean(), v.description("Whether it's a feline"))),
    }),
    v.description('Full animal, returned when queried using UID'),
  ),
  v.metadata({ ref: 'AnimalFull' }),
)

export type AnimalFull = v.InferOutput<typeof AnimalFullSchema>

export const ResponsePageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        pageNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Zero-based page number'),
        ),
        pageSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Page size'),
        ),
        numberOfElements: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Number of elements in page'),
        ),
        totalElements: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Total elements found'),
        ),
        totalPages: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Total pages found'),
        ),
        firstPage: v.pipe(v.boolean(), v.description('Whether it is the first page')),
        lastPage: v.pipe(v.boolean(), v.description('Whether it is the last page')),
      }),
    ),
    v.description('Object describing response page'),
  ),
  v.metadata({ ref: 'ResponsePage' }),
)

export type ResponsePage = v.InferOutput<typeof ResponsePageSchema>

export const ResponseSortDirectionSchema = v.pipe(
  v.pipe(v.picklist(['ASC', 'DESC']), v.description('Sort direction')),
  v.metadata({ ref: 'ResponseSortDirection' }),
)

export type ResponseSortDirection = v.InferOutput<typeof ResponseSortDirectionSchema>

export const ResponseSortClauseSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('Field name results are sorted by')),
      direction: ResponseSortDirectionSchema,
      clauseOrder: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Order in which this clause was applied'),
      ),
    }),
    v.description('Single response sort clause'),
  ),
  v.metadata({ ref: 'ResponseSortClause' }),
)

export type ResponseSortClause = v.InferOutput<typeof ResponseSortClauseSchema>

export const ResponseSortSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clauses: v.pipe(
          v.array(ResponseSortClauseSchema),
          v.description('List of response sort rules'),
        ),
      }),
    ),
    v.description('Response sort'),
  ),
  v.metadata({ ref: 'ResponseSort' }),
)

export type ResponseSort = v.InferOutput<typeof ResponseSortSchema>

export const AnimalBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        animals: v.pipe(
          v.array(AnimalBaseSchema),
          v.description('List of animals matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for animals search'),
  ),
  v.metadata({ ref: 'AnimalBaseResponse' }),
)

export type AnimalBaseResponse = v.InferOutput<typeof AnimalBaseResponseSchema>

export const AnimalFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ animal: AnimalFullSchema })),
    v.description('Response object for single animal query'),
  ),
  v.metadata({ ref: 'AnimalFullResponse' }),
)

export type AnimalFullResponse = v.InferOutput<typeof AnimalFullResponseSchema>

export const AstronomicalObjectHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description("Astronomical object's unique ID")),
      name: v.pipe(v.string(), v.description('Astronomical object name')),
    }),
    v.description('Header astronomical object, embedded in other objects'),
  ),
  v.metadata({ ref: 'AstronomicalObjectHeader' }),
)

export type AstronomicalObjectHeader = v.InferOutput<typeof AstronomicalObjectHeaderSchema>

export const AstronomicalObjectTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Astronomical object type'),
  ),
  v.metadata({ ref: 'AstronomicalObjectType' }),
)

export type AstronomicalObjectType = v.InferOutput<typeof AstronomicalObjectTypeSchema>

export const AstronomicalObjectBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description("Astronomical object's unique ID")),
      name: v.pipe(v.string(), v.description('Astronomical object name')),
      astronomicalObjectType: AstronomicalObjectTypeSchema,
      location: v.optional(AstronomicalObjectHeaderSchema),
    }),
    v.description('Base astronomical object, returned in search results'),
  ),
  v.metadata({ ref: 'AstronomicalObjectBase' }),
)

export type AstronomicalObjectBase = v.InferOutput<typeof AstronomicalObjectBaseSchema>

export const AstronomicalObjectFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description("Astronomical object's unique ID")),
      name: v.pipe(v.string(), v.description('Astronomical object name')),
      astronomicalObjectType: AstronomicalObjectTypeSchema,
      location: v.optional(AstronomicalObjectBaseSchema),
      astronomicalObjects: v.optional(
        v.pipe(
          v.array(AstronomicalObjectBaseSchema),
          v.description(
            'Astronomical objects located in this astronomical object, like planets in a star system',
          ),
        ),
      ),
    }),
    v.description('Full astronomical object, returned when queried using UID'),
  ),
  v.metadata({ ref: 'AstronomicalObjectFull' }),
)

export type AstronomicalObjectFull = v.InferOutput<typeof AstronomicalObjectFullSchema>

export const AstronomicalObjectBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        astronomicalObjects: v.pipe(
          v.array(AstronomicalObjectBaseSchema),
          v.description('List of astronomical objects matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for astronomical objects search'),
  ),
  v.metadata({ ref: 'AstronomicalObjectBaseResponse' }),
)

export type AstronomicalObjectBaseResponse = v.InferOutput<
  typeof AstronomicalObjectBaseResponseSchema
>

export const AstronomicalObjectFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ astronomicalObject: AstronomicalObjectFullSchema })),
    v.description('Response object for single astronomical object query'),
  ),
  v.metadata({ ref: 'AstronomicalObjectFullResponse' }),
)

export type AstronomicalObjectFullResponse = v.InferOutput<
  typeof AstronomicalObjectFullResponseSchema
>

export const BloodTypeSchema = v.pipe(
  v.pipe(v.picklist(['B_NEGATIVE', 'O_NEGATIVE', 'T_NEGATIVE']), v.description('Blood type')),
  v.metadata({ ref: 'BloodType' }),
)

export type BloodType = v.InferOutput<typeof BloodTypeSchema>

export const BookHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Book unique ID')),
      title: v.pipe(v.string(), v.description('Book title')),
    }),
    v.description('Header book, embedded in other objects'),
  ),
  v.metadata({ ref: 'BookHeader' }),
)

export type BookHeader = v.InferOutput<typeof BookHeaderSchema>

export const BookBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Book unique ID')),
      title: v.pipe(v.string(), v.description('Book title')),
      publishedYear: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Year the book was published')),
      ),
      publishedMonth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Month the book was published')),
      ),
      publishedDay: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Day the book was published')),
      ),
      numberOfPages: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of pages')),
      ),
      stardateFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Starting stardate of book story'),
        ),
      ),
      stardateTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Ending stardate of book story'),
        ),
      ),
      yearFrom: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Starting year of book story')),
      ),
      yearTo: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Ending year of book story')),
      ),
      novel: v.pipe(v.boolean(), v.description("Whether it's a novel")),
      referenceBook: v.pipe(v.boolean(), v.description("Whether it's a reference book")),
      biographyBook: v.pipe(v.boolean(), v.description("Whether it's a biography book")),
      rolePlayingBook: v.pipe(v.boolean(), v.description("Whether it's a role playing book")),
      eBook: v.pipe(v.boolean(), v.description("Whether it's an eBook")),
      anthology: v.pipe(v.boolean(), v.description("Whether it's an anthology")),
      novelization: v.pipe(v.boolean(), v.description("Whether it's a novelization")),
      audiobook: v.pipe(
        v.boolean(),
        v.description(
          "Whether it's an audiobook, or has been release as an audiobook in addition to other form",
        ),
      ),
      audiobookAbridged: v.pipe(
        v.boolean(),
        v.description("If it's an audiobook, whether it's been abridged"),
      ),
      audiobookPublishedYear: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Year the audiobook was published')),
      ),
      audiobookPublishedMonth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Month the audiobook was published')),
      ),
      audiobookPublishedDay: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Day the audiobook was published')),
      ),
      audiobookRunTime: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Audiobook run time, in minutes')),
      ),
      productionNumber: v.optional(v.pipe(v.string(), v.description("Book's production number"))),
    }),
    v.description('Base book, returned in search results'),
  ),
  v.metadata({ ref: 'BookBase' }),
)

export type BookBase = v.InferOutput<typeof BookBaseSchema>

export const BookSeriesBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Book series unique ID')),
      title: v.pipe(v.string(), v.description('Book series title')),
      publishedYearFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year from which the book series was published'),
        ),
      ),
      publishedMonthFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month from which the book series was published'),
        ),
      ),
      publishedYearTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year to which the book series was published'),
        ),
      ),
      publishedMonthTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month to which the book series was published'),
        ),
      ),
      numberOfBooks: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of pages')),
      ),
      yearFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Starting year of book series stories'),
        ),
      ),
      yearTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Ending year of book series stories'),
        ),
      ),
      miniseries: v.optional(v.pipe(v.boolean(), v.description("Whether it's a miniseries"))),
      eBookSeries: v.optional(v.pipe(v.boolean(), v.description("Whether it's a e-book series"))),
    }),
    v.description('Base book series, returned in search results'),
  ),
  v.metadata({ ref: 'BookSeriesBase' }),
)

export type BookSeriesBase = v.InferOutput<typeof BookSeriesBaseSchema>

export const GenderSchema = v.pipe(
  v.pipe(v.picklist(['F', 'M']), v.description('Gender')),
  v.metadata({ ref: 'Gender' }),
)

export type Gender = v.InferOutput<typeof GenderSchema>

export const StaffBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Staff unique ID')),
      name: v.pipe(v.string(), v.description('Staff name')),
      birthName: v.optional(v.pipe(v.string(), v.description('Staff birth name'))),
      gender: v.optional(GenderSchema),
      dateOfBirth: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date the staff was born'),
        ),
      ),
      placeOfBirth: v.optional(v.pipe(v.string(), v.description('Place the staff was born'))),
      dateOfDeath: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date the staff died'),
        ),
      ),
      placeOfDeath: v.optional(v.pipe(v.string(), v.description('Place the staff died'))),
      artDepartment: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person if from art department')),
      ),
      artDirector: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is an art director')),
      ),
      productionDesigner: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a production designer')),
      ),
      cameraAndElectricalDepartment: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this person is from camera and electrical department'),
        ),
      ),
      cinematographer: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a cinematographer')),
      ),
      castingDepartment: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is from casting department')),
      ),
      costumeDepartment: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is from costume department')),
      ),
      costumeDesigner: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a custume designer')),
      ),
      director: v.optional(v.pipe(v.boolean(), v.description('Whether this person is a director'))),
      assistantOrSecondUnitDirector: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this person is an assistant or secound unit director director'),
        ),
      ),
      exhibitAndAttractionStaff: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this person is an exhibit and tttraction staff'),
        ),
      ),
      filmEditor: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a film editor')),
      ),
      linguist: v.optional(v.pipe(v.boolean(), v.description('Whether this person is a linguist'))),
      locationStaff: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a location staff')),
      ),
      makeupStaff: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a make-up staff')),
      ),
      musicDepartment: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is from music department')),
      ),
      composer: v.optional(v.pipe(v.boolean(), v.description('Whether this person is a composer'))),
      personalAssistant: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a personal assistant')),
      ),
      producer: v.optional(v.pipe(v.boolean(), v.description('Whether this person is a producer'))),
      productionAssociate: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a production associate')),
      ),
      productionStaff: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a production staff')),
      ),
      publicationStaff: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a publication staff')),
      ),
      scienceConsultant: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a science consultant')),
      ),
      soundDepartment: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is from sound department')),
      ),
      specialAndVisualEffectsStaff: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this person is a special and visual effects staff'),
        ),
      ),
      author: v.optional(v.pipe(v.boolean(), v.description('Whether this person is an author'))),
      audioAuthor: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is an audio author')),
      ),
      calendarArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a calendar artist')),
      ),
      comicArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a comic artist')),
      ),
      comicAuthor: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a comic author')),
      ),
      comicColorArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a comic color artist')),
      ),
      comicInteriorArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a comic interior artist')),
      ),
      comicInkArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a comic ink artist')),
      ),
      comicPencilArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a comic pencil artist')),
      ),
      comicLetterArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a comic letter artist')),
      ),
      comicStripArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a comic strip artist')),
      ),
      gameArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a game artist')),
      ),
      gameAuthor: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a game author')),
      ),
      novelArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a novel artist')),
      ),
      novelAuthor: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a novel author')),
      ),
      referenceArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a reference artist')),
      ),
      referenceAuthor: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a reference author')),
      ),
      publicationArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a publication artist')),
      ),
      publicationDesigner: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a publication designer')),
      ),
      publicationEditor: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a publication editor')),
      ),
      publicityArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a publication artist')),
      ),
      cbsDigitalStaff: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a part of CBS digital staff')),
      ),
      ilmProductionStaff: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a part of ILM production staff')),
      ),
      specialFeaturesStaff: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a special features artist')),
      ),
      storyEditor: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a story editor')),
      ),
      studioExecutive: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a studio executive')),
      ),
      stuntDepartment: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is from stunt department')),
      ),
      transportationDepartment: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is from transportation department')),
      ),
      videoGameProductionStaff: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is video game production staff')),
      ),
      writer: v.optional(v.pipe(v.boolean(), v.description('Whether this person is a writer'))),
    }),
    v.description('Base staff, returned in search results'),
  ),
  v.metadata({ ref: 'StaffBase' }),
)

export type StaffBase = v.InferOutput<typeof StaffBaseSchema>

export const CompanyBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Company unique ID')),
      name: v.pipe(v.string(), v.description('Company name')),
      broadcaster: v.optional(v.pipe(v.boolean(), v.description("Whether it's a broadcaster"))),
      collectibleCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a collectible company")),
      ),
      conglomerate: v.optional(v.pipe(v.boolean(), v.description("Whether it's a conglomerate"))),
      digitalVisualEffectsCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a digital visual effects company")),
      ),
      distributor: v.optional(v.pipe(v.boolean(), v.description("Whether it's a distributor"))),
      gameCompany: v.optional(v.pipe(v.boolean(), v.description("Whether it's a game company"))),
      filmEquipmentCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a film equipment company")),
      ),
      makeUpEffectsStudio: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a make-up effects studio")),
      ),
      mattePaintingCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a matte painting company")),
      ),
      modelAndMiniatureEffectsCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a model and miniature effects company")),
      ),
      postProductionCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a post-production company")),
      ),
      productionCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a production company")),
      ),
      propCompany: v.optional(v.pipe(v.boolean(), v.description("Whether it's a prop company"))),
      recordLabel: v.optional(v.pipe(v.boolean(), v.description("Whether it's a record label"))),
      specialEffectsCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a special effects company")),
      ),
      tvAndFilmProductionCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a TV and film production company")),
      ),
      videoGameCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a video game company")),
      ),
    }),
    v.description('Base company, returned in search results'),
  ),
  v.metadata({ ref: 'CompanyBase' }),
)

export type CompanyBase = v.InferOutput<typeof CompanyBaseSchema>

export const MaritalStatusSchema = v.pipe(
  v.pipe(
    v.picklist([
      'SINGLE',
      'ENGAGED',
      'MARRIED',
      'DIVORCED',
      'REMARRIED',
      'SEPARATED',
      'WIDOWED',
      'CAPTAINS_WOMAN',
    ]),
    v.description('Marital status'),
  ),
  v.metadata({ ref: 'MaritalStatus' }),
)

export type MaritalStatus = v.InferOutput<typeof MaritalStatusSchema>

export const CharacterBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Character unique ID')),
      name: v.pipe(v.string(), v.description('Character name')),
      gender: v.optional(GenderSchema),
      yearOfBirth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Year the character was born')),
      ),
      monthOfBirth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Month the character was born')),
      ),
      dayOfBirth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Day the character was born')),
      ),
      placeOfBirth: v.optional(v.pipe(v.string(), v.description('Place of birth'))),
      yearOfDeath: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Year the character died')),
      ),
      monthOfDeath: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Month the character died')),
      ),
      dayOfDeath: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Day the character died')),
      ),
      placeOfDeath: v.optional(v.pipe(v.string(), v.description('Place of death'))),
      height: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Height in centimeters')),
      ),
      weight: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Weight in kilograms')),
      ),
      deceased: v.optional(
        v.pipe(v.boolean(), v.description('Whether this character is deceased')),
      ),
      bloodType: v.optional(BloodTypeSchema),
      maritalStatus: v.optional(MaritalStatusSchema),
      serialNumber: v.optional(v.pipe(v.string(), v.description('Serial number'))),
      hologramActivationDate: v.optional(
        v.pipe(v.string(), v.description('Hologram activation date')),
      ),
      hologramStatus: v.optional(v.pipe(v.string(), v.description('Hologram status'))),
      hologramDateStatus: v.optional(v.pipe(v.string(), v.description('Hologram date status'))),
      hologram: v.optional(
        v.pipe(v.boolean(), v.description('Whether this character is a hologram')),
      ),
      fictionalCharacter: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether this character is a fictional character (from universe point of view)',
          ),
        ),
      ),
      mirror: v.optional(
        v.pipe(v.boolean(), v.description('Whether this character is from mirror universe')),
      ),
      alternateReality: v.optional(
        v.pipe(v.boolean(), v.description('Whether this character is from alternate reality')),
      ),
    }),
    v.description('Base character, returned in search results'),
  ),
  v.metadata({ ref: 'CharacterBase' }),
)

export type CharacterBase = v.InferOutput<typeof CharacterBaseSchema>

export const ReferenceTypeSchema = v.pipe(
  v.pipe(v.picklist(['ASIN', 'ISBN']), v.description('Reference type')),
  v.metadata({ ref: 'ReferenceType' }),
)

export type ReferenceType = v.InferOutput<typeof ReferenceTypeSchema>

export const ReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uid: v.pipe(v.string(), v.description('Reference unique ID')),
        referenceType: ReferenceTypeSchema,
        referenceNumber: v.pipe(v.string(), v.description('Reference number')),
      }),
    ),
    v.description('Reference of book, comics, video release, etc.'),
  ),
  v.metadata({ ref: 'Reference' }),
)

export type Reference = v.InferOutput<typeof ReferenceSchema>

export const BookCollectionBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uid: v.pipe(v.string(), v.description('Book collection unique ID')),
        title: v.pipe(v.string(), v.description('Book collection title')),
        publishedYear: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year the book collection was published'),
        ),
        publishedMonth: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month the book collection was published'),
        ),
        publishedDay: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Day the book collection was published'),
        ),
        numberOfPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of pages')),
        stardateFrom: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Starting stardate of book collection stories'),
        ),
        stardateTo: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Ending stardate of book collection stories'),
        ),
        yearFrom: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Starting year of book collection stories'),
        ),
        yearTo: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Ending year of book collection stories'),
        ),
      }),
    ),
    v.description('Base book collection, returned in search results'),
  ),
  v.metadata({ ref: 'BookCollectionBase' }),
)

export type BookCollectionBase = v.InferOutput<typeof BookCollectionBaseSchema>

export const BookFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Book unique ID')),
      title: v.pipe(v.string(), v.description('Book title')),
      publishedYear: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Year the book was published')),
      ),
      publishedMonth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Month the book was published')),
      ),
      publishedDay: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Day the book was published')),
      ),
      numberOfPages: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of pages')),
      ),
      stardateFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Starting stardate of book story'),
        ),
      ),
      stardateTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Ending stardate of book story'),
        ),
      ),
      yearFrom: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Starting year of book story')),
      ),
      yearTo: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Ending year of book story')),
      ),
      novel: v.pipe(v.boolean(), v.description("Whether it's a novel")),
      referenceBook: v.pipe(v.boolean(), v.description("Whether it's a reference book")),
      biographyBook: v.pipe(v.boolean(), v.description("Whether it's a biography book")),
      rolePlayingBook: v.pipe(v.boolean(), v.description("Whether it's a role playing book")),
      eBook: v.pipe(v.boolean(), v.description("Whether it's an e-book")),
      anthology: v.pipe(v.boolean(), v.description("Whether it's an anthology")),
      novelization: v.pipe(v.boolean(), v.description("Whether it's a novelization")),
      audiobook: v.pipe(
        v.boolean(),
        v.description(
          "Whether it's an audiobook, or has been release as an audiobook in addition to other form",
        ),
      ),
      audiobookAbridged: v.pipe(
        v.boolean(),
        v.description("If it's an audiobook, whether it's been abridged"),
      ),
      audiobookPublishedYear: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Year the audiobook was published')),
      ),
      audiobookPublishedMonth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Month the audiobook was published')),
      ),
      audiobookPublishedDay: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Day the audiobook was published')),
      ),
      audiobookRunTime: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Audiobook run time, in minutes')),
      ),
      productionNumber: v.optional(v.pipe(v.string(), v.description('Book production number'))),
      bookSeries: v.optional(
        v.pipe(
          v.array(BookSeriesBaseSchema),
          v.description('Book series this book is included in'),
        ),
      ),
      authors: v.optional(v.pipe(v.array(StaffBaseSchema), v.description('Authors of the book'))),
      artists: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Artists involved in the book')),
      ),
      editors: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Editors involved in the book')),
      ),
      audiobookNarrators: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Audiobook narrators')),
      ),
      publishers: v.optional(v.pipe(v.array(CompanyBaseSchema), v.description('Book publishers'))),
      audiobookPublishers: v.optional(
        v.pipe(v.array(CompanyBaseSchema), v.description('Audiobook publishers')),
      ),
      characters: v.optional(
        v.pipe(v.array(CharacterBaseSchema), v.description('Characters appearing the book')),
      ),
      references: v.optional(v.pipe(v.array(ReferenceSchema), v.description('References'))),
      audiobookReferences: v.optional(
        v.pipe(v.array(ReferenceSchema), v.description('Audiobook references')),
      ),
      bookCollections: v.optional(
        v.pipe(
          v.array(BookCollectionBaseSchema),
          v.description('Book collections this book is included in'),
        ),
      ),
    }),
    v.description('Full book, returned when queried using UID'),
  ),
  v.metadata({ ref: 'BookFull' }),
)

export type BookFull = v.InferOutput<typeof BookFullSchema>

export const BookBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        books: v.pipe(
          v.array(BookBaseSchema),
          v.description('List of books matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for books search'),
  ),
  v.metadata({ ref: 'BookBaseResponse' }),
)

export type BookBaseResponse = v.InferOutput<typeof BookBaseResponseSchema>

export const BookFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ book: BookFullSchema })),
    v.description('Response object for single book query'),
  ),
  v.metadata({ ref: 'BookFullResponse' }),
)

export type BookFullResponse = v.InferOutput<typeof BookFullResponseSchema>

export const BookCollectionHeaderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uid: v.pipe(v.string(), v.description('Book collection unique ID')),
        title: v.pipe(v.string(), v.description('Book collection title')),
      }),
    ),
    v.description('Header book collection, embedded in other objects'),
  ),
  v.metadata({ ref: 'BookCollectionHeader' }),
)

export type BookCollectionHeader = v.InferOutput<typeof BookCollectionHeaderSchema>

export const BookCollectionFullSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uid: v.pipe(v.string(), v.description('Book collection unique ID')),
        title: v.pipe(v.string(), v.description('Book collection title')),
        publishedYear: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year the book collection was published'),
        ),
        publishedMonth: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month the book collection was published'),
        ),
        publishedDay: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Day the book collection was published'),
        ),
        numberOfPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of pages')),
        stardateFrom: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Starting stardate of book collection stories'),
        ),
        stardateTo: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Ending stardate of book collection stories'),
        ),
        yearFrom: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Starting year of book collection stories'),
        ),
        yearTo: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Ending year of book collection stories'),
        ),
        bookSeries: v.pipe(
          v.array(BookSeriesBaseSchema),
          v.description('Book series this book collection is included in'),
        ),
        authors: v.pipe(v.array(StaffBaseSchema), v.description('Authors of the book collection')),
        artists: v.pipe(
          v.array(StaffBaseSchema),
          v.description('Artists involved in the book collection'),
        ),
        editors: v.pipe(
          v.array(StaffBaseSchema),
          v.description('Editors involved in the book collection'),
        ),
        publishers: v.pipe(v.array(CompanyBaseSchema), v.description('Book collection publishers')),
        characters: v.pipe(
          v.array(CharacterBaseSchema),
          v.description('Characters appearing in the book collection'),
        ),
        references: v.pipe(v.array(ReferenceSchema), v.description('References')),
        books: v.pipe(
          v.array(BookBaseSchema),
          v.description('Books included in this book collection'),
        ),
      }),
    ),
    v.description('Full book collection, returned when queried using UID'),
  ),
  v.metadata({ ref: 'BookCollectionFull' }),
)

export type BookCollectionFull = v.InferOutput<typeof BookCollectionFullSchema>

export const BookCollectionBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        bookCollections: v.pipe(
          v.array(BookCollectionBaseSchema),
          v.description('List of book collections matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for book collections search'),
  ),
  v.metadata({ ref: 'BookCollectionBaseResponse' }),
)

export type BookCollectionBaseResponse = v.InferOutput<typeof BookCollectionBaseResponseSchema>

export const BookCollectionFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ bookCollection: BookCollectionFullSchema })),
    v.description('Response object for single book collection query'),
  ),
  v.metadata({ ref: 'BookCollectionFullResponse' }),
)

export type BookCollectionFullResponse = v.InferOutput<typeof BookCollectionFullResponseSchema>

export const BookSeriesHeaderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uid: v.pipe(v.string(), v.description('Book series unique ID')),
        title: v.pipe(v.string(), v.description('Book series title')),
      }),
    ),
    v.description('Header book series, embedded in other objects'),
  ),
  v.metadata({ ref: 'BookSeriesHeader' }),
)

export type BookSeriesHeader = v.InferOutput<typeof BookSeriesHeaderSchema>

export const BookSeriesFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Book series unique ID')),
      title: v.pipe(v.string(), v.description('Book series title')),
      publishedYearFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year from which the book series was published'),
        ),
      ),
      publishedMonthFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month from which the book series was published'),
        ),
      ),
      publishedYearTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year to which the book series was published'),
        ),
      ),
      publishedMonthTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month to which the book series was published'),
        ),
      ),
      numberOfBooks: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of books in book series')),
      ),
      yearFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Starting year of book series stories'),
        ),
      ),
      yearTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Ending year of book series stories'),
        ),
      ),
      miniseries: v.optional(v.pipe(v.boolean(), v.description("Whether it's a miniseries"))),
      eBookSeries: v.optional(v.pipe(v.boolean(), v.description("Whether it's a e-book series"))),
      parentSeries: v.optional(
        v.pipe(
          v.array(BookSeriesBaseSchema),
          v.description('Book series this book series is included in'),
        ),
      ),
      childSeries: v.optional(
        v.pipe(
          v.array(BookSeriesBaseSchema),
          v.description('Child book series included in this book series'),
        ),
      ),
      publishers: v.optional(
        v.pipe(
          v.array(CompanyBaseSchema),
          v.description('Companies that published this book series'),
        ),
      ),
      books: v.optional(
        v.pipe(v.array(BookBaseSchema), v.description('Books included in this book series')),
      ),
    }),
    v.description('Full book series, returned when queried using UID'),
  ),
  v.metadata({ ref: 'BookSeriesFull' }),
)

export type BookSeriesFull = v.InferOutput<typeof BookSeriesFullSchema>

export const BookSeriesBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        bookSeries: v.pipe(
          v.array(BookSeriesBaseSchema),
          v.description('List of book series matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for book series search'),
  ),
  v.metadata({ ref: 'BookSeriesBaseResponse' }),
)

export type BookSeriesBaseResponse = v.InferOutput<typeof BookSeriesBaseResponseSchema>

export const BookSeriesFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ bookSeries: BookSeriesFullSchema })),
    v.description('Response object for single book series query'),
  ),
  v.metadata({ ref: 'BookSeriesFullResponse' }),
)

export type BookSeriesFullResponse = v.InferOutput<typeof BookSeriesFullResponseSchema>

export const CharacterHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Character unique ID')),
      name: v.pipe(v.string(), v.description('Character name')),
    }),
    v.description('Header character, embedded in other objects'),
  ),
  v.metadata({ ref: 'CharacterHeader' }),
)

export type CharacterHeader = v.InferOutput<typeof CharacterHeaderSchema>

export const PerformerBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Performer unique ID')),
      name: v.pipe(v.string(), v.description('Performer name')),
      birthName: v.optional(v.pipe(v.string(), v.description('Performer birth name'))),
      gender: v.optional(GenderSchema),
      dateOfBirth: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date the performer was born'),
        ),
      ),
      placeOfBirth: v.optional(v.pipe(v.string(), v.description('Place the performer was born'))),
      dateOfDeath: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date the performer died'),
        ),
      ),
      placeOfDeath: v.optional(v.pipe(v.string(), v.description('Place the performer died'))),
      animalPerformer: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's an animal performer")),
      ),
      disPerformer: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Whether it's a performer that appeared in Star Trek: Discovery"),
        ),
      ),
      ds9Performer: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Whether it's a performer that appeared in Star Trek: Deep Space Nine"),
        ),
      ),
      entPerformer: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Whether it's a performer that appeared in Star Trek: Enterprise"),
        ),
      ),
      filmPerformer: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Whether it's a performer that appeared in a Star Trek movie"),
        ),
      ),
      standInPerformer: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a stand-in performer")),
      ),
      stuntPerformer: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a stunt performer")),
      ),
      tasPerformer: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Whether it's a performer that appeared in Star Trek: The Animated Series"),
        ),
      ),
      tngPerformer: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Whether it's a performer that appeared in Star Trek: The Next Generation"),
        ),
      ),
      tosPerformer: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Whether it's a performer that appeared in Star Trek: The Original Series"),
        ),
      ),
      videoGamePerformer: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a video game performer")),
      ),
      voicePerformer: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a voice performer")),
      ),
      voyPerformer: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Whether it's a performer that appeared in Star Trek: Voyager"),
        ),
      ),
    }),
    v.description('Base performer, returned in search results'),
  ),
  v.metadata({ ref: 'PerformerBase' }),
)

export type PerformerBase = v.InferOutput<typeof PerformerBaseSchema>

export const SeriesHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Series unique ID')),
      title: v.pipe(v.string(), v.description('Series title')),
    }),
    v.description('Header series, embedded in other objects'),
  ),
  v.metadata({ ref: 'SeriesHeader' }),
)

export type SeriesHeader = v.InferOutput<typeof SeriesHeaderSchema>

export const SeasonHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Season unique ID')),
      title: v.pipe(v.string(), v.description('Season title')),
    }),
    v.description('Header season, embedded in other objects'),
  ),
  v.metadata({ ref: 'SeasonHeader' }),
)

export type SeasonHeader = v.InferOutput<typeof SeasonHeaderSchema>

export const EpisodeBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Episode unique ID')),
      title: v.pipe(v.string(), v.description('Episode title')),
      titleGerman: v.optional(v.pipe(v.string(), v.description('Episode title in German'))),
      titleItalian: v.optional(v.pipe(v.string(), v.description('Episode title in Italian'))),
      titleJapanese: v.optional(v.pipe(v.string(), v.description('Episode title in Japanese'))),
      series: v.optional(SeriesHeaderSchema),
      season: v.optional(SeasonHeaderSchema),
      seasonNumber: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Season number')),
      ),
      episodeNumber: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Episode number in season')),
      ),
      productionSerialNumber: v.optional(
        v.pipe(v.string(), v.description('Production serial number')),
      ),
      featureLength: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a feature length episode")),
      ),
      stardateFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Starting stardate of episode story'),
        ),
      ),
      stardateTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Ending stardate of episode story'),
        ),
      ),
      yearFrom: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Starting year of episode story')),
      ),
      yearTo: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Ending year of episode story')),
      ),
      usAirDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date the episode was first aired in the United States'),
        ),
      ),
      finalScriptDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date the episode script was completed'),
        ),
      ),
    }),
    v.description('Base episode, returned in search results'),
  ),
  v.metadata({ ref: 'EpisodeBase' }),
)

export type EpisodeBase = v.InferOutput<typeof EpisodeBaseSchema>

export const StaffHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Staff unique ID')),
      name: v.pipe(v.string(), v.description('Staff name')),
    }),
    v.description('Header staff, embedded in other objects'),
  ),
  v.metadata({ ref: 'StaffHeader' }),
)

export type StaffHeader = v.InferOutput<typeof StaffHeaderSchema>

export const MovieBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Movie unique ID')),
      title: v.pipe(v.string(), v.description('Movie title')),
      mainDirector: v.optional(StaffHeaderSchema),
      titleBulgarian: v.optional(v.pipe(v.string(), v.description('Movie title in Bulgarian'))),
      titleCatalan: v.optional(v.pipe(v.string(), v.description('Movie title in Catalan'))),
      titleChineseTraditional: v.optional(
        v.pipe(v.string(), v.description('Movie title in Chinese traditional')),
      ),
      titleGerman: v.optional(v.pipe(v.string(), v.description('Movie title in German'))),
      titleItalian: v.optional(v.pipe(v.string(), v.description('Movie title in Italian'))),
      titleJapanese: v.optional(v.pipe(v.string(), v.description('Movie title in Japanese'))),
      titlePolish: v.optional(v.pipe(v.string(), v.description('Movie title in Polish'))),
      titleRussian: v.optional(v.pipe(v.string(), v.description('Movie title in Russian'))),
      titleSerbian: v.optional(v.pipe(v.string(), v.description('Movie title in Serbian'))),
      titleSpanish: v.optional(v.pipe(v.string(), v.description('Movie title in Spanish'))),
      stardateFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Starting stardate of movie story'),
        ),
      ),
      stardateTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Ending stardate of movie story'),
        ),
      ),
      yearFrom: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Starting year of movie story')),
      ),
      yearTo: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Ending year of movie story')),
      ),
      usReleaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date the movie was first released in the United States'),
        ),
      ),
    }),
    v.description('Base movie, returned in search results'),
  ),
  v.metadata({ ref: 'MovieBase' }),
)

export type MovieBase = v.InferOutput<typeof MovieBaseSchema>

export const CharacterSpeciesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uid: v.pipe(v.string(), v.description('Entity unique ID')),
        name: v.pipe(v.string(), v.description('Species name')),
        numerator: v.pipe(v.pipe(v.number(), v.integer()), v.description('Numerator')),
        denominator: v.pipe(v.pipe(v.number(), v.integer()), v.description('Denominator')),
      }),
    ),
    v.description('Species a character belongs to'),
  ),
  v.metadata({ ref: 'CharacterSpecies' }),
)

export type CharacterSpecies = v.InferOutput<typeof CharacterSpeciesSchema>

export const CharacterRelationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(v.string(), v.description('Relation type')),
        source: CharacterHeaderSchema,
        target: CharacterHeaderSchema,
      }),
    ),
    v.description('Relation between characters'),
  ),
  v.metadata({ ref: 'CharacterRelation' }),
)

export type CharacterRelation = v.InferOutput<typeof CharacterRelationSchema>

export const TitleBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Title unique ID')),
      name: v.pipe(v.string(), v.description('Title name')),
      militaryRank: v.optional(v.pipe(v.boolean(), v.description("Whether it's a military rank"))),
      fleetRank: v.optional(v.pipe(v.boolean(), v.description("Whether it's a fleet rank"))),
      religiousTitle: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a religious title")),
      ),
      position: v.optional(v.pipe(v.boolean(), v.description("Whether it's a position"))),
      mirror: v.optional(
        v.pipe(v.boolean(), v.description('Whether this title is from mirror universe')),
      ),
    }),
    v.description('Base title, returned in search results'),
  ),
  v.metadata({ ref: 'TitleBase' }),
)

export type TitleBase = v.InferOutput<typeof TitleBaseSchema>

export const OccupationBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Occupation unique ID')),
      name: v.pipe(v.string(), v.description('Occupation name')),
      legalOccupation: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a legal occupation")),
      ),
      medicalOccupation: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a medical occupation")),
      ),
      scientificOccupation: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a scientific occupation")),
      ),
    }),
    v.description('Base occupations, returned in search results'),
  ),
  v.metadata({ ref: 'OccupationBase' }),
)

export type OccupationBase = v.InferOutput<typeof OccupationBaseSchema>

export const OrganizationBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Organization unique ID')),
      name: v.pipe(v.string(), v.description('Organization name')),
      government: v.optional(v.pipe(v.boolean(), v.description("Whether it's a government"))),
      intergovernmentalOrganization: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's an intergovernmental organization")),
      ),
      researchOrganization: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a research organization")),
      ),
      sportOrganization: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a sport organization")),
      ),
      medicalOrganization: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a medical organization")),
      ),
      militaryOrganization: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a military organization")),
      ),
      militaryUnit: v.optional(v.pipe(v.boolean(), v.description("Whether it's a military unit"))),
      governmentAgency: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a government agency")),
      ),
      lawEnforcementAgency: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a law enforcement agency")),
      ),
      prisonOrPenalColony: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a prison or penal colony")),
      ),
      mirror: v.optional(
        v.pipe(v.boolean(), v.description('Whether this organization is from mirror universe')),
      ),
      alternateReality: v.optional(
        v.pipe(v.boolean(), v.description('Whether this location is from alternate reality')),
      ),
    }),
    v.description('Base organization, returned in search results'),
  ),
  v.metadata({ ref: 'OrganizationBase' }),
)

export type OrganizationBase = v.InferOutput<typeof OrganizationBaseSchema>

export const CharacterFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Character unique ID')),
      name: v.pipe(v.string(), v.description('Character name')),
      gender: v.optional(GenderSchema),
      yearOfBirth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Year the character was born')),
      ),
      monthOfBirth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Month the character was born')),
      ),
      dayOfBirth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Day the character was born')),
      ),
      placeOfBirth: v.optional(v.pipe(v.string(), v.description('Place of birth'))),
      yearOfDeath: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Year the character died')),
      ),
      monthOfDeath: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Month the character died')),
      ),
      dayOfDeath: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Day the character died')),
      ),
      placeOfDeath: v.optional(v.pipe(v.string(), v.description('Place of death'))),
      height: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Height in centimeters')),
      ),
      weight: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Weight in kilograms')),
      ),
      deceased: v.optional(
        v.pipe(v.boolean(), v.description('Whether this character is deceased')),
      ),
      bloodType: v.optional(BloodTypeSchema),
      maritalStatus: v.optional(MaritalStatusSchema),
      serialNumber: v.optional(v.pipe(v.string(), v.description('Serial number'))),
      hologramActivationDate: v.optional(
        v.pipe(v.string(), v.description('Hologram activation date')),
      ),
      hologramStatus: v.optional(v.pipe(v.string(), v.description('Hologram status'))),
      hologramDateStatus: v.optional(v.pipe(v.string(), v.description('Hologram date status'))),
      hologram: v.optional(
        v.pipe(v.boolean(), v.description('Whether this character is a hologram')),
      ),
      fictionalCharacter: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether this character is a fictional character (from universe point of view)',
          ),
        ),
      ),
      mirror: v.optional(
        v.pipe(v.boolean(), v.description('Whether this character is from mirror universe')),
      ),
      alternateReality: v.optional(
        v.pipe(v.boolean(), v.description('Whether this character is from alternate reality')),
      ),
      performers: v.optional(
        v.pipe(v.array(PerformerBaseSchema), v.description('Performers who played this character')),
      ),
      episodes: v.optional(
        v.pipe(
          v.array(EpisodeBaseSchema),
          v.description('Episodes in which this character appeared'),
        ),
      ),
      movies: v.optional(
        v.pipe(v.array(MovieBaseSchema), v.description('Movies in which this character appeared')),
      ),
      characterSpecies: v.optional(
        v.pipe(v.array(CharacterSpeciesSchema), v.description('Species this character belongs to')),
      ),
      characterRelations: v.optional(
        v.pipe(v.array(CharacterRelationSchema), v.description('Relations with other characters')),
      ),
      titles: v.optional(
        v.pipe(v.array(TitleBaseSchema), v.description('Titles this character holds')),
      ),
      occupations: v.optional(
        v.pipe(v.array(OccupationBaseSchema), v.description('Occupations of this character')),
      ),
      organizations: v.optional(
        v.pipe(
          v.array(OrganizationBaseSchema),
          v.description('Organizations this character has affiliation with'),
        ),
      ),
    }),
    v.description('Full character, returned when queried using UID'),
  ),
  v.metadata({ ref: 'CharacterFull' }),
)

export type CharacterFull = v.InferOutput<typeof CharacterFullSchema>

export const CharacterBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        characters: v.pipe(
          v.array(CharacterBaseSchema),
          v.description('List of characters matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for characters search'),
  ),
  v.metadata({ ref: 'CharacterBaseResponse' }),
)

export type CharacterBaseResponse = v.InferOutput<typeof CharacterBaseResponseSchema>

export const CharacterFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ character: CharacterFullSchema })),
    v.description('Response object for single character query'),
  ),
  v.metadata({ ref: 'CharacterFullResponse' }),
)

export type CharacterFullResponse = v.InferOutput<typeof CharacterFullResponseSchema>

export const ComicsHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Comics unique ID')),
      title: v.pipe(v.string(), v.description('Comics title')),
    }),
    v.description('Header comics, embedded in other objects'),
  ),
  v.metadata({ ref: 'ComicsHeader' }),
)

export type ComicsHeader = v.InferOutput<typeof ComicsHeaderSchema>

export const ComicsBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Comics unique ID')),
      title: v.pipe(v.string(), v.description('Comics title')),
      publishedYear: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Year the comics was published')),
      ),
      publishedMonth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Month the comics was published')),
      ),
      publishedDay: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Day the comics was published')),
      ),
      coverYear: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cover publication year')),
      ),
      coverMonth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cover publication month')),
      ),
      coverDay: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cover publication day')),
      ),
      numberOfPages: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of pages')),
      ),
      stardateFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Starting stardate of comic story'),
        ),
      ),
      stardateTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Ending stardate of comic story'),
        ),
      ),
      yearFrom: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Starting year of comic story')),
      ),
      yearTo: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Ending year of comic story')),
      ),
      photonovel: v.optional(v.pipe(v.boolean(), v.description("Whether it's a photonovel"))),
      adaptation: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's an adaptation of an episode or a movie")),
      ),
    }),
    v.description('Base comics, returned in search results'),
  ),
  v.metadata({ ref: 'ComicsBase' }),
)

export type ComicsBase = v.InferOutput<typeof ComicsBaseSchema>

export const ComicSeriesBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Comic series unique ID')),
      title: v.pipe(v.string(), v.description('Comic series title')),
      publishedYearFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year from which the comic series was published'),
        ),
      ),
      publishedMonthFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month from which the comic series was published'),
        ),
      ),
      publishedDayFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Day from which the comic series was published'),
        ),
      ),
      publishedYearTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year to which the comic series was published'),
        ),
      ),
      publishedMonthTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month to which the comic series was published'),
        ),
      ),
      publishedDayTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Day to which the comic series was published'),
        ),
      ),
      numberOfIssues: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of issues')),
      ),
      stardateFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Starting stardate of comic series stories'),
        ),
      ),
      stardateTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Ending stardate of comic series stories'),
        ),
      ),
      yearFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Starting year of comic series stories'),
        ),
      ),
      yearTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Ending year of comic series stories'),
        ),
      ),
      miniseries: v.optional(v.pipe(v.boolean(), v.description("Whether it's a miniseries"))),
      photonovelSeries: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a photonovel series")),
      ),
    }),
    v.description('Base comic series, returned in search results'),
  ),
  v.metadata({ ref: 'ComicSeriesBase' }),
)

export type ComicSeriesBase = v.InferOutput<typeof ComicSeriesBaseSchema>

export const ComicCollectionBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Comic collection unique ID')),
      title: v.pipe(v.string(), v.description('Comic collection title')),
      publishedYear: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year the comic collection was published'),
        ),
      ),
      publishedMonth: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month the comic collection was published'),
        ),
      ),
      publishedDay: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Day the comic collection was published'),
        ),
      ),
      coverYear: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cover publication year')),
      ),
      coverMonth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cover publication month')),
      ),
      coverDay: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cover publication day')),
      ),
      numberOfPages: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of pages')),
      ),
      stardateFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Starting stardate of comic collection stories'),
        ),
      ),
      stardateTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Ending stardate of comic collection stories'),
        ),
      ),
      yearFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Starting year of comic collection stories'),
        ),
      ),
      yearTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Ending year of comic collection stories'),
        ),
      ),
      photonovel: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a photonovel collection")),
      ),
    }),
    v.description('Base comic collection, returned in search results'),
  ),
  v.metadata({ ref: 'ComicCollectionBase' }),
)

export type ComicCollectionBase = v.InferOutput<typeof ComicCollectionBaseSchema>

export const ComicsFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Comics unique ID')),
      title: v.pipe(v.string(), v.description('Comics title')),
      publishedYear: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Year the comics was published')),
      ),
      publishedMonth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Month the comics was published')),
      ),
      publishedDay: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Day the comics was published')),
      ),
      coverYear: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cover publication year')),
      ),
      coverMonth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cover publication month')),
      ),
      coverDay: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cover publication day')),
      ),
      numberOfPages: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of pages')),
      ),
      stardateFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Starting stardate of comic story'),
        ),
      ),
      stardateTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Ending stardate of comic story'),
        ),
      ),
      yearFrom: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Starting year of comic  story')),
      ),
      yearTo: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Ending year of comic story')),
      ),
      photonovel: v.optional(v.pipe(v.boolean(), v.description("Whether it's a photonovel"))),
      adaptation: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's an adaptation of an episode or a movie")),
      ),
      comicSeries: v.optional(
        v.pipe(
          v.array(ComicSeriesBaseSchema),
          v.description('Comic series this comics is included in'),
        ),
      ),
      writers: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Writers involved in the comics')),
      ),
      artists: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Artists involved in the comics')),
      ),
      editors: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Editors involved in the comics')),
      ),
      staff: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Other staff involved in the comics')),
      ),
      publishers: v.optional(
        v.pipe(v.array(CompanyBaseSchema), v.description('Comics publishers')),
      ),
      characters: v.optional(
        v.pipe(v.array(CharacterBaseSchema), v.description('Characters appearing in the comics')),
      ),
      references: v.optional(v.pipe(v.array(ReferenceSchema), v.description('References'))),
      comicCollections: v.optional(
        v.pipe(
          v.array(ComicCollectionBaseSchema),
          v.description('Comic collections this comics is included in'),
        ),
      ),
    }),
    v.description('Full comics, returned when queried using UID'),
  ),
  v.metadata({ ref: 'ComicsFull' }),
)

export type ComicsFull = v.InferOutput<typeof ComicsFullSchema>

export const ComicsBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        comics: v.pipe(
          v.array(ComicsBaseSchema),
          v.description('List of comics matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for comics search'),
  ),
  v.metadata({ ref: 'ComicsBaseResponse' }),
)

export type ComicsBaseResponse = v.InferOutput<typeof ComicsBaseResponseSchema>

export const ComicsFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ comics: ComicsFullSchema })),
    v.description('Response object for single comics query'),
  ),
  v.metadata({ ref: 'ComicsFullResponse' }),
)

export type ComicsFullResponse = v.InferOutput<typeof ComicsFullResponseSchema>

export const ComicCollectionHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Comic collection unique ID')),
      title: v.pipe(v.string(), v.description('Comic collection title')),
    }),
    v.description('Header comic collection, embedded in other objects'),
  ),
  v.metadata({ ref: 'ComicCollectionHeader' }),
)

export type ComicCollectionHeader = v.InferOutput<typeof ComicCollectionHeaderSchema>

export const ComicCollectionFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Comic collection unique ID')),
      title: v.pipe(v.string(), v.description('Comic collection title')),
      publishedYear: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year the comic collection was published'),
        ),
      ),
      publishedMonth: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month the comic collection was published'),
        ),
      ),
      publishedDay: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Day the comic collection was published'),
        ),
      ),
      coverYear: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cover publication year')),
      ),
      coverMonth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cover publication month')),
      ),
      coverDay: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cover publication day')),
      ),
      numberOfPages: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of pages')),
      ),
      stardateFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Starting stardate of comic collection stories'),
        ),
      ),
      stardateTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Ending stardate of comic collection stories'),
        ),
      ),
      yearFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Starting year of comic collection stories'),
        ),
      ),
      yearTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Ending year of comic collection stories'),
        ),
      ),
      photonovel: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a photonovel collection")),
      ),
      comicSeries: v.optional(
        v.pipe(
          v.array(ComicSeriesBaseSchema),
          v.description('Comic series this comic collection is included in'),
        ),
      ),
      writers: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Writers involved in the comic collection')),
      ),
      artists: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Artists involved in the comic collection')),
      ),
      editors: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Editors involved in the comic collection')),
      ),
      staff: v.optional(
        v.pipe(
          v.array(StaffBaseSchema),
          v.description('Other staff involved in the comic collection'),
        ),
      ),
      publishers: v.optional(
        v.pipe(v.array(CompanyBaseSchema), v.description('Comic collection publishers')),
      ),
      characters: v.optional(
        v.pipe(
          v.array(CharacterBaseSchema),
          v.description('Characters appearing in the comic collection'),
        ),
      ),
      references: v.optional(v.pipe(v.array(ReferenceSchema), v.description('References'))),
      comics: v.optional(
        v.pipe(
          v.array(ComicsBaseSchema),
          v.description('Comics included in this comic collection'),
        ),
      ),
    }),
    v.description('Full comic collection, returned when queried using UID'),
  ),
  v.metadata({ ref: 'ComicCollectionFull' }),
)

export type ComicCollectionFull = v.InferOutput<typeof ComicCollectionFullSchema>

export const ComicCollectionBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        comicCollections: v.pipe(
          v.array(ComicCollectionBaseSchema),
          v.description('List of comic collections matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for comic collections search'),
  ),
  v.metadata({ ref: 'ComicCollectionBaseResponse' }),
)

export type ComicCollectionBaseResponse = v.InferOutput<typeof ComicCollectionBaseResponseSchema>

export const ComicCollectionFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ comicCollection: ComicCollectionFullSchema })),
    v.description('Response object for single comic collection query'),
  ),
  v.metadata({ ref: 'ComicCollectionFullResponse' }),
)

export type ComicCollectionFullResponse = v.InferOutput<typeof ComicCollectionFullResponseSchema>

export const ComicSeriesHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Comic series unique ID')),
      title: v.pipe(v.string(), v.description('Comic series title')),
    }),
    v.description('Header book series, embedded in other objects'),
  ),
  v.metadata({ ref: 'ComicSeriesHeader' }),
)

export type ComicSeriesHeader = v.InferOutput<typeof ComicSeriesHeaderSchema>

export const ComicSeriesFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Comic series unique ID')),
      title: v.pipe(v.string(), v.description('Comic series title')),
      publishedYearFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year from which the comic series was published'),
        ),
      ),
      publishedMonthFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month from which the comic series was published'),
        ),
      ),
      publishedDayFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Day from which the comic series was published'),
        ),
      ),
      publishedYearTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year to which the comic series was published'),
        ),
      ),
      publishedMonthTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month to which the comic series was published'),
        ),
      ),
      publishedDayTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Day to which the comic series was published'),
        ),
      ),
      numberOfIssues: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of issues')),
      ),
      stardateFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Starting stardate of comic series stories'),
        ),
      ),
      stardateTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Ending stardate of comic series stories'),
        ),
      ),
      yearFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Starting year of comic series stories'),
        ),
      ),
      yearTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Ending year of comic series stories'),
        ),
      ),
      miniseries: v.optional(v.pipe(v.boolean(), v.description("Whether it's a miniseries"))),
      photonovelSeries: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a photonovel series")),
      ),
      parentSeries: v.optional(
        v.pipe(
          v.array(ComicSeriesBaseSchema),
          v.description('Comic series this comic series is included in'),
        ),
      ),
      childSeries: v.optional(
        v.pipe(
          v.array(ComicSeriesBaseSchema),
          v.description('Child comic series included in this comic series'),
        ),
      ),
      publishers: v.optional(
        v.pipe(
          v.array(CompanyBaseSchema),
          v.description('Companies that published this comic series'),
        ),
      ),
      comics: v.optional(
        v.pipe(v.array(ComicsBaseSchema), v.description('Comics included in this comic series')),
      ),
    }),
    v.description('Full comic series, returned when queried using UID'),
  ),
  v.metadata({ ref: 'ComicSeriesFull' }),
)

export type ComicSeriesFull = v.InferOutput<typeof ComicSeriesFullSchema>

export const ComicSeriesBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        comicSeries: v.pipe(
          v.array(ComicSeriesBaseSchema),
          v.description('List of comic series matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for comic series search'),
  ),
  v.metadata({ ref: 'ComicSeriesBaseResponse' }),
)

export type ComicSeriesBaseResponse = v.InferOutput<typeof ComicSeriesBaseResponseSchema>

export const ComicSeriesFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ comicSeries: ComicSeriesFullSchema })),
    v.description('Response object for single comic series query'),
  ),
  v.metadata({ ref: 'ComicSeriesFullResponse' }),
)

export type ComicSeriesFullResponse = v.InferOutput<typeof ComicSeriesFullResponseSchema>

export const ComicStripHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Comic strip unique ID')),
      title: v.pipe(v.string(), v.description('Comic strip title')),
    }),
    v.description('Header comic strip, embedded in other objects'),
  ),
  v.metadata({ ref: 'ComicStripHeader' }),
)

export type ComicStripHeader = v.InferOutput<typeof ComicStripHeaderSchema>

export const ComicStripBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Comic strip unique ID')),
      title: v.pipe(v.string(), v.description('Comic strip title')),
      periodical: v.optional(
        v.pipe(
          v.string(),
          v.description('Title of the periodical the comic strip was published in'),
        ),
      ),
      publishedYearFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year from which the comic strip was published'),
        ),
      ),
      publishedMonthFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month from which the comic strip was published'),
        ),
      ),
      publishedDayFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Day from which the comic strip was published'),
        ),
      ),
      publishedYearTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year to which the comic strip was published'),
        ),
      ),
      publishedMonthTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month to which the comic strip was published'),
        ),
      ),
      publishedDayTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Day to which the comic strip was published'),
        ),
      ),
      numberOfPages: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of pages')),
      ),
      yearFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Starting year of comic strip story'),
        ),
      ),
      yearTo: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Ending year of comic strip story')),
      ),
    }),
    v.description('Base comic strip, returned in search results'),
  ),
  v.metadata({ ref: 'ComicStripBase' }),
)

export type ComicStripBase = v.InferOutput<typeof ComicStripBaseSchema>

export const ComicStripFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Comic strip unique ID')),
      title: v.pipe(v.string(), v.description('Comic strip title')),
      periodical: v.optional(
        v.pipe(
          v.string(),
          v.description('Title of the periodical the comic strip was published in'),
        ),
      ),
      publishedYearFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year from which the comic strip was published'),
        ),
      ),
      publishedMonthFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month from which the comic strip was published'),
        ),
      ),
      publishedDayFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Day from which the comic strip was published'),
        ),
      ),
      publishedYearTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year to which the comic strip was published'),
        ),
      ),
      publishedMonthTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month to which the comic strip was published'),
        ),
      ),
      publishedDayTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Day to which the comic strip was published'),
        ),
      ),
      numberOfPages: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of pages')),
      ),
      yearFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Starting year of comic strip stories'),
        ),
      ),
      yearTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Ending year of comic strip stories'),
        ),
      ),
      comicSeries: v.optional(
        v.pipe(
          v.array(ComicSeriesBaseSchema),
          v.description('Comic series this comic strip is included in'),
        ),
      ),
      writers: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Writers involved in the comic strip')),
      ),
      artists: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Artists involved in the comic strip')),
      ),
      characters: v.optional(
        v.pipe(
          v.array(CharacterBaseSchema),
          v.description('Characters appearing in the comic strip'),
        ),
      ),
    }),
    v.description('Full comic strip, returned when queried using UID'),
  ),
  v.metadata({ ref: 'ComicStripFull' }),
)

export type ComicStripFull = v.InferOutput<typeof ComicStripFullSchema>

export const ComicStripBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        comicStrips: v.pipe(
          v.array(ComicStripBaseSchema),
          v.description('List of comic strips matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for comic strip search'),
  ),
  v.metadata({ ref: 'ComicStripBaseResponse' }),
)

export type ComicStripBaseResponse = v.InferOutput<typeof ComicStripBaseResponseSchema>

export const ComicStripFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ comicStrip: ComicStripFullSchema })),
    v.description('Response object for single comic strip query'),
  ),
  v.metadata({ ref: 'ComicStripFullResponse' }),
)

export type ComicStripFullResponse = v.InferOutput<typeof ComicStripFullResponseSchema>

export const CompanyFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Company unique ID')),
      name: v.pipe(v.string(), v.description('Company name')),
      broadcaster: v.optional(v.pipe(v.boolean(), v.description("Whether it's a broadcaster"))),
      collectibleCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a collectible company")),
      ),
      conglomerate: v.optional(v.pipe(v.boolean(), v.description("Whether it's a conglomerate"))),
      digitalVisualEffectsCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a digital visual effects company")),
      ),
      distributor: v.optional(v.pipe(v.boolean(), v.description("Whether it's a distributor"))),
      gameCompany: v.optional(v.pipe(v.boolean(), v.description("Whether it's a game company"))),
      filmEquipmentCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a film equipment company")),
      ),
      makeUpEffectsStudio: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a make-up effects studio")),
      ),
      mattePaintingCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a matte painting company")),
      ),
      modelAndMiniatureEffectsCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a model and miniature effects company")),
      ),
      postProductionCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a post-production company")),
      ),
      productionCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a production company")),
      ),
      propCompany: v.optional(v.pipe(v.boolean(), v.description("Whether it's a prop company"))),
      recordLabel: v.optional(v.pipe(v.boolean(), v.description("Whether it's a record label"))),
      specialEffectsCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a special effects company")),
      ),
      tvAndFilmProductionCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a TV and film production company")),
      ),
      videoGameCompany: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a video game company")),
      ),
    }),
    v.description('Full company, returned when queried using UID'),
  ),
  v.metadata({ ref: 'CompanyFull' }),
)

export type CompanyFull = v.InferOutput<typeof CompanyFullSchema>

export const CompanyHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Company unique ID')),
      name: v.pipe(v.string(), v.description('Company title')),
    }),
    v.description('Header company, embedded in other objects'),
  ),
  v.metadata({ ref: 'CompanyHeader' }),
)

export type CompanyHeader = v.InferOutput<typeof CompanyHeaderSchema>

export const CompanyBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        companies: v.pipe(
          v.array(CompanyBaseSchema),
          v.description('List of companies matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for companies search'),
  ),
  v.metadata({ ref: 'CompanyBaseResponse' }),
)

export type CompanyBaseResponse = v.InferOutput<typeof CompanyBaseResponseSchema>

export const CompanyFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ company: CompanyFullSchema })),
    v.description('Response object for single company query'),
  ),
  v.metadata({ ref: 'CompanyFullResponse' }),
)

export type CompanyFullResponse = v.InferOutput<typeof CompanyFullResponseSchema>

export const ConflictBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Conflict unique ID')),
      name: v.pipe(v.string(), v.description('Conflict name')),
      yearFrom: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Starting year of the conflict')),
      ),
      yearTo: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Ending year of the conflict')),
      ),
      earthConflict: v.optional(
        v.pipe(v.boolean(), v.description('Whether it was an Earth conflict')),
      ),
      federationWar: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this conflict is part of war involving Federation'),
        ),
      ),
      klingonWar: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this conflict is part of war involving the Klingons'),
        ),
      ),
      dominionWarBattle: v.optional(
        v.pipe(v.boolean(), v.description('Whether this conflict is a Dominion war battle')),
      ),
      alternateReality: v.optional(
        v.pipe(v.boolean(), v.description('Whether this conflict is from alternate reality')),
      ),
    }),
    v.description('Base conflict, returned in search results'),
  ),
  v.metadata({ ref: 'ConflictBase' }),
)

export type ConflictBase = v.InferOutput<typeof ConflictBaseSchema>

export const LocationBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Location unique ID')),
      name: v.pipe(v.string(), v.description('Location name')),
      earthlyLocation: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's an earthly location")),
      ),
      fictionalLocation: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a fictional location")),
      ),
      religiousLocation: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a religious location")),
      ),
      geographicalLocation: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a geographical location")),
      ),
      bodyOfWater: v.optional(v.pipe(v.boolean(), v.description("Whether it's a body of water"))),
      country: v.optional(v.pipe(v.boolean(), v.description("Whether it's a country"))),
      subnationalEntity: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a subnational entity")),
      ),
      settlement: v.optional(v.pipe(v.boolean(), v.description("Whether it's a settlement"))),
      usSettlement: v.optional(v.pipe(v.boolean(), v.description("Whether it's a US settlement"))),
      bajoranSettlement: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a Bajoran settlement")),
      ),
      colony: v.optional(v.pipe(v.boolean(), v.description("Whether it's a colony"))),
      landform: v.optional(v.pipe(v.boolean(), v.description("Whether it's a landform"))),
      landmark: v.optional(v.pipe(v.boolean(), v.description("Whether it's a landmark"))),
      road: v.optional(v.pipe(v.boolean(), v.description("Whether it's a road"))),
      structure: v.optional(v.pipe(v.boolean(), v.description("Whether it's a structure"))),
      shipyard: v.optional(v.pipe(v.boolean(), v.description("Whether it's a shipyard"))),
      buildingInterior: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a building interior")),
      ),
      establishment: v.optional(v.pipe(v.boolean(), v.description("Whether it's a establishment"))),
      medicalEstablishment: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a medical establishment")),
      ),
      ds9Establishment: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a DS9 establishment")),
      ),
      school: v.optional(v.pipe(v.boolean(), v.description("Whether it's a school"))),
      mirror: v.optional(
        v.pipe(v.boolean(), v.description('Whether this location is from mirror universe')),
      ),
      alternateReality: v.optional(
        v.pipe(v.boolean(), v.description('Whether this location is from alternate reality')),
      ),
    }),
    v.description('Base location, returned in search results'),
  ),
  v.metadata({ ref: 'LocationBase' }),
)

export type LocationBase = v.InferOutput<typeof LocationBaseSchema>

export const ConflictFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Conflict unique ID')),
      name: v.pipe(v.string(), v.description('Conflict name')),
      yearFrom: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Starting year of the conflict')),
      ),
      yearTo: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Ending year of the conflict')),
      ),
      earthConflict: v.optional(
        v.pipe(v.boolean(), v.description('Whether it is an Earth conflict')),
      ),
      federationWar: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this conflict is a part of war involving Federation'),
        ),
      ),
      klingonWar: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this conflict is a part of war involving the Klingons'),
        ),
      ),
      dominionWarBattle: v.optional(
        v.pipe(v.boolean(), v.description('Whether this conflict is a Dominion war battle')),
      ),
      alternateReality: v.optional(
        v.pipe(v.boolean(), v.description('Whether this conflict is from alternate reality')),
      ),
      locations: v.optional(
        v.pipe(v.array(LocationBaseSchema), v.description('Locations this conflict occurred at')),
      ),
      firstSideBelligerents: v.optional(
        v.pipe(
          v.array(OrganizationBaseSchema),
          v.description('Organization involved in conflict on first side'),
        ),
      ),
      firstSideCommanders: v.optional(
        v.pipe(
          v.array(CharacterBaseSchema),
          v.description('Commanders involved in conflict on first side'),
        ),
      ),
      secondSideBelligerents: v.optional(
        v.pipe(
          v.array(OrganizationBaseSchema),
          v.description('Organization involved in conflict on second side'),
        ),
      ),
      secondSideCommanders: v.optional(
        v.pipe(
          v.array(CharacterBaseSchema),
          v.description('Commanders involved in conflict on second side'),
        ),
      ),
    }),
    v.description('Base conflict, returned in search results'),
  ),
  v.metadata({ ref: 'ConflictFull' }),
)

export type ConflictFull = v.InferOutput<typeof ConflictFullSchema>

export const ConflictHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Conflict unique ID')),
      name: v.pipe(v.string(), v.description('Conflict name')),
    }),
    v.description('Header conflict, embedded in other objects'),
  ),
  v.metadata({ ref: 'ConflictHeader' }),
)

export type ConflictHeader = v.InferOutput<typeof ConflictHeaderSchema>

export const ConflictBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        conflicts: v.pipe(
          v.array(ConflictBaseSchema),
          v.description('List of conflicts matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for conflicts search'),
  ),
  v.metadata({ ref: 'ConflictBaseResponse' }),
)

export type ConflictBaseResponse = v.InferOutput<typeof ConflictBaseResponseSchema>

export const ConflictFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ conflict: ConflictFullSchema })),
    v.description('Response object for single conflict query'),
  ),
  v.metadata({ ref: 'ConflictFullResponse' }),
)

export type ConflictFullResponse = v.InferOutput<typeof ConflictFullResponseSchema>

export const ContentLanguageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uid: v.pipe(v.string(), v.description('Language unique ID')),
        name: v.pipe(v.string(), v.description('Language name')),
        iso6391Code: v.pipe(v.string(), v.description('ISO 639-1 code')),
      }),
    ),
    v.description('Rating of video release, etc.'),
  ),
  v.metadata({ ref: 'ContentLanguage' }),
)

export type ContentLanguage = v.InferOutput<typeof ContentLanguageSchema>

export const ContentRatingSystemSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Content rating system'),
  ),
  v.metadata({ ref: 'ContentRatingSystem' }),
)

export type ContentRatingSystem = v.InferOutput<typeof ContentRatingSystemSchema>

export const ContentRatingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uid: v.pipe(v.string(), v.description('Rating unique ID')),
        contentRatingSystem: ContentRatingSystemSchema,
        rating: v.pipe(v.string(), v.description('Rating within specified content rating system')),
      }),
    ),
    v.description('Rating of video release, etc.'),
  ),
  v.metadata({ ref: 'ContentRating' }),
)

export type ContentRating = v.InferOutput<typeof ContentRatingSchema>

export const CountrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uid: v.pipe(v.string(), v.description('Country unique ID')),
        name: v.pipe(v.string(), v.description('Country name')),
        iso31661Alpha2Code: v.pipe(v.string(), v.description('ISO 3166-1 alpha-2 code')),
      }),
    ),
    v.description('Real-world country'),
  ),
  v.metadata({ ref: 'Country' }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const ElementHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Element unique ID')),
      name: v.pipe(v.string(), v.description('Element name')),
    }),
    v.description('Header element, embedded in other objects'),
  ),
  v.metadata({ ref: 'ElementHeader' }),
)

export type ElementHeader = v.InferOutput<typeof ElementHeaderSchema>

export const ElementBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Element unique ID')),
      name: v.pipe(v.string(), v.description('Element name')),
      symbol: v.optional(v.pipe(v.string(), v.description('Element symbol'))),
      atomicNumber: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Element atomic number')),
      ),
      atomicWeight: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Element atomic weight')),
      ),
      transuranium: v.optional(v.pipe(v.boolean(), v.description("Whether it's a transuranium"))),
      gammaSeries: v.optional(
        v.pipe(v.boolean(), v.description('Whether it belongs to Gamma series')),
      ),
      hypersonicSeries: v.optional(
        v.pipe(v.boolean(), v.description('Whether it belongs to Hypersonic series')),
      ),
      megaSeries: v.optional(
        v.pipe(v.boolean(), v.description('Whether it belongs to Mega series')),
      ),
      omegaSeries: v.optional(
        v.pipe(v.boolean(), v.description('Whether it belongs to Omega series')),
      ),
      transonicSeries: v.optional(
        v.pipe(v.boolean(), v.description('Whether it belongs to Transonic series')),
      ),
      worldSeries: v.optional(
        v.pipe(v.boolean(), v.description('Whether it belongs to World series')),
      ),
    }),
    v.description('Base element, returned in search results'),
  ),
  v.metadata({ ref: 'ElementBase' }),
)

export type ElementBase = v.InferOutput<typeof ElementBaseSchema>

export const ElementFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Element unique ID')),
      name: v.pipe(v.string(), v.description('Element name')),
      symbol: v.optional(v.pipe(v.string(), v.description('Element symbol'))),
      atomicNumber: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Element atomic number')),
      ),
      atomicWeight: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Element atomic weight')),
      ),
      transuranium: v.optional(v.pipe(v.boolean(), v.description("Whether it's a transuranium"))),
      gammaSeries: v.optional(
        v.pipe(v.boolean(), v.description('Whether it belongs to Gamma series')),
      ),
      hypersonicSeries: v.optional(
        v.pipe(v.boolean(), v.description('Whether it belongs to Hypersonic series')),
      ),
      megaSeries: v.optional(
        v.pipe(v.boolean(), v.description('Whether it belongs to Mega series')),
      ),
      omegaSeries: v.optional(
        v.pipe(v.boolean(), v.description('Whether it belongs to Omega series')),
      ),
      transonicSeries: v.optional(
        v.pipe(v.boolean(), v.description('Whether it belongs to Transonic series')),
      ),
      worldSeries: v.optional(
        v.pipe(v.boolean(), v.description('Whether it belongs to World series')),
      ),
    }),
    v.description('Full element, returned when queried using UID'),
  ),
  v.metadata({ ref: 'ElementFull' }),
)

export type ElementFull = v.InferOutput<typeof ElementFullSchema>

export const ElementBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        elements: v.pipe(
          v.array(ElementBaseSchema),
          v.description('List of elements matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for elements search'),
  ),
  v.metadata({ ref: 'ElementBaseResponse' }),
)

export type ElementBaseResponse = v.InferOutput<typeof ElementBaseResponseSchema>

export const ElementFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ element: ElementFullSchema })),
    v.description('Response object for single element query'),
  ),
  v.metadata({ ref: 'ElementFullResponse' }),
)

export type ElementFullResponse = v.InferOutput<typeof ElementFullResponseSchema>

export const EpisodeHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Episode unique ID')),
      title: v.pipe(v.string(), v.description('Episode title')),
    }),
    v.description('Header episode, embedded in other objects'),
  ),
  v.metadata({ ref: 'EpisodeHeader' }),
)

export type EpisodeHeader = v.InferOutput<typeof EpisodeHeaderSchema>

export const SeriesBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Series unique ID')),
      title: v.pipe(v.string(), v.description('Series title')),
      abbreviation: v.pipe(v.string(), v.description('Series abbreviation')),
      productionStartYear: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year the series production started'),
        ),
      ),
      productionEndYear: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Year the series production ended')),
      ),
      originalRunStartDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date the series originally ran from'),
        ),
      ),
      originalRunEndDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date the series originally ran to'),
        ),
      ),
      seasonsCount: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of seasons')),
      ),
      episodesCount: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of episodes')),
      ),
      featureLengthEpisodesCount: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of feature length episodes')),
      ),
      productionCompany: v.optional(CompanyHeaderSchema),
      originalBroadcaster: v.optional(CompanyHeaderSchema),
    }),
    v.description('Base series, returned in search results'),
  ),
  v.metadata({ ref: 'SeriesBase' }),
)

export type SeriesBase = v.InferOutput<typeof SeriesBaseSchema>

export const SeasonBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Season unique ID')),
      title: v.pipe(v.string(), v.description('Season title')),
      series: v.optional(SeriesHeaderSchema),
      seasonNumber: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Season number in series')),
      ),
      numberOfEpisodes: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of episodes in this season')),
      ),
    }),
    v.description('Base season, returned in search results'),
  ),
  v.metadata({ ref: 'SeasonBase' }),
)

export type SeasonBase = v.InferOutput<typeof SeasonBaseSchema>

export const EpisodeFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Episode unique ID')),
      title: v.pipe(v.string(), v.description('Episode title')),
      titleGerman: v.optional(v.pipe(v.string(), v.description('Episode title in German'))),
      titleItalian: v.optional(v.pipe(v.string(), v.description('Episode title in Italian'))),
      titleJapanese: v.optional(v.pipe(v.string(), v.description('Episode title in Japanese'))),
      series: v.optional(SeriesBaseSchema),
      season: v.optional(SeasonBaseSchema),
      seasonNumber: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Season number')),
      ),
      episodeNumber: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Episode number in season')),
      ),
      productionSerialNumber: v.optional(
        v.pipe(v.string(), v.description('Production serial number')),
      ),
      featureLength: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a feature length episode")),
      ),
      stardateFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Starting stardate of episode story'),
        ),
      ),
      stardateTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Ending stardate of episode story'),
        ),
      ),
      yearFrom: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Starting year of episode story')),
      ),
      yearTo: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Ending year of episode story')),
      ),
      usAirDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date the episode was first aired in the United States'),
        ),
      ),
      finalScriptDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date the episode script was completed'),
        ),
      ),
      writers: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Writers involved in the episode')),
      ),
      teleplayAuthors: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Teleplay authors involved in the episode')),
      ),
      storyAuthors: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Story authors involved in the episode')),
      ),
      directors: v.optional(
        v.pipe(
          v.array(StaffBaseSchema),
          v.description('Directors authors involved in the episode'),
        ),
      ),
      performers: v.optional(
        v.pipe(v.array(PerformerBaseSchema), v.description('Performers appearing in the episode')),
      ),
      stuntPerformers: v.optional(
        v.pipe(
          v.array(PerformerBaseSchema),
          v.description('Stunt performers appearing in the episode'),
        ),
      ),
      standInPerformers: v.optional(
        v.pipe(
          v.array(PerformerBaseSchema),
          v.description('Stand-in performers appearing in the episode'),
        ),
      ),
      characters: v.optional(
        v.pipe(v.array(CharacterBaseSchema), v.description('Characters appearing in the episode')),
      ),
    }),
    v.description('Full episode, returned when queried using UID'),
  ),
  v.metadata({ ref: 'EpisodeFull' }),
)

export type EpisodeFull = v.InferOutput<typeof EpisodeFullSchema>

export const EpisodeBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        episodes: v.pipe(
          v.array(EpisodeBaseSchema),
          v.description('List of episodes matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for episodes search'),
  ),
  v.metadata({ ref: 'EpisodeBaseResponse' }),
)

export type EpisodeBaseResponse = v.InferOutput<typeof EpisodeBaseResponseSchema>

export const EpisodeFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ episode: EpisodeFullSchema })),
    v.description('Response object for single episode query'),
  ),
  v.metadata({ ref: 'EpisodeFullResponse' }),
)

export type EpisodeFullResponse = v.InferOutput<typeof EpisodeFullResponseSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(v.string(), v.description('Error code')),
        message: v.pipe(v.string(), v.description('Error message')),
      }),
    ),
    v.description('Error object'),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FoodHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Food unique ID')),
      name: v.pipe(v.string(), v.description('Food name')),
    }),
    v.description('Header food, embedded in other objects'),
  ),
  v.metadata({ ref: 'FoodHeader' }),
)

export type FoodHeader = v.InferOutput<typeof FoodHeaderSchema>

export const FoodBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Food unique ID')),
      name: v.pipe(v.string(), v.description('Food name')),
      earthlyOrigin: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's of earthly origin")),
      ),
      dessert: v.optional(v.pipe(v.boolean(), v.description("Whether it's a dessert"))),
      fruit: v.optional(v.pipe(v.boolean(), v.description("Whether it's a fruit"))),
      herbOrSpice: v.optional(v.pipe(v.boolean(), v.description("Whether it's a herb or a spice"))),
      sauce: v.optional(v.pipe(v.boolean(), v.description("Whether it's a sauce"))),
      soup: v.optional(v.pipe(v.boolean(), v.description("Whether it's a soup"))),
      beverage: v.optional(v.pipe(v.boolean(), v.description("Whether it's a beverage"))),
      alcoholicBeverage: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's an alcoholic beverage")),
      ),
      juice: v.optional(v.pipe(v.boolean(), v.description("Whether it's a juice"))),
      tea: v.optional(v.pipe(v.boolean(), v.description("Whether it's a tea"))),
    }),
    v.description('Base food, returned in search results'),
  ),
  v.metadata({ ref: 'FoodBase' }),
)

export type FoodBase = v.InferOutput<typeof FoodBaseSchema>

export const FoodFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Food unique ID')),
      name: v.pipe(v.string(), v.description('Food name')),
      earthlyOrigin: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's of earthly origin")),
      ),
      dessert: v.optional(v.pipe(v.boolean(), v.description("Whether it's a dessert"))),
      fruit: v.optional(v.pipe(v.boolean(), v.description("Whether it's a fruit"))),
      herbOrSpice: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's an herb or a spice")),
      ),
      sauce: v.optional(v.pipe(v.boolean(), v.description("Whether it's a sauce"))),
      soup: v.optional(v.pipe(v.boolean(), v.description("Whether it's a soup"))),
      beverage: v.optional(v.pipe(v.boolean(), v.description("Whether it's a beverage"))),
      alcoholicBeverage: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's an alcoholic beverage")),
      ),
      juice: v.optional(v.pipe(v.boolean(), v.description("Whether it's a juice"))),
      tea: v.optional(v.pipe(v.boolean(), v.description("Whether it's a tea"))),
    }),
    v.description('Full food, returned when queried using UID'),
  ),
  v.metadata({ ref: 'FoodFull' }),
)

export type FoodFull = v.InferOutput<typeof FoodFullSchema>

export const FoodBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        foods: v.pipe(
          v.array(FoodBaseSchema),
          v.description('List of foods matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for foods search'),
  ),
  v.metadata({ ref: 'FoodBaseResponse' }),
)

export type FoodBaseResponse = v.InferOutput<typeof FoodBaseResponseSchema>

export const FoodFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ food: FoodFullSchema })),
    v.description('Response object for single food query'),
  ),
  v.metadata({ ref: 'FoodFullResponse' }),
)

export type FoodFullResponse = v.InferOutput<typeof FoodFullResponseSchema>

export const GenreSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uid: v.pipe(v.string(), v.description('Genre unique ID')),
        name: v.pipe(v.string(), v.description('Genre name')),
      }),
    ),
    v.description('Genre of video games'),
  ),
  v.metadata({ ref: 'Genre' }),
)

export type Genre = v.InferOutput<typeof GenreSchema>

export const LiteratureHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Literature unique ID')),
      title: v.pipe(v.string(), v.description('Literature title')),
    }),
    v.description('Header literature, embedded in other objects'),
  ),
  v.metadata({ ref: 'LiteratureHeader' }),
)

export type LiteratureHeader = v.InferOutput<typeof LiteratureHeaderSchema>

export const LiteratureBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Literature unique ID')),
      title: v.pipe(v.string(), v.description('Literature title')),
      earthlyOrigin: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's of earthly origin")),
      ),
      shakespeareanWork: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a Shakespearean work")),
      ),
      report: v.optional(v.pipe(v.boolean(), v.description("Whether it's a report"))),
      scientificLiterature: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a scientific literature")),
      ),
      technicalManual: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a technical manual")),
      ),
      religiousLiterature: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a religious literature")),
      ),
    }),
    v.description('Base literature, returned in search results'),
  ),
  v.metadata({ ref: 'LiteratureBase' }),
)

export type LiteratureBase = v.InferOutput<typeof LiteratureBaseSchema>

export const LiteratureFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Literature unique ID')),
      title: v.pipe(v.string(), v.description('Literature title')),
      earthlyOrigin: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's of earthly origin")),
      ),
      shakespeareanWork: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a Shakespearean work")),
      ),
      report: v.optional(v.pipe(v.boolean(), v.description("Whether it's a report"))),
      scientificLiterature: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a scientific literature")),
      ),
      technicalManual: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a technical manual")),
      ),
      religiousLiterature: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a religious literature")),
      ),
    }),
    v.description('Full literature, returned when queried using UID'),
  ),
  v.metadata({ ref: 'LiteratureFull' }),
)

export type LiteratureFull = v.InferOutput<typeof LiteratureFullSchema>

export const LiteratureBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        literature: v.pipe(
          v.array(LiteratureBaseSchema),
          v.description('List of literature matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for literature search'),
  ),
  v.metadata({ ref: 'LiteratureBaseResponse' }),
)

export type LiteratureBaseResponse = v.InferOutput<typeof LiteratureBaseResponseSchema>

export const LiteratureFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ literature: LiteratureFullSchema })),
    v.description('Response object for single literature query'),
  ),
  v.metadata({ ref: 'LiteratureFullResponse' }),
)

export type LiteratureFullResponse = v.InferOutput<typeof LiteratureFullResponseSchema>

export const LocationHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Location unique ID')),
      name: v.pipe(v.string(), v.description('Location name')),
    }),
    v.description('Header location, embedded in other objects'),
  ),
  v.metadata({ ref: 'LocationHeader' }),
)

export type LocationHeader = v.InferOutput<typeof LocationHeaderSchema>

export const LocationFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Location unique ID')),
      name: v.pipe(v.string(), v.description('Location name')),
      earthlyLocation: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's an earthly location")),
      ),
      fictionalLocation: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a fictional location")),
      ),
      religiousLocation: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a religious location")),
      ),
      geographicalLocation: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a geographical location")),
      ),
      bodyOfWater: v.optional(v.pipe(v.boolean(), v.description("Whether it's a body of water"))),
      country: v.optional(v.pipe(v.boolean(), v.description("Whether it's a country"))),
      subnationalEntity: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a subnational entity")),
      ),
      settlement: v.optional(v.pipe(v.boolean(), v.description("Whether it's a settlement"))),
      usSettlement: v.optional(v.pipe(v.boolean(), v.description("Whether it's a US settlement"))),
      bajoranSettlement: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a Bajoran settlement")),
      ),
      colony: v.optional(v.pipe(v.boolean(), v.description("Whether it's a colony"))),
      landform: v.optional(v.pipe(v.boolean(), v.description("Whether it's a landform"))),
      landmark: v.optional(v.pipe(v.boolean(), v.description("Whether it's a landmark"))),
      road: v.optional(v.pipe(v.boolean(), v.description("Whether it's a road"))),
      structure: v.optional(v.pipe(v.boolean(), v.description("Whether it's a structure"))),
      shipyard: v.optional(v.pipe(v.boolean(), v.description("Whether it's a shipyard"))),
      buildingInterior: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a building interior")),
      ),
      establishment: v.optional(v.pipe(v.boolean(), v.description("Whether it's a establishment"))),
      medicalEstablishment: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a medical establishment")),
      ),
      ds9Establishment: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a DS9 establishment")),
      ),
      school: v.optional(v.pipe(v.boolean(), v.description("Whether it's a school"))),
      mirror: v.optional(
        v.pipe(v.boolean(), v.description('Whether this location is from mirror universe')),
      ),
      alternateReality: v.optional(
        v.pipe(v.boolean(), v.description('Whether this location is from alternate reality')),
      ),
    }),
    v.description('Full location, returned when queried using UID'),
  ),
  v.metadata({ ref: 'LocationFull' }),
)

export type LocationFull = v.InferOutput<typeof LocationFullSchema>

export const LocationBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        locations: v.pipe(
          v.array(LocationBaseSchema),
          v.description('List of locations matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for locations search'),
  ),
  v.metadata({ ref: 'LocationBaseResponse' }),
)

export type LocationBaseResponse = v.InferOutput<typeof LocationBaseResponseSchema>

export const LocationFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ location: LocationFullSchema })),
    v.description('Response object for single location query'),
  ),
  v.metadata({ ref: 'LocationFullResponse' }),
)

export type LocationFullResponse = v.InferOutput<typeof LocationFullResponseSchema>

export const MagazineHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Magazine unique ID')),
      title: v.pipe(v.string(), v.description('Magazine title')),
    }),
    v.description('Header magazine, embedded in other objects'),
  ),
  v.metadata({ ref: 'MagazineHeader' }),
)

export type MagazineHeader = v.InferOutput<typeof MagazineHeaderSchema>

export const MagazineBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Magazine unique ID')),
      title: v.pipe(v.string(), v.description('Magazine title')),
      publishedYear: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Year the magazine was published')),
      ),
      publishedMonth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Month the magazine was published')),
      ),
      publishedDay: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Day the magazine was published')),
      ),
      coverYear: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cover publication year')),
      ),
      coverMonth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cover publication month')),
      ),
      coverDay: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cover publication day')),
      ),
      numberOfPages: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of pages')),
      ),
      issueNumber: v.optional(v.pipe(v.string(), v.description('Magazine issue number'))),
    }),
    v.description('Base magazine, returned in search results'),
  ),
  v.metadata({ ref: 'MagazineBase' }),
)

export type MagazineBase = v.InferOutput<typeof MagazineBaseSchema>

export const MagazineSeriesBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Magazine series unique ID')),
      title: v.pipe(v.string(), v.description('Magazine series title')),
      publishedYearFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year from which the magazine series was published'),
        ),
      ),
      publishedMonthFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month from which the magazine series was published'),
        ),
      ),
      publishedYearTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year to which the magazine series was published'),
        ),
      ),
      publishedMonthTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month to which the magazine series was published'),
        ),
      ),
      numberOfIssues: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of issues')),
      ),
    }),
    v.description('Base magazine series, returned in search results'),
  ),
  v.metadata({ ref: 'MagazineSeriesBase' }),
)

export type MagazineSeriesBase = v.InferOutput<typeof MagazineSeriesBaseSchema>

export const MagazineFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Magazine unique ID')),
      title: v.pipe(v.string(), v.description('Magazine title')),
      publishedYear: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Year the magazine was published')),
      ),
      publishedMonth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Month the magazine was published')),
      ),
      publishedDay: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Day the magazine was published')),
      ),
      coverYear: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cover publication year')),
      ),
      coverMonth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cover publication month')),
      ),
      coverDay: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cover publication day')),
      ),
      numberOfPages: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of pages')),
      ),
      issueNumber: v.optional(v.pipe(v.string(), v.description('Magazine issue number'))),
      magazineSeries: v.optional(
        v.pipe(
          v.array(MagazineSeriesBaseSchema),
          v.description('Magazine series this magazine is included in'),
        ),
      ),
      editors: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Editors involved in the magazine')),
      ),
      publishers: v.optional(
        v.pipe(v.array(CompanyBaseSchema), v.description('Magazine publishers')),
      ),
    }),
    v.description('Full magazine, returned when queried using UID'),
  ),
  v.metadata({ ref: 'MagazineFull' }),
)

export type MagazineFull = v.InferOutput<typeof MagazineFullSchema>

export const MagazineBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        magazines: v.pipe(
          v.array(MagazineBaseSchema),
          v.description('List of magazines matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for magazine search'),
  ),
  v.metadata({ ref: 'MagazineBaseResponse' }),
)

export type MagazineBaseResponse = v.InferOutput<typeof MagazineBaseResponseSchema>

export const MagazineFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ magazine: MagazineFullSchema })),
    v.description('Response object for single magazine query'),
  ),
  v.metadata({ ref: 'MagazineFullResponse' }),
)

export type MagazineFullResponse = v.InferOutput<typeof MagazineFullResponseSchema>

export const MagazineSeriesHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Magazine series unique ID')),
      title: v.pipe(v.string(), v.description('Magazine series title')),
    }),
    v.description('Header book series, embedded in other objects'),
  ),
  v.metadata({ ref: 'MagazineSeriesHeader' }),
)

export type MagazineSeriesHeader = v.InferOutput<typeof MagazineSeriesHeaderSchema>

export const MagazineSeriesFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Magazine series unique ID')),
      title: v.pipe(v.string(), v.description('Magazine series title')),
      publishedYearFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year from which the magazine series was published'),
        ),
      ),
      publishedMonthFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month from which the magazine series was published'),
        ),
      ),
      publishedYearTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year to which the magazine series was published'),
        ),
      ),
      publishedMonthTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Month to which the magazine series was published'),
        ),
      ),
      numberOfIssues: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of issues')),
      ),
      publishers: v.optional(
        v.pipe(
          v.array(CompanyBaseSchema),
          v.description('Companies that published this magazine series'),
        ),
      ),
      editors: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Editors involved in the magazine series')),
      ),
      magazines: v.optional(
        v.pipe(
          v.array(MagazineBaseSchema),
          v.description('Magazines included in this magazine series'),
        ),
      ),
    }),
    v.description('Full magazine series, returned when queried using UID'),
  ),
  v.metadata({ ref: 'MagazineSeriesFull' }),
)

export type MagazineSeriesFull = v.InferOutput<typeof MagazineSeriesFullSchema>

export const MagazineSeriesBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        magazineSeries: v.pipe(
          v.array(MagazineSeriesBaseSchema),
          v.description('List of magazine series matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for magazine series search'),
  ),
  v.metadata({ ref: 'MagazineSeriesBaseResponse' }),
)

export type MagazineSeriesBaseResponse = v.InferOutput<typeof MagazineSeriesBaseResponseSchema>

export const MagazineSeriesFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ magazineSeries: MagazineSeriesFullSchema })),
    v.description('Response object for single magazine series query'),
  ),
  v.metadata({ ref: 'MagazineSeriesFullResponse' }),
)

export type MagazineSeriesFullResponse = v.InferOutput<typeof MagazineSeriesFullResponseSchema>

export const MaterialHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Material unique ID')),
      name: v.pipe(v.string(), v.description('Material name')),
    }),
    v.description('Header material, embedded in other objects'),
  ),
  v.metadata({ ref: 'MaterialHeader' }),
)

export type MaterialHeader = v.InferOutput<typeof MaterialHeaderSchema>

export const MaterialBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Material unique ID')),
      name: v.pipe(v.string(), v.description('Material name')),
      chemicalCompound: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a chemical compound")),
      ),
      biochemicalCompound: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a biochemical compound")),
      ),
      drug: v.optional(v.pipe(v.boolean(), v.description("Whether it's a drug"))),
      poisonousSubstance: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a poisonous substance")),
      ),
      explosive: v.optional(v.pipe(v.boolean(), v.description("Whether it's an explosive"))),
      gemstone: v.optional(v.pipe(v.boolean(), v.description("Whether it's a gemstone"))),
      alloyOrComposite: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's an alloy or a composite")),
      ),
      fuel: v.optional(v.pipe(v.boolean(), v.description("Whether it's a fuel"))),
      mineral: v.optional(v.pipe(v.boolean(), v.description("Whether it's a mineral"))),
      preciousMaterial: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a precious material")),
      ),
    }),
    v.description('Base material, returned in search results'),
  ),
  v.metadata({ ref: 'MaterialBase' }),
)

export type MaterialBase = v.InferOutput<typeof MaterialBaseSchema>

export const MaterialFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Material unique ID')),
      name: v.pipe(v.string(), v.description('Material name')),
      chemicalCompound: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a chemical compound")),
      ),
      biochemicalCompound: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a biochemical compound")),
      ),
      drug: v.optional(v.pipe(v.boolean(), v.description("Whether it's a drug"))),
      poisonousSubstance: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a poisonous substance")),
      ),
      explosive: v.optional(v.pipe(v.boolean(), v.description("Whether it's an explosive"))),
      gemstone: v.optional(v.pipe(v.boolean(), v.description("Whether it's a gemstone"))),
      alloyOrComposite: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's an alloy or a composite")),
      ),
      fuel: v.optional(v.pipe(v.boolean(), v.description("Whether it's a fuel"))),
      mineral: v.optional(v.pipe(v.boolean(), v.description("Whether it's a mineral"))),
      preciousMaterial: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a precious material")),
      ),
    }),
    v.description('Full material, returned when queried using UID'),
  ),
  v.metadata({ ref: 'MaterialFull' }),
)

export type MaterialFull = v.InferOutput<typeof MaterialFullSchema>

export const MaterialBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        materials: v.pipe(
          v.array(MaterialBaseSchema),
          v.description('List of materials matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for materials search'),
  ),
  v.metadata({ ref: 'MaterialBaseResponse' }),
)

export type MaterialBaseResponse = v.InferOutput<typeof MaterialBaseResponseSchema>

export const MaterialFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ material: MaterialFullSchema })),
    v.description('Response object for single material query'),
  ),
  v.metadata({ ref: 'MaterialFullResponse' }),
)

export type MaterialFullResponse = v.InferOutput<typeof MaterialFullResponseSchema>

export const MedicalConditionHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Medical condition unique ID')),
      name: v.pipe(v.string(), v.description('Medical condition name')),
    }),
    v.description('Header medical condition, embedded in other objects'),
  ),
  v.metadata({ ref: 'MedicalConditionHeader' }),
)

export type MedicalConditionHeader = v.InferOutput<typeof MedicalConditionHeaderSchema>

export const MedicalConditionBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Medical condition unique ID')),
      name: v.pipe(v.string(), v.description('Medical condition name')),
      psychologicalCondition: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a psychological condition")),
      ),
    }),
    v.description('Base medical condition, returned in search results'),
  ),
  v.metadata({ ref: 'MedicalConditionBase' }),
)

export type MedicalConditionBase = v.InferOutput<typeof MedicalConditionBaseSchema>

export const MedicalConditionFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Medical condition unique ID')),
      name: v.pipe(v.string(), v.description('Medical condition name')),
      psychologicalCondition: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a psychological condition")),
      ),
    }),
    v.description('Full medical condition, returned when queried using UID'),
  ),
  v.metadata({ ref: 'MedicalConditionFull' }),
)

export type MedicalConditionFull = v.InferOutput<typeof MedicalConditionFullSchema>

export const MedicalConditionBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        medicalConditions: v.pipe(
          v.array(MedicalConditionBaseSchema),
          v.description('List of medical conditions matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for medical conditions search'),
  ),
  v.metadata({ ref: 'MedicalConditionBaseResponse' }),
)

export type MedicalConditionBaseResponse = v.InferOutput<typeof MedicalConditionBaseResponseSchema>

export const MedicalConditionFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ medicalCondition: MedicalConditionFullSchema })),
    v.description('Response object for single medical condition query'),
  ),
  v.metadata({ ref: 'MedicalConditionFullResponse' }),
)

export type MedicalConditionFullResponse = v.InferOutput<typeof MedicalConditionFullResponseSchema>

export const MovieHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Movie unique ID')),
      title: v.pipe(v.string(), v.description('Movie title')),
    }),
    v.description('Header movie, embedded in other objects'),
  ),
  v.metadata({ ref: 'MovieHeader' }),
)

export type MovieHeader = v.InferOutput<typeof MovieHeaderSchema>

export const MovieFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Movie unique ID')),
      title: v.pipe(v.string(), v.description('Movie title')),
      mainDirector: v.optional(StaffBaseSchema),
      titleBulgarian: v.optional(v.pipe(v.string(), v.description('Movie title in Bulgarian'))),
      titleCatalan: v.optional(v.pipe(v.string(), v.description('Movie title in Catalan'))),
      titleChineseTraditional: v.optional(
        v.pipe(v.string(), v.description('Movie title in Chinese traditional')),
      ),
      titleGerman: v.optional(v.pipe(v.string(), v.description('Movie title in German'))),
      titleItalian: v.optional(v.pipe(v.string(), v.description('Movie title in Italian'))),
      titleJapanese: v.optional(v.pipe(v.string(), v.description('Movie title in Japanese'))),
      titlePolish: v.optional(v.pipe(v.string(), v.description('Movie title in Polish'))),
      titleRussian: v.optional(v.pipe(v.string(), v.description('Movie title in Russian'))),
      titleSerbian: v.optional(v.pipe(v.string(), v.description('Movie title in Serbian'))),
      titleSpanish: v.optional(v.pipe(v.string(), v.description('Movie title in Spanish'))),
      stardateFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Starting stardate of movie story'),
        ),
      ),
      stardateTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Ending stardate of movie story'),
        ),
      ),
      yearFrom: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Starting year of movie story')),
      ),
      yearTo: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Ending year of movie story')),
      ),
      usReleaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date the movie was first released in the United States'),
        ),
      ),
      writers: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Writers involved in the movie')),
      ),
      screenplayAuthors: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Screenplay authors involved in the movie')),
      ),
      storyAuthors: v.optional(
        v.pipe(
          v.array(StaffBaseSchema),
          v.description('Story authors authors involved in the movie'),
        ),
      ),
      directors: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Directors authors involved in the movie')),
      ),
      producers: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Producers authors involved in the movie')),
      ),
      staff: v.optional(
        v.pipe(v.array(StaffBaseSchema), v.description('Other staff involved in the movie')),
      ),
      performers: v.optional(
        v.pipe(v.array(PerformerBaseSchema), v.description('Performers appearing in the movie')),
      ),
      stuntPerformers: v.optional(
        v.pipe(
          v.array(PerformerBaseSchema),
          v.description('Stunt performers appearing in the movie'),
        ),
      ),
      standInPerformers: v.optional(
        v.pipe(
          v.array(PerformerBaseSchema),
          v.description('Stand-in performers appearing in the movie'),
        ),
      ),
      characters: v.optional(
        v.pipe(v.array(CharacterBaseSchema), v.description('Characters appearing in the movie')),
      ),
    }),
    v.description('Full movie, returned when queried using UID'),
  ),
  v.metadata({ ref: 'MovieFull' }),
)

export type MovieFull = v.InferOutput<typeof MovieFullSchema>

export const MovieBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        movies: v.pipe(
          v.array(MovieBaseSchema),
          v.description('List of movies matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for movies search'),
  ),
  v.metadata({ ref: 'MovieBaseResponse' }),
)

export type MovieBaseResponse = v.InferOutput<typeof MovieBaseResponseSchema>

export const MovieFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ movie: MovieFullSchema })),
    v.description('Response object for single movie query'),
  ),
  v.metadata({ ref: 'MovieFullResponse' }),
)

export type MovieFullResponse = v.InferOutput<typeof MovieFullResponseSchema>

export const OccupationHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Occupation unique ID')),
      name: v.pipe(v.string(), v.description('Occupation name')),
    }),
    v.description('Header occupation, embedded in other objects'),
  ),
  v.metadata({ ref: 'OccupationHeader' }),
)

export type OccupationHeader = v.InferOutput<typeof OccupationHeaderSchema>

export const OccupationFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Occupation unique ID')),
      name: v.pipe(v.string(), v.description('Occupation name')),
      legalOccupation: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a legal occupation")),
      ),
      medicalOccupation: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a medical occupation")),
      ),
      scientificOccupation: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a scientific occupation")),
      ),
      characters: v.optional(
        v.pipe(v.array(CharacterBaseSchema), v.description('Characters with this occupation')),
      ),
    }),
    v.description('Full occupation, returned when queried using UID'),
  ),
  v.metadata({ ref: 'OccupationFull' }),
)

export type OccupationFull = v.InferOutput<typeof OccupationFullSchema>

export const OccupationBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        occupations: v.pipe(
          v.array(OccupationBaseSchema),
          v.description('List of occupations matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for occupations search'),
  ),
  v.metadata({ ref: 'OccupationBaseResponse' }),
)

export type OccupationBaseResponse = v.InferOutput<typeof OccupationBaseResponseSchema>

export const OccupationFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ occupation: OccupationFullSchema })),
    v.description('Response object for single occupation query'),
  ),
  v.metadata({ ref: 'OccupationFullResponse' }),
)

export type OccupationFullResponse = v.InferOutput<typeof OccupationFullResponseSchema>

export const OrganizationHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Organization unique ID')),
      name: v.pipe(v.string(), v.description('Organization name')),
    }),
    v.description('Header organization, embedded in other objects'),
  ),
  v.metadata({ ref: 'OrganizationHeader' }),
)

export type OrganizationHeader = v.InferOutput<typeof OrganizationHeaderSchema>

export const OrganizationFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Organization unique ID')),
      name: v.pipe(v.string(), v.description('Organization name')),
      government: v.optional(v.pipe(v.boolean(), v.description("Whether it's a government"))),
      intergovernmentalOrganization: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's an intergovernmental organization")),
      ),
      researchOrganization: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a research organization")),
      ),
      sportOrganization: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a sport organization")),
      ),
      medicalOrganization: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a medical organization")),
      ),
      militaryOrganization: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a military organization")),
      ),
      militaryUnit: v.optional(v.pipe(v.boolean(), v.description("Whether it's a military unit"))),
      governmentAgency: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a government agency")),
      ),
      lawEnforcementAgency: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a law enforcement agency")),
      ),
      prisonOrPenalColony: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a prison or penal colony")),
      ),
      mirror: v.optional(
        v.pipe(v.boolean(), v.description('Whether this organization is from mirror universe')),
      ),
      alternateReality: v.optional(
        v.pipe(v.boolean(), v.description('Whether this organization is from alternate reality')),
      ),
      characters: v.optional(
        v.pipe(
          v.array(CharacterBaseSchema),
          v.description('Characters belonging to this organization'),
        ),
      ),
    }),
    v.description('Full organization, returned when queried using UID'),
  ),
  v.metadata({ ref: 'OrganizationFull' }),
)

export type OrganizationFull = v.InferOutput<typeof OrganizationFullSchema>

export const OrganizationBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        organizations: v.pipe(
          v.array(OrganizationBaseSchema),
          v.description('List of organizations matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for organizations search'),
  ),
  v.metadata({ ref: 'OrganizationBaseResponse' }),
)

export type OrganizationBaseResponse = v.InferOutput<typeof OrganizationBaseResponseSchema>

export const OrganizationFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ organization: OrganizationFullSchema })),
    v.description('Response object for single organization query'),
  ),
  v.metadata({ ref: 'OrganizationFullResponse' }),
)

export type OrganizationFullResponse = v.InferOutput<typeof OrganizationFullResponseSchema>

export const PerformerHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Performer unique ID')),
      name: v.pipe(v.string(), v.description('Performer name')),
    }),
    v.description('Header performer, embedded in other objects'),
  ),
  v.metadata({ ref: 'PerformerHeader' }),
)

export type PerformerHeader = v.InferOutput<typeof PerformerHeaderSchema>

export const PerformerFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Performer unique ID')),
      name: v.pipe(v.string(), v.description('Performer name')),
      birthName: v.optional(v.pipe(v.string(), v.description('Performer birth name'))),
      gender: v.optional(GenderSchema),
      dateOfBirth: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date the performer was born'),
        ),
      ),
      placeOfBirth: v.optional(v.pipe(v.string(), v.description('Place the performer was born'))),
      dateOfDeath: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date the performer died'),
        ),
      ),
      placeOfDeath: v.optional(v.pipe(v.string(), v.description('Place the performer died'))),
      animalPerformer: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's an animal performer")),
      ),
      disPerformer: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Whether it's a performer that appeared in Star Trek: Discovery"),
        ),
      ),
      ds9Performer: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Whether it's a performer that appeared in Star Trek: Deep Space Nine"),
        ),
      ),
      entPerformer: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Whether it's a performer that appeared in Star Trek: Enterprise"),
        ),
      ),
      filmPerformer: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Whether it's a performer that appeared in a Star Trek movie"),
        ),
      ),
      standInPerformer: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a stand-in performer")),
      ),
      stuntPerformer: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a stunt performer")),
      ),
      tasPerformer: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Whether it's a performer that appeared in Star Trek: The Animated Series"),
        ),
      ),
      tngPerformer: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Whether it's a performer that appeared in Star Trek: The Next Generation"),
        ),
      ),
      tosPerformer: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Whether it's a performer that appeared in Star Trek: The Original Series"),
        ),
      ),
      videoGamePerformer: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a video game performer")),
      ),
      voicePerformer: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a voice performer")),
      ),
      voyPerformer: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Whether it's a performer that appeared in Star Trek: Voyager"),
        ),
      ),
      episodesPerformances: v.optional(
        v.pipe(
          v.array(EpisodeBaseSchema),
          v.description('Episodes in which this person appeared as a performer'),
        ),
      ),
      episodesStuntPerformances: v.optional(
        v.pipe(
          v.array(EpisodeBaseSchema),
          v.description('Episodes in which this person appeared as a stunt performer'),
        ),
      ),
      episodesStandInPerformances: v.optional(
        v.pipe(
          v.array(EpisodeBaseSchema),
          v.description('Episodes in which this person appeared as a stand-in performer'),
        ),
      ),
      moviesPerformances: v.optional(
        v.pipe(
          v.array(MovieBaseSchema),
          v.description('Movies in which this person appeared as a performer'),
        ),
      ),
      moviesStuntPerformances: v.optional(
        v.pipe(
          v.array(MovieBaseSchema),
          v.description('Movies in which this person appeared as a stunt performer'),
        ),
      ),
      moviesStandInPerformances: v.optional(
        v.pipe(
          v.array(MovieBaseSchema),
          v.description('Movies in which this person appeared as a stand-in performer'),
        ),
      ),
      characters: v.optional(
        v.pipe(v.array(CharacterBaseSchema), v.description('Characters played by this performer')),
      ),
    }),
    v.description('Full performer, returned when queried using UID'),
  ),
  v.metadata({ ref: 'PerformerFull' }),
)

export type PerformerFull = v.InferOutput<typeof PerformerFullSchema>

export const PerformerBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        performers: v.pipe(
          v.array(PerformerBaseSchema),
          v.description('List of performers matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for performers search'),
  ),
  v.metadata({ ref: 'PerformerBaseResponse' }),
)

export type PerformerBaseResponse = v.InferOutput<typeof PerformerBaseResponseSchema>

export const PerformerFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ performer: PerformerFullSchema })),
    v.description('Response object for single performer query'),
  ),
  v.metadata({ ref: 'PerformerFullResponse' }),
)

export type PerformerFullResponse = v.InferOutput<typeof PerformerFullResponseSchema>

export const PlatformSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uid: v.pipe(v.string(), v.description('Platform unique ID')),
        name: v.pipe(v.string(), v.description('Platform name')),
      }),
    ),
    v.description('Platform of video games'),
  ),
  v.metadata({ ref: 'Platform' }),
)

export type Platform = v.InferOutput<typeof PlatformSchema>

export const ProductionRunUnitSchema = v.pipe(
  v.pipe(v.picklist(['BOX', 'SET']), v.description('Production run unit')),
  v.metadata({ ref: 'ProductionRunUnit' }),
)

export type ProductionRunUnit = v.InferOutput<typeof ProductionRunUnitSchema>

export const SeasonFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Season unique ID')),
      title: v.pipe(v.string(), v.description('Season title')),
      series: v.optional(SeriesBaseSchema),
      seasonNumber: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Season number in series')),
      ),
      numberOfEpisodes: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of episodes in this season')),
      ),
      episodes: v.optional(
        v.pipe(v.array(EpisodeBaseSchema), v.description('Episodes in this season')),
      ),
    }),
    v.description('Full location, returned when queried using UID'),
  ),
  v.metadata({ ref: 'SeasonFull' }),
)

export type SeasonFull = v.InferOutput<typeof SeasonFullSchema>

export const SeasonBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        seasons: v.pipe(
          v.array(SeasonBaseSchema),
          v.description('List of seasons matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for seasons search'),
  ),
  v.metadata({ ref: 'SeasonBaseResponse' }),
)

export type SeasonBaseResponse = v.InferOutput<typeof SeasonBaseResponseSchema>

export const SeasonFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ season: SeasonFullSchema })),
    v.description('Response object for single season query'),
  ),
  v.metadata({ ref: 'SeasonFullResponse' }),
)

export type SeasonFullResponse = v.InferOutput<typeof SeasonFullResponseSchema>

export const SeriesFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Series unique ID')),
      title: v.pipe(v.string(), v.description('Series title')),
      abbreviation: v.pipe(v.string(), v.description('Series abbreviation')),
      productionStartYear: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Year the series production started'),
        ),
      ),
      productionEndYear: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Year the series production ended')),
      ),
      originalRunStartDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date the series originally ran from'),
        ),
      ),
      originalRunEndDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date the series originally ran to'),
        ),
      ),
      seasonsCount: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of seasons')),
      ),
      episodesCount: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of episodes')),
      ),
      featureLengthEpisodesCount: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of feature length episodes')),
      ),
      productionCompany: v.optional(CompanyBaseSchema),
      originalBroadcaster: v.optional(CompanyBaseSchema),
      episodes: v.optional(
        v.pipe(v.array(EpisodeBaseSchema), v.description('Episodes in the series')),
      ),
      seasons: v.optional(
        v.pipe(v.array(SeasonBaseSchema), v.description('Seasons in the series')),
      ),
    }),
    v.description('Full series, returned when queried using UID'),
  ),
  v.metadata({ ref: 'SeriesFull' }),
)

export type SeriesFull = v.InferOutput<typeof SeriesFullSchema>

export const SeriesBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        series: v.pipe(
          v.array(SeriesBaseSchema),
          v.description('List of series matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for series search'),
  ),
  v.metadata({ ref: 'SeriesBaseResponse' }),
)

export type SeriesBaseResponse = v.InferOutput<typeof SeriesBaseResponseSchema>

export const SeriesFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ series: SeriesFullSchema })),
    v.description('Response object for single series query'),
  ),
  v.metadata({ ref: 'SeriesFullResponse' }),
)

export type SeriesFullResponse = v.InferOutput<typeof SeriesFullResponseSchema>

export const SoundtrackHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Soundtrack unique ID')),
      title: v.pipe(v.string(), v.description('Soundtrack title')),
    }),
    v.description('Header soundtrack, embedded in other objects'),
  ),
  v.metadata({ ref: 'SoundtrackHeader' }),
)

export type SoundtrackHeader = v.InferOutput<typeof SoundtrackHeaderSchema>

export const SoundtrackBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Soundtrack unique ID')),
      title: v.pipe(v.string(), v.description('Soundtrack title')),
      releaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Release date'),
        ),
      ),
      length: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Length, in seconds')),
      ),
    }),
    v.description('Base soundtrack, returned in search results'),
  ),
  v.metadata({ ref: 'SoundtrackBase' }),
)

export type SoundtrackBase = v.InferOutput<typeof SoundtrackBaseSchema>

export const SoundtrackFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Soundtrack unique ID')),
      title: v.pipe(v.string(), v.description('Soundtrack title')),
      releaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Release date'),
        ),
      ),
      length: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Length, in seconds')),
      ),
      labels: v.optional(
        v.pipe(v.array(CompanyBaseSchema), v.description('Labels this soundtrack was relesed by')),
      ),
      composers: v.optional(v.pipe(v.array(StaffBaseSchema), v.description('Composers'))),
      contributors: v.optional(
        v.pipe(
          v.array(StaffBaseSchema),
          v.description('Other musicians that contributed to this soundtrack'),
        ),
      ),
      orchestrators: v.optional(v.pipe(v.array(StaffBaseSchema), v.description('Orchestrators'))),
      references: v.optional(v.pipe(v.array(ReferenceSchema), v.description('References'))),
    }),
    v.description('Full soundtrack, returned when queried using UID'),
  ),
  v.metadata({ ref: 'SoundtrackFull' }),
)

export type SoundtrackFull = v.InferOutput<typeof SoundtrackFullSchema>

export const SoundtrackBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        soundtracks: v.pipe(
          v.array(SoundtrackBaseSchema),
          v.description('List of soundtracks matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for soundtracks search'),
  ),
  v.metadata({ ref: 'SoundtrackBaseResponse' }),
)

export type SoundtrackBaseResponse = v.InferOutput<typeof SoundtrackBaseResponseSchema>

export const SoundtrackFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ soundtrack: SoundtrackFullSchema })),
    v.description('Response object for single soundtrack query'),
  ),
  v.metadata({ ref: 'SoundtrackFullResponse' }),
)

export type SoundtrackFullResponse = v.InferOutput<typeof SoundtrackFullResponseSchema>

export const SpacecraftHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Spacecraft unique ID')),
      name: v.pipe(v.string(), v.description('Spacecraft name')),
    }),
    v.description('Header spacecraft, embedded in other objects'),
  ),
  v.metadata({ ref: 'SpacecraftHeader' }),
)

export type SpacecraftHeader = v.InferOutput<typeof SpacecraftHeaderSchema>

export const SpacecraftClassHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Spacecraft class unique ID')),
      name: v.pipe(v.string(), v.description('Spacecraft class name')),
    }),
    v.description('Header spacecraft class, embedded in other objects'),
  ),
  v.metadata({ ref: 'SpacecraftClassHeader' }),
)

export type SpacecraftClassHeader = v.InferOutput<typeof SpacecraftClassHeaderSchema>

export const SpacecraftBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Spacecraft unique ID')),
      name: v.pipe(v.string(), v.description('Spacecraft name')),
      registry: v.optional(v.pipe(v.string(), v.description('Spacecraft registry'))),
      status: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Status of a spacecraft (in prime reality, if spacecraft was in more than one realities)',
          ),
        ),
      ),
      dateStatus: v.optional(
        v.pipe(v.string(), v.description('Date the spacecraft status was last known')),
      ),
      spacecraftClass: v.optional(SpacecraftClassHeaderSchema),
      owner: v.optional(OrganizationHeaderSchema),
      operator: v.optional(OrganizationHeaderSchema),
    }),
    v.description('Base spacecraft, returned in search results'),
  ),
  v.metadata({ ref: 'SpacecraftBase' }),
)

export type SpacecraftBase = v.InferOutput<typeof SpacecraftBaseSchema>

export const SpeciesHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Species unique ID')),
      name: v.pipe(v.string(), v.description('Species name')),
    }),
    v.description('Header species, embedded in other objects'),
  ),
  v.metadata({ ref: 'SpeciesHeader' }),
)

export type SpeciesHeader = v.InferOutput<typeof SpeciesHeaderSchema>

export const SpacecraftClassBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Spacecraft class unique ID')),
      name: v.pipe(v.string(), v.description('Spacecraft class name')),
      numberOfDecks: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of decks')),
      ),
      warpCapable: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a warp-capable spacecraft class")),
      ),
      alternateReality: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this spacecraft class is from alternate reality'),
        ),
      ),
      activeFrom: v.optional(
        v.pipe(v.string(), v.description('Starting period when this spacecraft class was in use')),
      ),
      activeTo: v.optional(
        v.pipe(v.string(), v.description('Ending period when this spacecraft class was in use')),
      ),
      species: v.optional(SpeciesHeaderSchema),
      owner: v.optional(OrganizationHeaderSchema),
      operator: v.optional(OrganizationHeaderSchema),
      affiliation: v.optional(OrganizationHeaderSchema),
    }),
    v.description('Base spacecraft class, returned in search results'),
  ),
  v.metadata({ ref: 'SpacecraftClassBase' }),
)

export type SpacecraftClassBase = v.InferOutput<typeof SpacecraftClassBaseSchema>

export const SpacecraftTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uid: v.pipe(v.string(), v.description('Spacecraft type unique ID')),
        name: v.pipe(v.string(), v.description('Spacecraft type name')),
      }),
    ),
    v.description('Rating of video release, etc.'),
  ),
  v.metadata({ ref: 'SpacecraftType' }),
)

export type SpacecraftType = v.InferOutput<typeof SpacecraftTypeSchema>

export const SpacecraftFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Spacecraft unique ID')),
      name: v.pipe(v.string(), v.description('Spacecraft name')),
      registry: v.optional(v.pipe(v.string(), v.description('Spacecraft registry'))),
      status: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Status of a spacecraft (in prime reality, if spacecraft was in more than one realities)',
          ),
        ),
      ),
      dateStatus: v.optional(
        v.pipe(v.string(), v.description('Date the spacecraft status was last known')),
      ),
      spacecraftClass: v.optional(SpacecraftClassBaseSchema),
      owner: v.optional(OrganizationBaseSchema),
      operator: v.optional(OrganizationBaseSchema),
      spacecraftTypes: v.optional(
        v.pipe(v.array(SpacecraftTypeSchema), v.description('Spacecraft types')),
      ),
    }),
    v.description('Full spacecraft, returned when queried using UID'),
  ),
  v.metadata({ ref: 'SpacecraftFull' }),
)

export type SpacecraftFull = v.InferOutput<typeof SpacecraftFullSchema>

export const SpacecraftBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        spacecrafts: v.pipe(
          v.array(SpacecraftBaseSchema),
          v.description('List of spacecrafts matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for spacecrafts search'),
  ),
  v.metadata({ ref: 'SpacecraftBaseResponse' }),
)

export type SpacecraftBaseResponse = v.InferOutput<typeof SpacecraftBaseResponseSchema>

export const SpacecraftFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ spacecraft: SpacecraftFullSchema })),
    v.description('Response object for single spacecraft query'),
  ),
  v.metadata({ ref: 'SpacecraftFullResponse' }),
)

export type SpacecraftFullResponse = v.InferOutput<typeof SpacecraftFullResponseSchema>

export const SpacecraftClassFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Spacecraft class unique ID')),
      name: v.pipe(v.string(), v.description('Spacecraft class name')),
      numberOfDecks: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of decks')),
      ),
      warpCapable: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a warp-capable spacecraft class")),
      ),
      alternateReality: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this spacecraft class is from alternate reality'),
        ),
      ),
      activeFrom: v.optional(
        v.pipe(v.string(), v.description('Starting period when this spacecraft class was in use')),
      ),
      activeTo: v.optional(
        v.pipe(v.string(), v.description('Ending period when this spacecraft class was in use')),
      ),
      species: v.optional(SpeciesHeaderSchema),
      owner: v.optional(OrganizationBaseSchema),
      operator: v.optional(OrganizationBaseSchema),
      affiliation: v.optional(OrganizationBaseSchema),
      spacecraftTypes: v.optional(
        v.pipe(v.array(SpacecraftTypeSchema), v.description('Spacecraft types')),
      ),
      spacecrafts: v.optional(v.pipe(v.array(SpacecraftBaseSchema), v.description('Spacecrafts'))),
    }),
    v.description('Full spacecraft class, returned when queried using UID'),
  ),
  v.metadata({ ref: 'SpacecraftClassFull' }),
)

export type SpacecraftClassFull = v.InferOutput<typeof SpacecraftClassFullSchema>

export const SpacecraftClassBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        spacecraftClasses: v.pipe(
          v.array(SpacecraftClassBaseSchema),
          v.description('List of spacecraft classes matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for spacecraft classes search'),
  ),
  v.metadata({ ref: 'SpacecraftClassBaseResponse' }),
)

export type SpacecraftClassBaseResponse = v.InferOutput<typeof SpacecraftClassBaseResponseSchema>

export const SpacecraftClassFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ spacecraftClass: SpacecraftClassFullSchema })),
    v.description('Response object for single spacecraft class query'),
  ),
  v.metadata({ ref: 'SpacecraftClassFullResponse' }),
)

export type SpacecraftClassFullResponse = v.InferOutput<typeof SpacecraftClassFullResponseSchema>

export const SpeciesBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Species unique ID')),
      name: v.pipe(v.string(), v.description('Species name')),
      homeworld: v.optional(AstronomicalObjectHeaderSchema),
      quadrant: v.optional(AstronomicalObjectHeaderSchema),
      extinctSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's an extinct species")),
      ),
      warpCapableSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a warp-capable species")),
      ),
      extraGalacticSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's an extra-galactic species")),
      ),
      humanoidSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a humanoid species")),
      ),
      reptilianSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a reptilian species")),
      ),
      nonCorporealSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a non-corporeal species")),
      ),
      shapeshiftingSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a shapeshifting species")),
      ),
      spaceborneSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a spaceborne species")),
      ),
      telepathicSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a telepathic species")),
      ),
      transDimensionalSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a trans-dimensional species")),
      ),
      unnamedSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a unnamed species")),
      ),
      alternateReality: v.optional(
        v.pipe(v.boolean(), v.description('Whether this species is from alternate reality')),
      ),
    }),
    v.description('Base species, returned in search results'),
  ),
  v.metadata({ ref: 'SpeciesBase' }),
)

export type SpeciesBase = v.InferOutput<typeof SpeciesBaseSchema>

export const SpeciesFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Species unique ID')),
      name: v.pipe(v.string(), v.description('Species name')),
      homeworld: v.optional(AstronomicalObjectBaseSchema),
      quadrant: v.optional(AstronomicalObjectBaseSchema),
      extinctSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's an extinct species")),
      ),
      warpCapableSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a warp-capable species")),
      ),
      extraGalacticSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's an extra-galactic species")),
      ),
      humanoidSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a humanoid species")),
      ),
      reptilianSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a reptilian species")),
      ),
      nonCorporealSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a non-corporeal species")),
      ),
      shapeshiftingSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a shapeshifting species")),
      ),
      spaceborneSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a spaceborne species")),
      ),
      telepathicSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a telepathic species")),
      ),
      transDimensionalSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a trans-dimensional species")),
      ),
      unnamedSpecies: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a unnamed species")),
      ),
      alternateReality: v.optional(
        v.pipe(v.boolean(), v.description('Whether this species is from alternate reality')),
      ),
      characters: v.optional(
        v.pipe(v.array(CharacterBaseSchema), v.description('Characters belonging to the species')),
      ),
    }),
    v.description('Full species, returned when queried using UID'),
  ),
  v.metadata({ ref: 'SpeciesFull' }),
)

export type SpeciesFull = v.InferOutput<typeof SpeciesFullSchema>

export const SpeciesBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        species: v.pipe(
          v.array(SpeciesBaseSchema),
          v.description('List of species matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for species search'),
  ),
  v.metadata({ ref: 'SpeciesBaseResponse' }),
)

export type SpeciesBaseResponse = v.InferOutput<typeof SpeciesBaseResponseSchema>

export const SpeciesFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ species: SpeciesFullSchema })),
    v.description('Response object for single species query'),
  ),
  v.metadata({ ref: 'SpeciesFullResponse' }),
)

export type SpeciesFullResponse = v.InferOutput<typeof SpeciesFullResponseSchema>

export const StaffFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Staff unique ID')),
      name: v.pipe(v.string(), v.description('Staff name')),
      birthName: v.optional(v.pipe(v.string(), v.description('Staff birth name'))),
      gender: v.optional(GenderSchema),
      dateOfBirth: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date the staff was born'),
        ),
      ),
      placeOfBirth: v.optional(v.pipe(v.string(), v.description('Place the staff was born'))),
      dateOfDeath: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Date the staff died'),
        ),
      ),
      placeOfDeath: v.optional(v.pipe(v.string(), v.description('Place the staff died'))),
      artDepartment: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is from art department')),
      ),
      artDirector: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is an art director')),
      ),
      productionDesigner: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a production designer')),
      ),
      cameraAndElectricalDepartment: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this person is from camera and electrical department'),
        ),
      ),
      cinematographer: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a cinematographer')),
      ),
      castingDepartment: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is from casting department')),
      ),
      costumeDepartment: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is from costume department')),
      ),
      costumeDesigner: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a custume designer')),
      ),
      director: v.optional(v.pipe(v.boolean(), v.description('Whether this person is a director'))),
      assistantOrSecondUnitDirector: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this person is an assistant or secound unit director director'),
        ),
      ),
      exhibitAndAttractionStaff: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this person is an exhibit and attraction staff'),
        ),
      ),
      filmEditor: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a film editor')),
      ),
      linguist: v.optional(v.pipe(v.boolean(), v.description('Whether this person is a linguist'))),
      locationStaff: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a location staff')),
      ),
      makeupStaff: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a make-up staff')),
      ),
      musicDepartment: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is from music department')),
      ),
      composer: v.optional(v.pipe(v.boolean(), v.description('Whether this person is a composer'))),
      personalAssistant: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a personal assistant')),
      ),
      producer: v.optional(v.pipe(v.boolean(), v.description('Whether this person is a producer'))),
      productionAssociate: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a production associate')),
      ),
      productionStaff: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a production staff')),
      ),
      publicationStaff: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a publication staff')),
      ),
      scienceConsultant: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a science consultant')),
      ),
      soundDepartment: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is from sound department')),
      ),
      specialAndVisualEffectsStaff: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this person is a special and visual effects staff'),
        ),
      ),
      author: v.optional(v.pipe(v.boolean(), v.description('Whether this person is an author'))),
      audioAuthor: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is an audio author')),
      ),
      calendarArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a calendar artist')),
      ),
      comicArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a comic artist')),
      ),
      comicAuthor: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a comic author')),
      ),
      comicColorArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a comic color artist')),
      ),
      comicInteriorArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a comic interior artist')),
      ),
      comicInkArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a comic ink artist')),
      ),
      comicPencilArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a comic pencil artist')),
      ),
      comicLetterArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a comic letter artist')),
      ),
      comicStripArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a comic strip artist')),
      ),
      gameArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a game artist')),
      ),
      gameAuthor: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a game author')),
      ),
      novelArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a novel artist')),
      ),
      novelAuthor: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a novel author')),
      ),
      referenceArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a reference artist')),
      ),
      referenceAuthor: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a reference author')),
      ),
      publicationArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a publication artist')),
      ),
      publicationDesigner: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a publication designer')),
      ),
      publicationEditor: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a publication editor')),
      ),
      publicityArtist: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a publicity artist')),
      ),
      cbsDigitalStaff: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a part of CBS digital staff')),
      ),
      ilmProductionStaff: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a part of ILM production staff')),
      ),
      specialFeaturesStaff: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a special features artist')),
      ),
      storyEditor: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a story editor')),
      ),
      studioExecutive: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is a studio executive')),
      ),
      stuntDepartment: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is from stunt department')),
      ),
      transportationDepartment: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is from transportation department')),
      ),
      videoGameProductionStaff: v.optional(
        v.pipe(v.boolean(), v.description('Whether this person is video game production staff')),
      ),
      writer: v.optional(v.pipe(v.boolean(), v.description('Whether this person is a writer'))),
      writtenEpisodes: v.optional(
        v.pipe(v.array(EpisodeBaseSchema), v.description('Episodes written by this person')),
      ),
      teleplayAuthoredEpisodes: v.optional(
        v.pipe(
          v.array(EpisodeBaseSchema),
          v.description('Episodes to which this person has written teleplay'),
        ),
      ),
      storyAuthoredEpisodes: v.optional(
        v.pipe(
          v.array(EpisodeBaseSchema),
          v.description('Episodes to which this person has written story'),
        ),
      ),
      directedEpisodes: v.optional(
        v.pipe(v.array(EpisodeBaseSchema), v.description('Episodes directed by this person')),
      ),
      episodes: v.optional(
        v.pipe(v.array(EpisodeBaseSchema), v.description('Episodes on which this person worked')),
      ),
      writtenMovies: v.optional(
        v.pipe(v.array(MovieBaseSchema), v.description('Movies written by this person')),
      ),
      screenplayAuthoredMovies: v.optional(
        v.pipe(
          v.array(MovieBaseSchema),
          v.description('Movies to which this person has written screenplay'),
        ),
      ),
      storyAuthoredMovies: v.optional(
        v.pipe(
          v.array(MovieBaseSchema),
          v.description('Movies to which this person has written story'),
        ),
      ),
      directedMovies: v.optional(
        v.pipe(v.array(MovieBaseSchema), v.description('Movies directed by this person')),
      ),
      producedMovies: v.optional(
        v.pipe(v.array(MovieBaseSchema), v.description('Movies produced by this person')),
      ),
      movies: v.optional(
        v.pipe(v.array(MovieBaseSchema), v.description('Movies on which this person worked')),
      ),
    }),
    v.description('Full staff, returned when queried using UID'),
  ),
  v.metadata({ ref: 'StaffFull' }),
)

export type StaffFull = v.InferOutput<typeof StaffFullSchema>

export const StaffBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        staff: v.pipe(
          v.array(StaffBaseSchema),
          v.description('List of staff matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for staff search'),
  ),
  v.metadata({ ref: 'StaffBaseResponse' }),
)

export type StaffBaseResponse = v.InferOutput<typeof StaffBaseResponseSchema>

export const StaffFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ staff: StaffFullSchema })),
    v.description('Response object for single staff query'),
  ),
  v.metadata({ ref: 'StaffFullResponse' }),
)

export type StaffFullResponse = v.InferOutput<typeof StaffFullResponseSchema>

export const TechnologyHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Technology unique ID')),
      name: v.pipe(v.string(), v.description('Technology name')),
    }),
    v.description('Header technology, embedded in other objects'),
  ),
  v.metadata({ ref: 'TechnologyHeader' }),
)

export type TechnologyHeader = v.InferOutput<typeof TechnologyHeaderSchema>

export const TechnologyBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Technology unique ID')),
      name: v.pipe(v.string(), v.description('Technology name')),
      borgTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a Borg technology")),
      ),
      borgComponent: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a Borg component")),
      ),
      communicationsTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a communications technology")),
      ),
      computerTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a computer technology")),
      ),
      computerProgramming: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Whether it's a technology related to computer programming"),
        ),
      ),
      subroutine: v.optional(v.pipe(v.boolean(), v.description("Whether it's a subroutine"))),
      database: v.optional(v.pipe(v.boolean(), v.description("Whether it's a database"))),
      energyTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a energy technology")),
      ),
      fictionalTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a fictional technology")),
      ),
      holographicTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a holographic technology")),
      ),
      identificationTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a identification technology")),
      ),
      lifeSupportTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a life support technology")),
      ),
      sensorTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a sensor technology")),
      ),
      shieldTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a shield technology")),
      ),
      tool: v.optional(v.pipe(v.boolean(), v.description("Whether it's a tool"))),
      culinaryTool: v.optional(v.pipe(v.boolean(), v.description("Whether it's a culinary tool"))),
      engineeringTool: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a engineering tool")),
      ),
      householdTool: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a household tool")),
      ),
      medicalEquipment: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a medical equipment")),
      ),
      transporterTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a transporter technology")),
      ),
    }),
    v.description('Base technology, returned in search results'),
  ),
  v.metadata({ ref: 'TechnologyBase' }),
)

export type TechnologyBase = v.InferOutput<typeof TechnologyBaseSchema>

export const TechnologyFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Technology unique ID')),
      name: v.pipe(v.string(), v.description('Technology name')),
      borgTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a Borg technology")),
      ),
      borgComponent: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a Borg component")),
      ),
      communicationsTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a communications technology")),
      ),
      computerTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a computer technology")),
      ),
      computerProgramming: v.optional(
        v.pipe(
          v.boolean(),
          v.description("Whether it's a technology related to computer programming"),
        ),
      ),
      subroutine: v.optional(v.pipe(v.boolean(), v.description("Whether it's a subroutine"))),
      database: v.optional(v.pipe(v.boolean(), v.description("Whether it's a database"))),
      energyTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a energy technology")),
      ),
      fictionalTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a fictional technology")),
      ),
      holographicTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a holographic technology")),
      ),
      identificationTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a identification technology")),
      ),
      lifeSupportTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a life support technology")),
      ),
      sensorTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a sensor technology")),
      ),
      shieldTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a shield technology")),
      ),
      tool: v.optional(v.pipe(v.boolean(), v.description("Whether it's a tool"))),
      culinaryTool: v.optional(v.pipe(v.boolean(), v.description("Whether it's a culinary tool"))),
      engineeringTool: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a engineering tool")),
      ),
      householdTool: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a household tool")),
      ),
      medicalEquipment: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a medical equipment")),
      ),
      transporterTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a transporter technology")),
      ),
    }),
    v.description('Full technology, returned when queried using UID'),
  ),
  v.metadata({ ref: 'TechnologyFull' }),
)

export type TechnologyFull = v.InferOutput<typeof TechnologyFullSchema>

export const TechnologyBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        technology: v.pipe(
          v.array(TechnologyBaseSchema),
          v.description('List of technology matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for technology search'),
  ),
  v.metadata({ ref: 'TechnologyBaseResponse' }),
)

export type TechnologyBaseResponse = v.InferOutput<typeof TechnologyBaseResponseSchema>

export const TechnologyFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ technology: TechnologyFullSchema })),
    v.description('Response object for single technology query'),
  ),
  v.metadata({ ref: 'TechnologyFullResponse' }),
)

export type TechnologyFullResponse = v.InferOutput<typeof TechnologyFullResponseSchema>

export const TitleHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Title unique ID')),
      name: v.pipe(v.string(), v.description('Title name')),
    }),
    v.description('Header title, embedded in other objects'),
  ),
  v.metadata({ ref: 'TitleHeader' }),
)

export type TitleHeader = v.InferOutput<typeof TitleHeaderSchema>

export const TitleFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Title unique ID')),
      name: v.pipe(v.string(), v.description('Title name')),
      militaryRank: v.optional(v.pipe(v.boolean(), v.description("Whether it's a military rank"))),
      fleetRank: v.optional(v.pipe(v.boolean(), v.description("Whether it's a fleet rank"))),
      religiousTitle: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a religious title")),
      ),
      position: v.optional(v.pipe(v.boolean(), v.description("Whether it's a position"))),
      mirror: v.optional(
        v.pipe(v.boolean(), v.description('Whether this title is from mirror universe')),
      ),
      characters: v.optional(
        v.pipe(v.array(CharacterBaseSchema), v.description('Characters that holds this title')),
      ),
    }),
    v.description('Full title, returned when queried using UID'),
  ),
  v.metadata({ ref: 'TitleFull' }),
)

export type TitleFull = v.InferOutput<typeof TitleFullSchema>

export const TitleBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        titles: v.pipe(
          v.array(TitleBaseSchema),
          v.description('List of titles matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for titles search'),
  ),
  v.metadata({ ref: 'TitleBaseResponse' }),
)

export type TitleBaseResponse = v.InferOutput<typeof TitleBaseResponseSchema>

export const TitleFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ title: TitleFullSchema })),
    v.description('Response object for single title query'),
  ),
  v.metadata({ ref: 'TitleFullResponse' }),
)

export type TitleFullResponse = v.InferOutput<typeof TitleFullResponseSchema>

export const TradingCardHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Trading card unique ID')),
      name: v.pipe(v.string(), v.description('Trading card name')),
    }),
    v.description('Header trading card, embedded in other objects'),
  ),
  v.metadata({ ref: 'TradingCardHeader' }),
)

export type TradingCardHeader = v.InferOutput<typeof TradingCardHeaderSchema>

export const TradingCardSetHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Trading card set unique ID')),
      name: v.pipe(v.string(), v.description('Trading card set name')),
    }),
    v.description('Header trading card set, embedded in other objects'),
  ),
  v.metadata({ ref: 'TradingCardSetHeader' }),
)

export type TradingCardSetHeader = v.InferOutput<typeof TradingCardSetHeaderSchema>

export const TradingCardDeckHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Trading card deck unique ID')),
      name: v.pipe(v.string(), v.description('Trading card deck name')),
    }),
    v.description('Header trading card deck, embedded in other objects'),
  ),
  v.metadata({ ref: 'TradingCardDeckHeader' }),
)

export type TradingCardDeckHeader = v.InferOutput<typeof TradingCardDeckHeaderSchema>

export const TradingCardBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Trading card unique ID')),
      name: v.pipe(v.string(), v.description('Trading card name')),
      number: v.optional(v.pipe(v.string(), v.description('Trading card number'))),
      releaseYear: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Release year, if set was releases over multiple years'),
        ),
      ),
      productionRun: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Production run, if different from trading card set production run'),
        ),
      ),
      tradingCardSet: v.optional(TradingCardSetHeaderSchema),
      tradingCardDeck: v.optional(TradingCardDeckHeaderSchema),
    }),
    v.description('Base trading card, returned in search results'),
  ),
  v.metadata({ ref: 'TradingCardBase' }),
)

export type TradingCardBase = v.InferOutput<typeof TradingCardBaseSchema>

export const TradingCardSetBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Trading card set unique ID')),
      name: v.pipe(v.string(), v.description('Trading card set name')),
      releaseYear: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Release year')),
      ),
      releaseMonth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Release month')),
      ),
      releaseDay: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Release day'))),
      cardsPerPack: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cards per deck')),
      ),
      packsPerBox: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Packs per box')),
      ),
      boxesPerCase: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Boxes per case')),
      ),
      productionRun: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Production run')),
      ),
      productionRunUnit: v.optional(ProductionRunUnitSchema),
      cardWidth: v.optional(v.pipe(v.number(), v.description('Card width, in inches'))),
      cardHeight: v.optional(v.pipe(v.number(), v.description('Card height, in inches'))),
    }),
    v.description('Base trading card set, returned in search results'),
  ),
  v.metadata({ ref: 'TradingCardSetBase' }),
)

export type TradingCardSetBase = v.InferOutput<typeof TradingCardSetBaseSchema>

export const TradingCardDeckBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Trading card deck unique ID')),
      name: v.pipe(v.string(), v.description('Trading card deck name')),
      frequency: v.optional(
        v.pipe(v.string(), v.description("Frequency with which this deck occur in it's set")),
      ),
      tradingCardSet: v.optional(TradingCardSetHeaderSchema),
    }),
    v.description('Base trading card deck, returned in search results'),
  ),
  v.metadata({ ref: 'TradingCardDeckBase' }),
)

export type TradingCardDeckBase = v.InferOutput<typeof TradingCardDeckBaseSchema>

export const TradingCardFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Trading card unique ID')),
      name: v.pipe(v.string(), v.description('Trading card name')),
      tradingCardSet: v.optional(TradingCardSetBaseSchema),
      tradingCardDeck: v.optional(TradingCardDeckBaseSchema),
      number: v.optional(v.pipe(v.string(), v.description('Trading card number'))),
      releaseYear: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Release year, if set was releases over multiple years'),
        ),
      ),
      productionRun: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Production run, if different from trading card set production run'),
        ),
      ),
    }),
    v.description('Full trading card, returned when queried using UID'),
  ),
  v.metadata({ ref: 'TradingCardFull' }),
)

export type TradingCardFull = v.InferOutput<typeof TradingCardFullSchema>

export const TradingCardBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        tradingCards: v.pipe(
          v.array(TradingCardBaseSchema),
          v.description('List of trading cards matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for trading cards search'),
  ),
  v.metadata({ ref: 'TradingCardBaseResponse' }),
)

export type TradingCardBaseResponse = v.InferOutput<typeof TradingCardBaseResponseSchema>

export const TradingCardFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ tradingCard: TradingCardFullSchema })),
    v.description('Response object for single trading card query'),
  ),
  v.metadata({ ref: 'TradingCardFullResponse' }),
)

export type TradingCardFullResponse = v.InferOutput<typeof TradingCardFullResponseSchema>

export const TradingCardDeckFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Trading card deck unique ID')),
      name: v.pipe(v.string(), v.description('Trading card deck name')),
      frequency: v.optional(
        v.pipe(v.string(), v.description("Frequency with which this deck occur in it's set")),
      ),
      tradingCardSet: v.optional(TradingCardSetHeaderSchema),
      tradingCards: v.optional(
        v.pipe(v.array(TradingCardBaseSchema), v.description('Trading cards in this deck')),
      ),
    }),
    v.description('Full trading card deck, returned when queried using UID'),
  ),
  v.metadata({ ref: 'TradingCardDeckFull' }),
)

export type TradingCardDeckFull = v.InferOutput<typeof TradingCardDeckFullSchema>

export const TradingCardDeckBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        tradingCardDecks: v.pipe(
          v.array(TradingCardDeckBaseSchema),
          v.description('List of trading card decks matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for trading card decks search'),
  ),
  v.metadata({ ref: 'TradingCardDeckBaseResponse' }),
)

export type TradingCardDeckBaseResponse = v.InferOutput<typeof TradingCardDeckBaseResponseSchema>

export const TradingCardDeckFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ tradingCardDeck: TradingCardDeckFullSchema })),
    v.description('Response object for single trading card deck query'),
  ),
  v.metadata({ ref: 'TradingCardDeckFullResponse' }),
)

export type TradingCardDeckFullResponse = v.InferOutput<typeof TradingCardDeckFullResponseSchema>

export const TradingCardSetFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Trading card set unique ID')),
      name: v.pipe(v.string(), v.description('Trading card set name')),
      releaseYear: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Release year')),
      ),
      releaseMonth: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Release month')),
      ),
      releaseDay: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('Release day'))),
      cardsPerPack: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Cards per deck')),
      ),
      packsPerBox: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Packs per box')),
      ),
      boxesPerCase: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Boxes per case')),
      ),
      productionRun: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Production run')),
      ),
      productionRunUnit: v.optional(ProductionRunUnitSchema),
      cardWidth: v.optional(v.pipe(v.number(), v.description('Card width, in inches'))),
      cardHeight: v.optional(v.pipe(v.number(), v.description('Card height, in inches'))),
      manufacturers: v.optional(v.pipe(v.array(CompanyBaseSchema), v.description('Manufacturers'))),
      tradingCardDecks: v.optional(
        v.pipe(v.array(TradingCardDeckBaseSchema), v.description('Trading card decks in this set')),
      ),
      tradingCards: v.optional(
        v.pipe(v.array(TradingCardBaseSchema), v.description('Trading cards in this set')),
      ),
      countriesOfOrigin: v.optional(
        v.pipe(v.array(CountrySchema), v.description('Countries of origin')),
      ),
    }),
    v.description('Full trading card set, returned when queried using UID'),
  ),
  v.metadata({ ref: 'TradingCardSetFull' }),
)

export type TradingCardSetFull = v.InferOutput<typeof TradingCardSetFullSchema>

export const TradingCardSetBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        tradingCardSets: v.pipe(
          v.array(TradingCardSetBaseSchema),
          v.description('List of trading card sets matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for trading card sets search'),
  ),
  v.metadata({ ref: 'TradingCardSetBaseResponse' }),
)

export type TradingCardSetBaseResponse = v.InferOutput<typeof TradingCardSetBaseResponseSchema>

export const TradingCardSetFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ tradingCardSet: TradingCardSetFullSchema })),
    v.description('Response object for single trading card set query'),
  ),
  v.metadata({ ref: 'TradingCardSetFullResponse' }),
)

export type TradingCardSetFullResponse = v.InferOutput<typeof TradingCardSetFullResponseSchema>

export const VideoGameHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Video game unique ID')),
      title: v.pipe(v.string(), v.description('Video game title')),
    }),
    v.description('Header video game, embedded in other objects'),
  ),
  v.metadata({ ref: 'VideoGameHeader' }),
)

export type VideoGameHeader = v.InferOutput<typeof VideoGameHeaderSchema>

export const VideoGameBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Video game unique ID')),
      title: v.pipe(v.string(), v.description('Video game title')),
      releaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Release date'),
        ),
      ),
      stardateFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Starting stardate of video game story'),
        ),
      ),
      stardateTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Ending stardate of video game story'),
        ),
      ),
      yearFrom: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Starting year of video game story')),
      ),
      yearTo: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Ending year of video game story')),
      ),
      systemRequirements: v.optional(v.pipe(v.string(), v.description('System requirements'))),
    }),
    v.description('Base video game, returned in search results'),
  ),
  v.metadata({ ref: 'VideoGameBase' }),
)

export type VideoGameBase = v.InferOutput<typeof VideoGameBaseSchema>

export const VideoGameFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Video game unique ID')),
      title: v.pipe(v.string(), v.description('Video game title')),
      releaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Release date'),
        ),
      ),
      stardateFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Starting stardate of video game story'),
        ),
      ),
      stardateTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Ending stardate of video game story'),
        ),
      ),
      yearFrom: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Starting year of video game story')),
      ),
      yearTo: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Ending year of video game story')),
      ),
      systemRequirements: v.optional(v.pipe(v.string(), v.description('System requirements'))),
      publishers: v.optional(v.pipe(v.array(CompanyBaseSchema), v.description('Publishers'))),
      developers: v.optional(v.pipe(v.array(CompanyBaseSchema), v.description('Developers'))),
      platforms: v.optional(v.pipe(v.array(PlatformSchema), v.description('Platforms'))),
      genres: v.optional(v.pipe(v.array(GenreSchema), v.description('Genres'))),
      ratings: v.optional(v.pipe(v.array(ContentRatingSchema), v.description('Ratings'))),
      references: v.optional(v.pipe(v.array(ReferenceSchema), v.description('References'))),
    }),
    v.description('Full video game, returned when queried using UID'),
  ),
  v.metadata({ ref: 'VideoGameFull' }),
)

export type VideoGameFull = v.InferOutput<typeof VideoGameFullSchema>

export const VideoGameBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        videoGames: v.pipe(
          v.array(VideoGameBaseSchema),
          v.description('List of video games matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for video games search'),
  ),
  v.metadata({ ref: 'VideoGameBaseResponse' }),
)

export type VideoGameBaseResponse = v.InferOutput<typeof VideoGameBaseResponseSchema>

export const VideoGameFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ videoGame: VideoGameFullSchema })),
    v.description('Response object for single video game query'),
  ),
  v.metadata({ ref: 'VideoGameFullResponse' }),
)

export type VideoGameFullResponse = v.InferOutput<typeof VideoGameFullResponseSchema>

export const VideoReleaseHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Video release unique ID')),
      title: v.pipe(v.string(), v.description('Video release title')),
    }),
    v.description('Header video release, embedded in other objects'),
  ),
  v.metadata({ ref: 'VideoReleaseHeader' }),
)

export type VideoReleaseHeader = v.InferOutput<typeof VideoReleaseHeaderSchema>

export const VideoReleaseFormatSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Video release format'),
  ),
  v.metadata({ ref: 'VideoReleaseFormat' }),
)

export type VideoReleaseFormat = v.InferOutput<typeof VideoReleaseFormatSchema>

export const VideoReleaseBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Video release unique ID')),
      title: v.pipe(v.string(), v.description('Video release title')),
      series: v.optional(SeriesHeaderSchema),
      season: v.optional(SeasonHeaderSchema),
      format: v.optional(VideoReleaseFormatSchema),
      numberOfEpisodes: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of episodes')),
      ),
      numberOfFeatureLengthEpisodes: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of feature-length episodes')),
      ),
      numberOfDataCarriers: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of data carriers (like DVD, VCD, VHS etc.)'),
        ),
      ),
      runTime: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Run time, in minutes')),
      ),
      yearFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Starting year of video release story'),
        ),
      ),
      yearTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Ending year of video release story'),
        ),
      ),
      regionFreeReleaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Region free release date'),
        ),
      ),
      region1AReleaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Region 1/A release date'),
        ),
      ),
      region1SlimlineReleaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Region 1 slimline release date'),
        ),
      ),
      region2BReleaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Region 2/B release date'),
        ),
      ),
      region2SlimlineReleaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Region 2 slimline release date'),
        ),
      ),
      region4AReleaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Region 4 release date'),
        ),
      ),
      region4SlimlineReleaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Region 4 slimline release date'),
        ),
      ),
      amazonDigitalRelease: v.optional(
        v.pipe(v.boolean(), v.description('Whether this video has been release on Amazon.com')),
      ),
      dailymotionDigitalRelease: v.optional(
        v.pipe(v.boolean(), v.description('Whether this video has been release on Dailymotion')),
      ),
      googlePlayDigitalRelease: v.optional(
        v.pipe(v.boolean(), v.description('Whether this video has been release on Google Play')),
      ),
      iTunesDigitalRelease: v.optional(
        v.pipe(v.boolean(), v.description('Whether this video has been release on iTunes')),
      ),
      ultraVioletDigitalRelease: v.optional(
        v.pipe(v.boolean(), v.description('Whether this video has been release on UltraViolet')),
      ),
      vimeoDigitalRelease: v.optional(
        v.pipe(v.boolean(), v.description('Whether this video has been release on Vimeo')),
      ),
      vuduDigitalRelease: v.optional(
        v.pipe(v.boolean(), v.description('Whether this video has been release on VUDU')),
      ),
      xboxSmartGlassDigitalRelease: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this video has been release on Xbox SmartGlass'),
        ),
      ),
      youTubeDigitalRelease: v.optional(
        v.pipe(v.boolean(), v.description('Whether this video has been release on YouTube')),
      ),
      netflixDigitalRelease: v.optional(
        v.pipe(v.boolean(), v.description('Whether this video has been release on Netflix')),
      ),
    }),
    v.description('Base video release, returned in search results'),
  ),
  v.metadata({ ref: 'VideoReleaseBase' }),
)

export type VideoReleaseBase = v.InferOutput<typeof VideoReleaseBaseSchema>

export const VideoReleaseFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Video release unique ID')),
      title: v.pipe(v.string(), v.description('Video release title')),
      series: v.optional(SeriesBaseSchema),
      season: v.optional(SeasonBaseSchema),
      format: v.optional(VideoReleaseFormatSchema),
      numberOfEpisodes: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of episodes')),
      ),
      numberOfFeatureLengthEpisodes: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of feature-length episodes')),
      ),
      numberOfDataCarriers: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of data carriers (like DVD, VCD, VHS etc.)'),
        ),
      ),
      runTime: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.description('Run time, in minutes')),
      ),
      yearFrom: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Starting year of video release story'),
        ),
      ),
      yearTo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Ending year of video release story'),
        ),
      ),
      regionFreeReleaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Region free release date'),
        ),
      ),
      region1AReleaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Region 1/A release date'),
        ),
      ),
      region1SlimlineReleaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Region 1 slimline release date'),
        ),
      ),
      region2BReleaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Region 2/B release date'),
        ),
      ),
      region2SlimlineReleaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Region 2 slimline release date'),
        ),
      ),
      region4AReleaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Region 4 release date'),
        ),
      ),
      region4SlimlineReleaseDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Region 4 slimline release date'),
        ),
      ),
      amazonDigitalRelease: v.optional(
        v.pipe(v.boolean(), v.description('Whether this video has been release on Amazon.com')),
      ),
      dailymotionDigitalRelease: v.optional(
        v.pipe(v.boolean(), v.description('Whether this video has been release on Dailymotion')),
      ),
      googlePlayDigitalRelease: v.optional(
        v.pipe(v.boolean(), v.description('Whether this video has been release on Google Play')),
      ),
      iTunesDigitalRelease: v.optional(
        v.pipe(v.boolean(), v.description('Whether this video has been release on iTunes')),
      ),
      ultraVioletDigitalRelease: v.optional(
        v.pipe(v.boolean(), v.description('Whether this video has been release on UltraViolet')),
      ),
      vimeoDigitalRelease: v.optional(
        v.pipe(v.boolean(), v.description('Whether this video has been release on Vimeo')),
      ),
      vuduDigitalRelease: v.optional(
        v.pipe(v.boolean(), v.description('Whether this video has been release on VUDU')),
      ),
      xboxSmartGlassDigitalRelease: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this video has been release on Xbox SmartGlass'),
        ),
      ),
      youTubeDigitalRelease: v.optional(
        v.pipe(v.boolean(), v.description('Whether this video has been release on YouTube')),
      ),
      netflixDigitalRelease: v.optional(
        v.pipe(v.boolean(), v.description('Whether this video has been release on Netflix')),
      ),
      references: v.optional(v.pipe(v.array(ReferenceSchema), v.description('References'))),
      ratings: v.optional(v.pipe(v.array(ContentRatingSchema), v.description('Ratings'))),
      languages: v.optional(
        v.pipe(v.array(ContentLanguageSchema), v.description('Languages of audio track')),
      ),
      languagesSubtitles: v.optional(
        v.pipe(v.array(ContentLanguageSchema), v.description('Languages of subtitles')),
      ),
      languagesDubbed: v.optional(
        v.pipe(
          v.array(ContentLanguageSchema),
          v.description('Languages that are available with dubbing'),
        ),
      ),
    }),
    v.description('Full video release, returned when queried using UID'),
  ),
  v.metadata({ ref: 'VideoReleaseFull' }),
)

export type VideoReleaseFull = v.InferOutput<typeof VideoReleaseFullSchema>

export const VideoReleaseBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        videoReleases: v.pipe(
          v.array(VideoReleaseBaseSchema),
          v.description('List of video releases matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for video releases search'),
  ),
  v.metadata({ ref: 'VideoReleaseBaseResponse' }),
)

export type VideoReleaseBaseResponse = v.InferOutput<typeof VideoReleaseBaseResponseSchema>

export const VideoReleaseFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ videoRelease: VideoReleaseFullSchema })),
    v.description('Response object for single video release query'),
  ),
  v.metadata({ ref: 'VideoReleaseFullResponse' }),
)

export type VideoReleaseFullResponse = v.InferOutput<typeof VideoReleaseFullResponseSchema>

export const WeaponHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Weapon unique ID')),
      name: v.pipe(v.string(), v.description('Weapon name')),
    }),
    v.description('Header weapon, embedded in other objects'),
  ),
  v.metadata({ ref: 'WeaponHeader' }),
)

export type WeaponHeader = v.InferOutput<typeof WeaponHeaderSchema>

export const WeaponBaseSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Weapon unique ID')),
      name: v.pipe(v.string(), v.description('Weapon name')),
      handHeldWeapon: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's hand-help weapon")),
      ),
      laserTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a laser technology")),
      ),
      plasmaTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a plasma technology")),
      ),
      photonicTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a photonic technology")),
      ),
      phaserTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a phaser technology")),
      ),
      mirror: v.optional(
        v.pipe(v.boolean(), v.description('Whether this weapon is from mirror universe')),
      ),
      alternateReality: v.optional(
        v.pipe(v.boolean(), v.description('Whether this weapon is from alternate reality')),
      ),
    }),
    v.description('Base weapon, returned in search results'),
  ),
  v.metadata({ ref: 'WeaponBase' }),
)

export type WeaponBase = v.InferOutput<typeof WeaponBaseSchema>

export const WeaponFullSchema = v.pipe(
  v.pipe(
    v.object({
      uid: v.pipe(v.string(), v.description('Weapon unique ID')),
      name: v.pipe(v.string(), v.description('Weapon name')),
      handHeldWeapon: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a hand-help weapon")),
      ),
      laserTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a laser technology")),
      ),
      plasmaTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a plasma technology")),
      ),
      photonicTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a photonic technology")),
      ),
      phaserTechnology: v.optional(
        v.pipe(v.boolean(), v.description("Whether it's a phaser technology")),
      ),
      mirror: v.optional(
        v.pipe(v.boolean(), v.description('Whether this weapon is from mirror universe')),
      ),
      alternateReality: v.optional(
        v.pipe(v.boolean(), v.description('Whether this weapon is from alternate reality')),
      ),
    }),
    v.description('Full weapon, returned when queried using UID'),
  ),
  v.metadata({ ref: 'WeaponFull' }),
)

export type WeaponFull = v.InferOutput<typeof WeaponFullSchema>

export const WeaponBaseResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        page: ResponsePageSchema,
        sort: ResponseSortSchema,
        weapons: v.pipe(
          v.array(WeaponBaseSchema),
          v.description('List of weapons matching given criteria'),
        ),
      }),
    ),
    v.description('Response object for weapons search'),
  ),
  v.metadata({ ref: 'WeaponBaseResponse' }),
)

export type WeaponBaseResponse = v.InferOutput<typeof WeaponBaseResponseSchema>

export const WeaponFullResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ weapon: WeaponFullSchema })),
    v.description('Response object for single weapon query'),
  ),
  v.metadata({ ref: 'WeaponFullResponse' }),
)

export type WeaponFullResponse = v.InferOutput<typeof WeaponFullResponseSchema>
