import { t, type UnwrapSchema } from 'elysia'

export const _3Model = {
  authenticationValidateKeyResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true, default: true })),
    status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    status_message: t.Optional(t.String({ example: 'Success.' })),
  }),
  authenticationValidateKeyResponse401: t.Object({
    status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7, default: 0 })),
    status_message: t.Optional(
      t.String({ example: 'Invalid API key: You must be granted a valid key.' }),
    ),
    success: t.Optional(t.Boolean({ example: false, default: true })),
  }),
  accountDetailsParams: t.Object({
    account_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      default: null,
    }),
  }),
  accountDetailsQuery: t.Object({ session_id: t.Optional(t.String()) }),
  accountDetailsResponse200: t.Object({
    avatar: t.Optional(
      t.Object({
        gravatar: t.Optional(
          t.Object({ hash: t.Optional(t.String({ example: 'c9e9fc152ee756a900db85757c29815d' })) }),
        ),
        tmdb: t.Optional(
          t.Object({
            avatar_path: t.Optional(t.String({ example: '/xy44UvpbTgzs9kWmp4C3fEaCl5h.png' })),
          }),
        ),
      }),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 548, default: 0 })),
    iso_639_1: t.Optional(t.String({ example: 'en' })),
    iso_3166_1: t.Optional(t.String({ example: 'CA' })),
    name: t.Optional(t.String({ example: 'Travis Bell' })),
    include_adult: t.Optional(t.Boolean({ example: false, default: true })),
    username: t.Optional(t.String({ example: 'travisbell' })),
  }),
  accountAddFavoriteParams: t.Object({
    account_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      default: null,
    }),
  }),
  accountAddFavoriteQuery: t.Object({ session_id: t.Optional(t.String()) }),
  accountAddFavoriteBody: t.Object({ RAW_BODY: t.String() }),
  accountAddFavoriteResponse200: t.Object({
    status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    status_message: t.Optional(t.String({ example: 'Success.' })),
  }),
  accountAddToWatchlistParams: t.Object({
    account_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      default: null,
    }),
  }),
  accountAddToWatchlistQuery: t.Object({ session_id: t.Optional(t.String()) }),
  accountAddToWatchlistBody: t.Object({ RAW_BODY: t.String() }),
  accountAddToWatchlistResponse200: t.Object({
    status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    status_message: t.Optional(t.String({ example: 'Success.' })),
  }),
  accountGetFavoritesParams: t.Object({
    account_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      default: null,
    }),
  }),
  accountGetFavoritesQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    session_id: t.Optional(t.String()),
    sort_by: t.Optional(
      t.UnionEnum(['created_at.asc', 'created_at.desc'], { default: 'created_at.asc' }),
    ),
  }),
  accountGetFavoritesResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/se5Hxz7PArQZOG3Nx2bpfOhLhtV.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 28, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 9806, default: 0 })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_title: t.Optional(t.String({ example: 'The Incredibles' })),
          overview: t.Optional(
            t.String({
              example:
                "Bob Parr has given up his superhero days to log in time as an insurance adjuster and raise his three children with his formerly heroic wife in suburbia. But when he receives a mysterious assignment, it's time to get back into costume.",
            }),
          ),
          popularity: t.Optional(t.Number({ example: 71.477, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/2LqaLgk4Z226KkgPJuiOQ58wvrm.jpg' })),
          release_date: t.Optional(t.String({ example: '2004-10-27' })),
          title: t.Optional(t.String({ example: 'The Incredibles' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 7.702, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 16162, default: 0 }),
          ),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 80, default: 0 })),
  }),
  accountFavoriteTvParams: t.Object({
    account_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      default: null,
    }),
  }),
  accountFavoriteTvQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    session_id: t.Optional(t.String()),
    sort_by: t.Optional(
      t.UnionEnum(['created_at.asc', 'created_at.desc'], { default: 'created_at.asc' }),
    ),
  }),
  accountFavoriteTvResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/bsNm9z2TJfe0WO3RedPGWQ8mG1X.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 18, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1396, default: 0 })),
          origin_country: t.Optional(t.Array(t.String({ example: 'US' }))),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_name: t.Optional(t.String({ example: 'Breaking Bad' })),
          overview: t.Optional(
            t.String({
              example:
                "When Walter White, a New Mexico chemistry teacher, is diagnosed with Stage III cancer and given a prognosis of only two years left to live. He becomes filled with a sense of fearlessness and an unrelenting desire to secure his family's financial future at any cost as he enters the dangerous world of drugs and crime.",
            }),
          ),
          popularity: t.Optional(t.Number({ example: 292.904, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/ggFHVNu6YYI5L9pCfOacjizRGt.jpg' })),
          first_air_date: t.Optional(t.String({ example: '2008-01-20' })),
          name: t.Optional(t.String({ example: 'Breaking Bad' })),
          vote_average: t.Optional(t.Number({ example: 8.878, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 11548, default: 0 }),
          ),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 68, default: 0 })),
  }),
  accountListsParams: t.Object({
    account_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      default: null,
    }),
  }),
  accountListsQuery: t.Object({
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    session_id: t.Optional(t.String()),
  }),
  accountListsResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          description: t.Optional(t.String({ example: '' })),
          favorite_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 0, default: 0 }),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 120174, default: 0 })),
          item_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5, default: 0 })),
          iso_639_1: t.Optional(t.String({ example: 'en' })),
          list_type: t.Optional(t.String({ example: 'movie' })),
          name: t.Optional(t.String({ example: 'Test Alpha Sort' })),
          poster_path: t.Optional(t.Unknown()),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 25, default: 0 })),
  }),
  accountRatedMoviesParams: t.Object({
    account_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      default: null,
    }),
  }),
  accountRatedMoviesQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    session_id: t.Optional(t.String()),
    sort_by: t.Optional(
      t.UnionEnum(['created_at.asc', 'created_at.desc'], { default: 'created_at.asc' }),
    ),
  }),
  accountRatedMoviesResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/dUVbWINfRMGojGZRcO6GF1Z2nV8.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 12, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 120, default: 0 })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_title: t.Optional(
            t.String({ example: 'The Lord of the Rings: The Fellowship of the Ring' }),
          ),
          overview: t.Optional(
            t.String({
              example:
                'Young hobbit Frodo Baggins, after inheriting a mysterious ring from his uncle Bilbo, must leave his home in order to keep it from falling into the hands of its evil creator. Along the way, a fellowship is formed to protect the ringbearer and make sure that the ring arrives at its final destination: Mt. Doom, the only place where it can be destroyed.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 84.737, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg' })),
          release_date: t.Optional(t.String({ example: '2001-12-18' })),
          title: t.Optional(
            t.String({ example: 'The Lord of the Rings: The Fellowship of the Ring' }),
          ),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 8.396, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 22579, default: 0 }),
          ),
          rating: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8, default: 0 })),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 47, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 940, default: 0 })),
  }),
  accountRatedTvParams: t.Object({
    account_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      default: null,
    }),
  }),
  accountRatedTvQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    session_id: t.Optional(t.String()),
    sort_by: t.Optional(
      t.UnionEnum(['created_at.asc', 'created_at.desc'], { default: 'created_at.asc' }),
    ),
  }),
  accountRatedTvResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/2yZXtM2Kky1Sy0kachbDlwybl3y.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 10765, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1705, default: 0 })),
          origin_country: t.Optional(t.Array(t.String({ example: 'US' }))),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_name: t.Optional(t.String({ example: 'Fringe' })),
          overview: t.Optional(
            t.String({
              example:
                'FBI Special Agent Olivia Dunham, brilliant but formerly institutionalized scientist Walter Bishop and his scheming, reluctant son Peter uncover a deadly mystery involving a series of unbelievable events and realize they may be a part of a larger, more disturbing pattern that blurs the line between science fiction and technology.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 151.906, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/sY9hg5dLJ93RJOyKEiu1nAtBRND.jpg' })),
          first_air_date: t.Optional(t.String({ example: '2008-09-09' })),
          name: t.Optional(t.String({ example: 'Fringe' })),
          vote_average: t.Optional(t.Number({ example: 8.109, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 2050, default: 0 }),
          ),
          rating: t.Optional(t.Integer({ maximum: 9007199254740991, example: 9, default: 0 })),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 15, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 290, default: 0 })),
  }),
  accountRatedTvEpisodesParams: t.Object({
    account_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      default: null,
    }),
  }),
  accountRatedTvEpisodesQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    session_id: t.Optional(t.String()),
    sort_by: t.Optional(
      t.UnionEnum(['created_at.asc', 'created_at.desc'], { default: 'created_at.asc' }),
    ),
  }),
  accountRatedTvEpisodesResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          air_date: t.Optional(t.String({ example: '2013-10-17' })),
          episode_number: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 64782, default: 0 })),
          name: t.Optional(t.String({ example: 'The Workplace Proximity' })),
          overview: t.Optional(
            t.String({
              example:
                'Amy starts working at Caltech which causes friction with Sheldon. Howard agrees with Sheldon who mentions this to Bernadette causing a big fight for the Wolowitzes.',
            }),
          ),
          production_code: t.Optional(t.String({ example: '4X5305' })),
          runtime: t.Optional(t.Integer({ maximum: 9007199254740991, example: 22, default: 0 })),
          season_number: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
          ),
          show_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1418, default: 0 })),
          still_path: t.Optional(t.String({ example: '/k8atjbd5gAsntuhbPnFpvnvo0qn.jpg' })),
          vote_average: t.Optional(t.Number({ example: 7.242, default: 0 })),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 31, default: 0 })),
          rating: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8, default: 0 })),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 186, default: 0 })),
  }),
  accountWatchlistMoviesParams: t.Object({
    account_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      default: null,
    }),
  }),
  accountWatchlistMoviesQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    session_id: t.Optional(t.String()),
    sort_by: t.Optional(
      t.UnionEnum(['created_at.asc', 'created_at.desc'], { default: 'created_at.asc' }),
    ),
  }),
  accountWatchlistMoviesResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/rgNzvSagnlc32TuMEBa529QFIig.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 878, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 76726, default: 0 })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_title: t.Optional(t.String({ example: 'Chronicle' })),
          overview: t.Optional(
            t.String({
              example:
                'Three high school students make an incredible discovery, leading to their developing uncanny powers beyond their understanding. As they learn to control their abilities and use them to their advantage, their lives start to spin out of control, and their darker sides begin to take over.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 37.148, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/xENglsVIIWEEhhB5lgpy33tGcKI.jpg' })),
          release_date: t.Optional(t.String({ example: '2012-02-01' })),
          title: t.Optional(t.String({ example: 'Chronicle' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 6.822, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 4741, default: 0 }),
          ),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 34, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 677, default: 0 })),
  }),
  accountWatchlistTvParams: t.Object({
    account_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      default: null,
    }),
  }),
  accountWatchlistTvQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    session_id: t.Optional(t.String()),
    sort_by: t.Optional(
      t.UnionEnum(['created_at.asc', 'created_at.desc'], { default: 'created_at.asc' }),
    ),
  }),
  accountWatchlistTvResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/7phlGHRupo38EnuwmkAHdNUqov3.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 35, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 58932, default: 0 })),
          origin_country: t.Optional(t.Array(t.String({ example: 'US' }))),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_name: t.Optional(t.String({ example: 'The Crazy Ones' })),
          overview: t.Optional(
            t.String({
              example:
                "The Crazy Ones is an American situation comedy series created by David E. Kelley that stars Robin Williams and Sarah Michelle Gellar. The single-camera project premiered on CBS on September 26, 2013, as part of the 2013–14 American television season as a Thursday night 9 pm entry. Bill D'Elia, Dean Lorey, Jason Winer, John Montgomery and Mark Teitelbaum serve as executive producers for 20th Century Fox Television.",
            }),
          ),
          popularity: t.Optional(t.Number({ example: 8.939, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/s2e7hTrdmNUaJDf0yDP5b4AHvrD.jpg' })),
          first_air_date: t.Optional(t.String({ example: '2013-09-26' })),
          name: t.Optional(t.String({ example: 'The Crazy Ones' })),
          vote_average: t.Optional(t.Number({ example: 6.176, default: 0 })),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 94, default: 0 })),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 325, default: 0 })),
  }),
  authenticationCreateGuestSessionResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true, default: true })),
    guest_session_id: t.Optional(t.String({ example: '1ce82ec1223641636ad4a60b07de3581' })),
    expires_at: t.Optional(t.String({ example: '2016-08-27 16:26:40 UTC' })),
  }),
  authenticationCreateRequestTokenResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true, default: true })),
    expires_at: t.Optional(t.String({ example: '2016-08-26 17:04:39 UTC' })),
    request_token: t.Optional(t.String({ example: 'ff5c7eeb5a8870efe3cd7fc5c282cffd26800ecd' })),
  }),
  authenticationCreateSessionBody: t.Object({ RAW_BODY: t.String() }),
  authenticationCreateSessionResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true, default: true })),
    session_id: t.Optional(t.String({ example: '79191836ddaa0da3df76a5ffef6f07ad6ab0c641' })),
  }),
  authenticationCreateSessionFromV4TokenBody: t.Object({ RAW_BODY: t.String() }),
  authenticationCreateSessionFromV4TokenResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true, default: true })),
    session_id: t.Optional(t.String({ example: '2629f70fb498edc263a0adb99118ac41f0053e8c' })),
  }),
  authenticationCreateSessionFromLoginBody: t.Object({ RAW_BODY: t.String() }),
  authenticationCreateSessionFromLoginResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true, default: true })),
    expires_at: t.Optional(t.String({ example: '2018-07-24 04:10:26 UTC' })),
    request_token: t.Optional(t.String({ example: '1531f1a558c8357ce8990cf887ff196e8f5402ec' })),
  }),
  authenticationDeleteSessionBody: t.Object({ RAW_BODY: t.String() }),
  authenticationDeleteSessionResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true, default: true })),
  }),
  certificationMovieListResponse200: t.Object({
    certifications: t.Optional(
      t.Object({
        AU: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'E' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'Exempt from classification. Films that are exempt from classification must not contain contentious material (i.e. material that would ordinarily be rated M or higher).',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        BG: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'D' })),
              meaning: t.Optional(t.String({ example: 'Prohibited for persons under 16.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
            }),
          ),
        ),
        BR: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: '14' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'Not recommended for minors under fourteen. More violent material, stronger sex references and/or nudity.',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
            }),
          ),
        ),
        CA: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'G' })),
              meaning: t.Optional(t.String({ example: 'All ages.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
            }),
          ),
        ),
        'CA-QC': t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'NR' })),
              meaning: t.Optional(t.String({ example: 'No rating information.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
            }),
          ),
        ),
        DE: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: '12' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'Children 12 or older admitted, children between 6 and 11 only when accompanied by parent or a legal guardian.',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
            }),
          ),
        ),
        DK: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'NR' })),
              meaning: t.Optional(t.String({ example: 'No rating information.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
            }),
          ),
        ),
        ES: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'A' })),
              meaning: t.Optional(t.String({ example: 'General admission.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        FI: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'K-16' })),
              meaning: t.Optional(t.String({ example: 'Over 16 years.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
            }),
          ),
        ),
        FR: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'TP' })),
              meaning: t.Optional(t.String({ example: 'Valid for all audiences.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        GB: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: '15' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'Only those over 15 years are admitted. Nobody younger than 15 can rent or buy a 15-rated VHS, DVD, Blu-ray Disc, UMD or game, or watch a film in the cinema with this rating. Films under this category can contain adult themes, hard drugs, frequent strong language and limited use of very strong language, strong violence and strong sex references, and nudity without graphic detail. Sexual activity may be portrayed but without any strong detail. Sexual violence may be shown if discreet and justified by context.',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5, default: 0 })),
            }),
          ),
        ),
        HU: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: '6' })),
              meaning: t.Optional(t.String({ example: 'Not recommended below age of 6.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
            }),
          ),
        ),
        IN: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'U' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'Unrestricted Public Exhibition throughout India, suitable for all age groups. Films under this category should not upset children over 4. Such films may contain educational, social or family-oriented themes. Films under this category may also contain fantasy violence and/or mild bad language.',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        IT: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'NR' })),
              meaning: t.Optional(t.String({ example: 'No rating information.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
            }),
          ),
        ),
        LT: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'NR' })),
              meaning: t.Optional(t.String({ example: 'No rating information.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
            }),
          ),
        ),
        MY: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'NR' })),
              meaning: t.Optional(t.String({ example: 'No rating information.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
            }),
          ),
        ),
        NL: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'AL' })),
              meaning: t.Optional(t.String({ example: 'All ages.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        NO: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: '6' })),
              meaning: t.Optional(
                t.String({
                  example: '6 years (no restriction for children accompanied by an adult).',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
            }),
          ),
        ),
        NZ: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'G' })),
              meaning: t.Optional(t.String({ example: 'Suitable for general audiences.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        PH: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'NR' })),
              meaning: t.Optional(t.String({ example: 'No rating information.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
            }),
          ),
        ),
        PT: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'Públicos' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'For all the public (especially designed for children under 3 years of age).',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        RU: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: '6+' })),
              meaning: t.Optional(
                t.String({ example: '(For children above 6) – Unsuitable for children under 6.' }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
            }),
          ),
        ),
        SE: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: '11' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'Children over the age of 7, who are accompanied by an adult, are admitted to films that have been passed for children from the age of 11.',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
            }),
          ),
        ),
        US: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'R' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'Under 17 requires accompanying parent or adult guardian 21 or older. The parent/guardian is required to stay with the child under 17 through the entire movie, even if the parent gives the child/teenager permission to see the film alone. These films may contain strong profanity, graphic sexuality, nudity, strong violence, horror, gore, and strong drug use. A movie rated R for profanity often has more severe or frequent language than the PG-13 rating would permit. An R-rated movie may have more blood, gore, drug use, nudity, or graphic sexuality than a PG-13 movie would admit.',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
            }),
          ),
        ),
        KR: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'All' })),
              meaning: t.Optional(t.String({ example: 'Film suitable for all ages.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
            }),
          ),
        ),
        SK: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'U' })),
              meaning: t.Optional(t.String({ example: 'General audience.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        TH: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'P' })),
              meaning: t.Optional(t.String({ example: 'Educational.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        MX: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'AA' })),
              meaning: t.Optional(
                t.String({
                  example: 'Informative-only rating: Understandable for children under 7 years.',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        ID: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'SU' })),
              meaning: t.Optional(t.String({ example: 'All ages.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        TR: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'Genel İzleyici Kitlesi' })),
              meaning: t.Optional(t.String({ example: 'General audience.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        AR: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'ATP' })),
              meaning: t.Optional(t.String({ example: 'For all public.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        GR: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'K' })),
              meaning: t.Optional(t.String({ example: 'No restrictions.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        TW: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: '0+' })),
              meaning: t.Optional(
                t.String({ example: 'Viewing is permitted for audiences of all ages.' }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        ZA: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'A' })),
              meaning: t.Optional(t.String({ example: 'Suitable for all.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        SG: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'G' })),
              meaning: t.Optional(t.String({ example: 'Suitable for all ages.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        IE: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'G' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'Suitable for children of school going age (note: children can be enrolled in school from the age of 4).',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        PR: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'G' })),
              meaning: t.Optional(t.String({ example: '' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        JP: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'G' })),
              meaning: t.Optional(t.String({ example: 'General, suitable for all ages.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        VI: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'G' })),
              meaning: t.Optional(t.String({ example: 'All ages admitted.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        CH: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: '0' })),
              meaning: t.Optional(t.String({ example: '' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        IL: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'All' })),
              meaning: t.Optional(t.String({ example: '' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        HK: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'I' })),
              meaning: t.Optional(t.String({ example: '' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        MO: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'A' })),
              meaning: t.Optional(t.String({ example: '' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        LV: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'U' })),
              meaning: t.Optional(t.String({ example: '' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        LU: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'EA' })),
              meaning: t.Optional(t.String({ example: '' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
      }),
    ),
  }),
  certificationsTvListResponse200: t.Object({
    certifications: t.Optional(
      t.Object({
        AU: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'P' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'Programming is intended for younger children 2–11; commercial stations must show at least 30 minutes of P-rated content each weekday and weekends at all times. No advertisements may be shown during P-rated programs.',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        BR: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: '14' })),
              meaning: t.Optional(
                t.String({ example: 'Content suitable for viewers over the age of 14.' }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
            }),
          ),
        ),
        CA: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'Exempt' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'Shows which are exempt from ratings (such as news and sports programming) will not display an on-screen rating at all.',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        'CA-QC': t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: '18+' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'Only to be viewed by adults and may contain extreme violence and graphic sexual content. It is mostly used for 18+ movies and pornography.',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5, default: 0 })),
            }),
          ),
        ),
        DE: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: '0' })),
              meaning: t.Optional(t.String({ example: 'Can be aired at any time.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        ES: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'NR' })),
              meaning: t.Optional(t.String({ example: 'No rating information.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
            }),
          ),
        ),
        FR: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'NR' })),
              meaning: t.Optional(t.String({ example: 'No rating information.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
            }),
          ),
        ),
        GB: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'U' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'The U symbol stands for Universal. A U film should be suitable for audiences aged four years and over.',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
            }),
          ),
        ),
        HU: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'Unrated' })),
              meaning: t.Optional(t.String({ example: 'Without age restriction.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        KR: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'Exempt' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'This rating is only for knowledge based game shows; lifestyle shows; documentary shows; news; current topic discussion shows; education/culture shows; sports that excludes MMA or other violent sports; and other programs that Korea Communications Standards Commission recognizes.',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        LT: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'S' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'Intended for adult viewers from the age of 18 (corresponding to the age-appropriate index N-18) and broadcast between 23 (11pm) and 6 (6am) hours; Limited to minors and intended for adult audiences.',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
            }),
          ),
        ),
        NL: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'NR' })),
              meaning: t.Optional(t.String({ example: 'No rating information.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
            }),
          ),
        ),
        PH: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'NR' })),
              meaning: t.Optional(t.String({ example: 'No rating information.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
            }),
          ),
        ),
        PT: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: '12AP' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'Acompanhamento Parental (may not be suitable for children under 12, parental guidance advised).',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
            }),
          ),
        ),
        RU: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: '16+' })),
              meaning: t.Optional(
                t.String({ example: 'Only teens the age of 16 or older can watch.' }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
            }),
          ),
        ),
        SK: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'NR' })),
              meaning: t.Optional(t.String({ example: 'No rating information.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
            }),
          ),
        ),
        TH: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'ส' })),
              meaning: t.Optional(
                t.String({
                  example: 'Sor - Educational movies which the public should be encouraged to see.',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        US: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'TV-MA' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'This program is specifically designed to be viewed by adults and therefore may be unsuitable for children under 17.',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 6, default: 0 })),
            }),
          ),
        ),
        IT: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'T' })),
              meaning: t.Optional(t.String({ example: 'All ages admitted.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        FI: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'S' })),
              meaning: t.Optional(t.String({ example: 'Allowed at all times.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
            }),
          ),
        ),
        MY: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'U' })),
              meaning: t.Optional(t.String({ example: 'No age limit. Can be broadcast anytime.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        NZ: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'G' })),
              meaning: t.Optional(t.String({ example: 'Approved for general viewing.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        NO: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'A' })),
              meaning: t.Optional(t.String({ example: 'Allowed at all times.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        BG: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'Unrated' })),
              meaning: t.Optional(t.String({ example: 'Can be viewed for each age.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        MX: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'AA' })),
              meaning: t.Optional(
                t.String({ example: 'Aimed at children (can be broadcast anytime).' }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        IN: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'U' })),
              meaning: t.Optional(t.String({ example: 'Viewable for all ages.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        DK: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'A' })),
              meaning: t.Optional(t.String({ example: 'Suitable for a general audience.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        SE: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'Btl' })),
              meaning: t.Optional(t.String({ example: '' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        ID: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'SU' })),
              meaning: t.Optional(
                t.String({ example: 'Suitable for general audiences over the age of 2 years.' }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        TR: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'Genel İzleyici' })),
              meaning: t.Optional(
                t.String({ example: 'General audience. Suitable for all ages.' }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        AR: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'ATP' })),
              meaning: t.Optional(t.String({ example: 'Suitable for all audiences.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        PL: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: '0' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'Positive or neutral view of the world, little to no violence, non-sexual love, and no sexual content.',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        MA: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'NR' })),
              meaning: t.Optional(t.String({ example: 'All audiences.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
            }),
          ),
        ),
        GR: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'K' })),
              meaning: t.Optional(t.String({ example: 'Suitable for all ages.' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        IL: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'E' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'Exempt from classification. This rating is usually applied to live broadcasts.',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        TW: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: '0+' })),
              meaning: t.Optional(
                t.String({ example: 'Suitable for watching by general audiences.' }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        ZA: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'All' })),
              meaning: t.Optional(
                t.String({
                  example:
                    'This is a programme/film that does not contain any obscenity, and is suitable for family viewing. A logo must be displayed in the corner of the screen for 30 seconds after each commercial break.',
                }),
              ),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        SG: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'G' })),
              meaning: t.Optional(t.String({ example: '' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
            }),
          ),
        ),
        PR: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'NR' })),
              meaning: t.Optional(t.String({ example: '' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
            }),
          ),
        ),
        VI: t.Optional(
          t.Array(
            t.Object({
              certification: t.Optional(t.String({ example: 'NR' })),
              meaning: t.Optional(t.String({ example: '' })),
              order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
            }),
          ),
        ),
      }),
    ),
  }),
  changesMovieListQuery: t.Object({
    end_date: t.Optional(t.Date()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    start_date: t.Optional(t.Date()),
  }),
  changesMovieListResponse200: t.Object({
    results: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1120293, default: 0 })),
          adult: t.Optional(t.Boolean({ example: false, default: true })),
        }),
      ),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 57, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5700, default: 0 })),
  }),
  changesPeopleListQuery: t.Object({
    end_date: t.Optional(t.Date()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    start_date: t.Optional(t.Date()),
  }),
  changesPeopleListResponse200: t.Object({
    results: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4037513, default: 0 })),
          adult: t.Optional(t.Boolean({ example: false, default: true })),
        }),
      ),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 53, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5292, default: 0 })),
  }),
  changesTvListQuery: t.Object({
    end_date: t.Optional(t.Date()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    start_date: t.Optional(t.Date()),
  }),
  changesTvListResponse200: t.Object({
    results: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 225591, default: 0 })),
          adult: t.Optional(t.Boolean({ example: false, default: true })),
        }),
      ),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 18, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1763, default: 0 })),
  }),
  collectionDetailsParams: t.Object({
    collection_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  collectionDetailsQuery: t.Object({ language: t.Optional(t.String({ default: 'en-US' })) }),
  collectionDetailsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10, default: 0 })),
    name: t.Optional(t.String({ example: 'Star Wars Collection' })),
    original_language: t.Optional(t.String({ example: 'en' })),
    original_name: t.Optional(t.String({ example: 'Star Wars Collection' })),
    overview: t.Optional(
      t.String({
        example:
          'An epic space-opera theatrical film series, which depicts the adventures of various characters "a long time ago in a galaxy far, far away…."',
      }),
    ),
    poster_path: t.Optional(t.String({ example: '/22dj38IckjzEEUZwN1tPU5VJ1qq.jpg' })),
    backdrop_path: t.Optional(t.String({ example: '/4z9ijhgEthfRHShoOvMaBlpciXS.jpg' })),
    parts: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/2w4xG178RpB4MDAIfTkqAuSJzec.jpg' })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 11, default: 0 })),
          name: t.Optional(t.String({ example: 'Star Wars' })),
          original_name: t.Optional(t.String({ example: 'Star Wars' })),
          overview: t.Optional(
            t.String({
              example:
                'Princess Leia is captured and held hostage by the evil Imperial forces in their effort to take over the galactic Empire. Venturesome Luke Skywalker and dashing captain Han Solo team together with the loveable robot duo R2-D2 and C-3PO to rescue the beautiful princess and restore peace and justice in the Empire.',
            }),
          ),
          poster_path: t.Optional(t.String({ example: '/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg' })),
          media_type: t.Optional(t.String({ example: 'movie' })),
          original_language: t.Optional(t.String({ example: 'en' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 12, default: 0 })),
          ),
          popularity: t.Optional(t.Number({ example: 15.8557, default: 0 })),
          release_date: t.Optional(t.String({ example: '1977-05-25' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 8.205, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 21522, default: 0 }),
          ),
        }),
      ),
    ),
  }),
  collectionImagesParams: t.Object({
    collection_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  collectionImagesQuery: t.Object({
    include_image_language: t.Optional(t.String()),
    language: t.Optional(t.String()),
  }),
  collectionImagesResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10, default: 0 })),
    backdrops: t.Optional(
      t.Array(
        t.Object({
          aspect_ratio: t.Optional(t.Number({ example: 1.778, default: 0 })),
          height: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1080, default: 0 })),
          iso_639_1: t.Optional(t.Unknown()),
          file_path: t.Optional(t.String({ example: '/d8duYyyC9J5T825Hg7grmaabfxQ.jpg' })),
          vote_average: t.Optional(t.Number({ example: 5.464, default: 0 })),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 30, default: 0 })),
          width: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1920, default: 0 })),
        }),
      ),
    ),
    posters: t.Optional(
      t.Array(
        t.Object({
          aspect_ratio: t.Optional(t.Number({ example: 0.667, default: 0 })),
          height: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3000, default: 0 })),
          iso_639_1: t.Optional(t.String({ example: 'en' })),
          file_path: t.Optional(t.String({ example: '/r8Ph5MYXL04Qzu4QBbq2KjqwtkQ.jpg' })),
          vote_average: t.Optional(t.Number({ example: 5.516, default: 0 })),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 14, default: 0 })),
          width: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2000, default: 0 })),
        }),
      ),
    ),
  }),
  collectionTranslationsParams: t.Object({
    collection_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  collectionTranslationsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10, default: 0 })),
    translations: t.Optional(
      t.Array(
        t.Object({
          iso_3166_1: t.Optional(t.String({ example: 'AE' })),
          iso_639_1: t.Optional(t.String({ example: 'ar' })),
          name: t.Optional(t.String({ example: 'العربية' })),
          english_name: t.Optional(t.String({ example: 'Arabic' })),
          data: t.Optional(
            t.Object({
              title: t.Optional(t.String({ example: '' })),
              overview: t.Optional(t.String({ example: '' })),
              homepage: t.Optional(t.String({ example: '' })),
            }),
          ),
        }),
      ),
    ),
  }),
  companyDetailsParams: t.Object({
    company_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  companyDetailsResponse200: t.Object({
    description: t.Optional(t.String({ example: '' })),
    headquarters: t.Optional(t.String({ example: 'San Francisco, California' })),
    homepage: t.Optional(t.String({ example: 'https://www.lucasfilm.com' })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    logo_path: t.Optional(t.String({ example: '/o86DbpburjxrqAzEDhXZcyE8pDb.png' })),
    name: t.Optional(t.String({ example: 'Lucasfilm Ltd.' })),
    origin_country: t.Optional(t.String({ example: 'US' })),
    parent_company: t.Optional(t.Unknown()),
  }),
  companyAlternativeNamesParams: t.Object({
    company_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  companyAlternativeNamesResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ example: '루카스필름' })),
          type: t.Optional(t.String({ example: '' })),
        }),
      ),
    ),
  }),
  companyImagesParams: t.Object({
    company_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  companyImagesResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    logos: t.Optional(
      t.Array(
        t.Object({
          aspect_ratio: t.Optional(t.Number({ example: 2.97979797979798, default: 0 })),
          file_path: t.Optional(t.String({ example: '/o86DbpburjxrqAzEDhXZcyE8pDb.png' })),
          height: t.Optional(t.Integer({ maximum: 9007199254740991, example: 99, default: 0 })),
          id: t.Optional(t.String({ example: '5aa080d6c3a3683fea00011e' })),
          file_type: t.Optional(t.String({ example: '.svg' })),
          vote_average: t.Optional(t.Number({ example: 5.384, default: 0 })),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
          width: t.Optional(t.Integer({ maximum: 9007199254740991, example: 295, default: 0 })),
        }),
      ),
    ),
  }),
  configurationDetailsResponse200: t.Object({
    images: t.Optional(
      t.Object({
        base_url: t.Optional(t.String({ example: 'http://image.tmdb.org/t/p/' })),
        secure_base_url: t.Optional(t.String({ example: 'https://image.tmdb.org/t/p/' })),
        backdrop_sizes: t.Optional(t.Array(t.String({ example: 'w300' }))),
        logo_sizes: t.Optional(t.Array(t.String({ example: 'w45' }))),
        poster_sizes: t.Optional(t.Array(t.String({ example: 'w92' }))),
        profile_sizes: t.Optional(t.Array(t.String({ example: 'w45' }))),
        still_sizes: t.Optional(t.Array(t.String({ example: 'w92' }))),
      }),
    ),
    change_keys: t.Optional(t.Array(t.String({ example: 'adult' }))),
  }),
  configurationCountriesQuery: t.Object({ language: t.Optional(t.String({ default: 'en-US' })) }),
  configurationCountriesResponse200: t.Array(
    t.Object({
      iso_3166_1: t.Optional(t.String({ example: 'AD' })),
      english_name: t.Optional(t.String({ example: 'Andorra' })),
      native_name: t.Optional(t.String({ example: 'Andorra' })),
    }),
  ),
  configurationJobsResponse200: t.Array(
    t.Object({
      department: t.Optional(t.String({ example: 'Production' })),
      jobs: t.Optional(t.Array(t.String({ example: 'Casting' }))),
    }),
  ),
  configurationLanguagesResponse200: t.Array(
    t.Object({
      iso_639_1: t.Optional(t.String({ example: 'bi' })),
      english_name: t.Optional(t.String({ example: 'Bislama' })),
      name: t.Optional(t.String({ example: '' })),
    }),
  ),
  configurationPrimaryTranslationsResponse200: t.Array(t.String({ example: 'af-ZA' })),
  configurationTimezonesResponse200: t.Array(
    t.Object({
      iso_3166_1: t.Optional(t.String({ example: 'AD' })),
      zones: t.Optional(t.Array(t.String({ example: 'Europe/Andorra' }))),
    }),
  ),
  creditDetailsParams: t.Object({ credit_id: t.String() }),
  creditDetailsQuery: t.Object({ language: t.Optional(t.String({ default: 'en-US' })) }),
  creditDetailsResponse200: t.Object({
    credit_type: t.Optional(t.String({ example: 'cast' })),
    department: t.Optional(t.String({ example: 'Acting' })),
    job: t.Optional(t.String({ example: 'Actor' })),
    media: t.Optional(
      t.Object({
        adult: t.Optional(t.Boolean({ example: false, default: true })),
        backdrop_path: t.Optional(t.String({ example: '/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg' })),
        id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 100088, default: 0 })),
        name: t.Optional(t.String({ example: 'The Last of Us' })),
        original_language: t.Optional(t.String({ example: 'en' })),
        original_name: t.Optional(t.String({ example: 'The Last of Us' })),
        overview: t.Optional(
          t.String({
            example:
              'Zwanzig Jahre nachdem die moderne Zivilisation zerstört wurde. – Joel, ein abgehärteter Überlebender, wird angeheuert, um Ellie, ein 14-jähriges Mädchen, aus einer bedrückenden Quarantänezone zu schmuggeln. Was als kleiner Job beginnt, wird bald zu einer brutalen, herzzerreißenden Reise, bei der die beiden die USA durchqueren müssen und aufeinander angewiesen sind, um zu überleben.',
          }),
        ),
        poster_path: t.Optional(t.String({ example: '/igwIPNClQpGVzb61QlGqcpT5zUy.jpg' })),
        media_type: t.Optional(t.String({ example: 'tv' })),
        genre_ids: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991, example: 18, default: 0 })),
        ),
        popularity: t.Optional(t.Number({ example: 898.378, default: 0 })),
        first_air_date: t.Optional(t.String({ example: '2023-01-15' })),
        vote_average: t.Optional(t.Number({ example: 8.749, default: 0 })),
        vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3341, default: 0 })),
        origin_country: t.Optional(t.Array(t.String({ example: 'US' }))),
        character: t.Optional(t.String({ example: 'Joel Miller' })),
        episodes: t.Optional(t.Array(t.Unknown())),
        seasons: t.Optional(
          t.Array(
            t.Object({
              air_date: t.Optional(t.String({ example: '2023-01-15' })),
              episode_count: t.Optional(
                t.Integer({ maximum: 9007199254740991, example: 9, default: 0 }),
              ),
              id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 144593, default: 0 })),
              name: t.Optional(t.String({ example: 'Staffel 1' })),
              overview: t.Optional(
                t.String({
                  example:
                    'Die 1. Staffel der Endzeit-Horrorserie The Last of Us feierte ihre Premiere am 15. Januar 2023 bei HBO. In Staffel 1 beginnt für den Überlebenden Joel und das Mädchen Ellie eine Reise durch das postapokalyptische Amerika, in dem Plünderer und mutierte Wesen ihnen nach dem Leben trachten.',
                }),
              ),
              poster_path: t.Optional(t.String({ example: '/aUQKIpZZ31KWbpdHMCmaV76u78T.jpg' })),
              season_number: t.Optional(
                t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
              ),
              show_id: t.Optional(
                t.Integer({ maximum: 9007199254740991, example: 100088, default: 0 }),
              ),
            }),
          ),
        ),
      }),
    ),
    media_type: t.Optional(t.String({ example: 'tv' })),
    id: t.Optional(t.String({ example: '6024a814c0ae36003d59cc3c' })),
    person: t.Optional(
      t.Object({
        adult: t.Optional(t.Boolean({ example: false, default: true })),
        id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1253360, default: 0 })),
        name: t.Optional(t.String({ example: 'Pedro Pascal' })),
        original_name: t.Optional(t.String({ example: 'Pedro Pascal' })),
        media_type: t.Optional(t.String({ example: 'person' })),
        popularity: t.Optional(t.Number({ example: 106.095, default: 0 })),
        gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
        known_for_department: t.Optional(t.String({ example: 'Acting' })),
        profile_path: t.Optional(t.String({ example: '/dBOrm29cr7NUrjiDQMTtrTyDpfy.jpg' })),
      }),
    ),
  }),
  discoverMovieQuery: t.Object({
    certification: t.Optional(t.String()),
    'certification.gte': t.Optional(t.String()),
    'certification.lte': t.Optional(t.String()),
    certification_country: t.Optional(t.String()),
    include_adult: t.Optional(t.Boolean({ default: false })),
    include_video: t.Optional(t.Boolean({ default: false })),
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    primary_release_year: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'primary_release_date.gte': t.Optional(t.Date()),
    'primary_release_date.lte': t.Optional(t.Date()),
    region: t.Optional(t.String()),
    'release_date.gte': t.Optional(t.Date()),
    'release_date.lte': t.Optional(t.Date()),
    sort_by: t.Optional(
      t.UnionEnum(
        [
          'original_title.asc',
          'original_title.desc',
          'popularity.asc',
          'popularity.desc',
          'revenue.asc',
          'revenue.desc',
          'primary_release_date.asc',
          'title.asc',
          'title.desc',
          'primary_release_date.desc',
          'vote_average.asc',
          'vote_average.desc',
          'vote_count.asc',
          'vote_count.desc',
        ],
        { default: 'popularity.desc' },
      ),
    ),
    'vote_average.gte': t.Optional(t.Number({ format: 'float' })),
    'vote_average.lte': t.Optional(t.Number({ format: 'float' })),
    'vote_count.gte': t.Optional(t.Number({ format: 'float' })),
    'vote_count.lte': t.Optional(t.Number({ format: 'float' })),
    watch_region: t.Optional(t.String()),
    with_cast: t.Optional(t.String()),
    with_companies: t.Optional(t.String()),
    with_crew: t.Optional(t.String()),
    with_genres: t.Optional(t.String()),
    with_keywords: t.Optional(t.String()),
    with_origin_country: t.Optional(t.String()),
    with_original_language: t.Optional(t.String()),
    with_people: t.Optional(t.String()),
    with_release_type: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'with_runtime.gte': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'with_runtime.lte': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    with_watch_monetization_types: t.Optional(t.String()),
    with_watch_providers: t.Optional(t.String()),
    without_companies: t.Optional(t.String()),
    without_genres: t.Optional(t.String()),
    without_keywords: t.Optional(t.String()),
    without_watch_providers: t.Optional(t.String()),
    year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  discoverMovieResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/8YFL5QQVPy3AgrEQxNYVSgiPEbe.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 28, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 640146, default: 0 })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_title: t.Optional(t.String({ example: 'Ant-Man and the Wasp: Quantumania' })),
          overview: t.Optional(
            t.String({
              example:
                "Super-Hero partners Scott Lang and Hope van Dyne, along with with Hope's parents Janet van Dyne and Hank Pym, and Scott's daughter Cassie Lang, find themselves exploring the Quantum Realm, interacting with strange new creatures and embarking on an adventure that will push them beyond the limits of what they thought possible.",
            }),
          ),
          popularity: t.Optional(t.Number({ example: 9272.643, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/ngl2FKBlU4fhbdsrtdom9LVLBXw.jpg' })),
          release_date: t.Optional(t.String({ example: '2023-02-15' })),
          title: t.Optional(t.String({ example: 'Ant-Man and the Wasp: Quantumania' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 6.5, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1856, default: 0 }),
          ),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 38020, default: 0 })),
    total_results: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 760385, default: 0 }),
    ),
  }),
  discoverTvQuery: t.Object({
    'air_date.gte': t.Optional(t.Date()),
    'air_date.lte': t.Optional(t.Date()),
    first_air_date_year: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'first_air_date.gte': t.Optional(t.Date()),
    'first_air_date.lte': t.Optional(t.Date()),
    include_adult: t.Optional(t.Boolean({ default: false })),
    include_null_first_air_dates: t.Optional(t.Boolean({ default: false })),
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    screened_theatrically: t.Optional(t.Boolean()),
    sort_by: t.Optional(
      t.UnionEnum(
        [
          'first_air_date.asc',
          'first_air_date.desc',
          'name.asc',
          'name.desc',
          'original_name.asc',
          'original_name.desc',
          'popularity.asc',
          'popularity.desc',
          'vote_average.asc',
          'vote_average.desc',
          'vote_count.asc',
          'vote_count.desc',
        ],
        { default: 'popularity.desc' },
      ),
    ),
    timezone: t.Optional(t.String()),
    'vote_average.gte': t.Optional(t.Number({ format: 'float' })),
    'vote_average.lte': t.Optional(t.Number({ format: 'float' })),
    'vote_count.gte': t.Optional(t.Number({ format: 'float' })),
    'vote_count.lte': t.Optional(t.Number({ format: 'float' })),
    watch_region: t.Optional(t.String()),
    with_companies: t.Optional(t.String()),
    with_genres: t.Optional(t.String()),
    with_keywords: t.Optional(t.String()),
    with_networks: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    with_origin_country: t.Optional(t.String()),
    with_original_language: t.Optional(t.String()),
    'with_runtime.gte': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'with_runtime.lte': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    with_status: t.Optional(t.String()),
    with_watch_monetization_types: t.Optional(t.String()),
    with_watch_providers: t.Optional(t.String()),
    without_companies: t.Optional(t.String()),
    without_genres: t.Optional(t.String()),
    without_keywords: t.Optional(t.String()),
    without_watch_providers: t.Optional(t.String()),
    with_type: t.Optional(t.String()),
  }),
  discoverTvResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          backdrop_path: t.Optional(t.String({ example: '/mAJ84W6I8I272Da87qplS2Dp9ST.jpg' })),
          first_air_date: t.Optional(t.String({ example: '2023-01-23' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 9648, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 202250, default: 0 })),
          name: t.Optional(t.String({ example: 'Dirty Linen' })),
          origin_country: t.Optional(t.Array(t.String({ example: 'PH' }))),
          original_language: t.Optional(t.String({ example: 'tl' })),
          original_name: t.Optional(t.String({ example: 'Dirty Linen' })),
          overview: t.Optional(
            t.String({
              example:
                'To exact vengeance, a young woman infiltrates the household of an influential family as a housemaid to expose their dirty secrets. However, love will get in the way of her revenge plot.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 2684.061, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/ujlkQtHAVShWyWTloGU2Vh5Jbo9.jpg' })),
          vote_average: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
          ),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 13, default: 0 })),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7414, default: 0 })),
    total_results: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 148265, default: 0 }),
    ),
  }),
  findByIdParams: t.Object({ external_id: t.String() }),
  findByIdQuery: t.Object({
    external_source: t.UnionEnum(
      [
        'imdb_id',
        'facebook_id',
        'instagram_id',
        'tvdb_id',
        'tiktok_id',
        'twitter_id',
        'wikidata_id',
        'youtube_id',
      ],
      { default: undefined },
    ),
    language: t.Optional(t.String({ default: 'en-US' })),
  }),
  findByIdResponse200: t.Object({
    movie_results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/44immBwzhDVyjn87b3x3l9mlhAD.jpg' })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 934433, default: 0 })),
          title: t.Optional(t.String({ example: 'Scream VI' })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_title: t.Optional(t.String({ example: 'Scream VI' })),
          overview: t.Optional(
            t.String({
              example:
                'Following the latest Ghostface killings, the four survivors leave Woodsboro behind and start a fresh chapter.',
            }),
          ),
          poster_path: t.Optional(t.String({ example: '/wDWwtvkRRlgTiUr6TyLSMX8FCuZ.jpg' })),
          media_type: t.Optional(t.String({ example: 'movie' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 27, default: 0 })),
          ),
          popularity: t.Optional(t.Number({ example: 853.917, default: 0 })),
          release_date: t.Optional(t.String({ example: '2023-03-08' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 7.388, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 708, default: 0 }),
          ),
        }),
      ),
    ),
    person_results: t.Optional(t.Array(t.Unknown())),
    tv_results: t.Optional(t.Array(t.Unknown())),
    tv_episode_results: t.Optional(t.Array(t.Unknown())),
    tv_season_results: t.Optional(t.Array(t.Unknown())),
  }),
  genreMovieListQuery: t.Object({ language: t.Optional(t.String({ default: 'en' })) }),
  genreMovieListResponse200: t.Object({
    genres: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 28, default: 0 })),
          name: t.Optional(t.String({ example: 'Action' })),
        }),
      ),
    ),
  }),
  genreTvListQuery: t.Object({ language: t.Optional(t.String({ default: 'en' })) }),
  genreTvListResponse200: t.Object({
    genres: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10759, default: 0 })),
          name: t.Optional(t.String({ example: 'Action & Adventure' })),
        }),
      ),
    ),
  }),
  guestSessionRatedMoviesParams: t.Object({ guest_session_id: t.String() }),
  guestSessionRatedMoviesQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort_by: t.Optional(
      t.UnionEnum(['created_at.asc', 'created_at.desc'], { default: 'created_at.asc' }),
    ),
  }),
  guestSessionRatedMoviesResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/ikR2qy9xJCHX7M8i5rcvuNfdYXs.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 18, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 16, default: 0 })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_title: t.Optional(t.String({ example: 'Dancer in the Dark' })),
          overview: t.Optional(
            t.String({
              example:
                "Selma, a Czech immigrant on the verge of blindness, struggles to make ends meet for herself and her son, who has inherited the same genetic disorder and will suffer the same fate without an expensive operation. When life gets too difficult, Selma learns to cope through her love of musicals, escaping life's troubles - even if just for a moment - by dreaming up little numbers to the rhythmic beats of her surroundings.",
            }),
          ),
          popularity: t.Optional(t.Number({ example: 14.684, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/8Wdd3fQfbbQeoSfWpHrDfaFNhBU.jpg' })),
          release_date: t.Optional(t.String({ example: '2000-06-30' })),
          title: t.Optional(t.String({ example: 'Dancer in the Dark' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 7.885, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1549, default: 0 }),
          ),
          rating: t.Optional(t.Number({ example: 8.5, default: 0 })),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
  }),
  guestSessionRatedTvParams: t.Object({ guest_session_id: t.String() }),
  guestSessionRatedTvQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort_by: t.Optional(
      t.UnionEnum(['created_at.asc', 'created_at.desc'], { default: 'created_at.asc' }),
    ),
  }),
  guestSessionRatedTvResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 10765, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1399, default: 0 })),
          origin_country: t.Optional(t.Array(t.String({ example: 'US' }))),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_name: t.Optional(t.String({ example: 'Game of Thrones' })),
          overview: t.Optional(
            t.String({
              example:
                "Seven noble families fight for control of the mythical land of Westeros. Friction between the houses leads to full-scale war. All while a very ancient evil awakens in the farthest north. Amidst the war, a neglected military order of misfits, the Night's Watch, is all that stands between the realms of men and icy horrors beyond.",
            }),
          ),
          popularity: t.Optional(t.Number({ example: 404.299, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/7WUHnWGx5OO145IRxPDUkQSh4C7.jpg' })),
          first_air_date: t.Optional(t.String({ example: '2011-04-17' })),
          name: t.Optional(t.String({ example: 'Game of Thrones' })),
          vote_average: t.Optional(t.Number({ example: 8.436, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 21025, default: 0 }),
          ),
          rating: t.Optional(t.Number({ example: 8.5, default: 0 })),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
  }),
  guestSessionRatedTvEpisodesParams: t.Object({ guest_session_id: t.String() }),
  guestSessionRatedTvEpisodesQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort_by: t.Optional(
      t.UnionEnum(['created_at.asc', 'created_at.desc'], { default: 'created_at.asc' }),
    ),
  }),
  guestSessionRatedTvEpisodesResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          air_date: t.Optional(t.String({ example: '2011-04-17' })),
          episode_number: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 63056, default: 0 })),
          name: t.Optional(t.String({ example: 'Winter Is Coming' })),
          overview: t.Optional(
            t.String({
              example:
                "Jon Arryn, the Hand of the King, is dead. King Robert Baratheon plans to ask his oldest friend, Eddard Stark, to take Jon's place. Across the sea, Viserys Targaryen plans to wed his sister to a nomadic warlord in exchange for an army.",
            }),
          ),
          production_code: t.Optional(t.String({ example: '101' })),
          runtime: t.Optional(t.Integer({ maximum: 9007199254740991, example: 62, default: 0 })),
          season_number: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
          ),
          show_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1399, default: 0 })),
          still_path: t.Optional(t.String({ example: '/9hGF3WUkBf7cSjMg0cdMDHJkByd.jpg' })),
          vote_average: t.Optional(t.Number({ example: 7.843, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 286, default: 0 }),
          ),
          rating: t.Optional(t.Number({ example: 8.5, default: 0 })),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
  }),
  keywordDetailsParams: t.Object({
    keyword_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  keywordDetailsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1701, default: 0 })),
    name: t.Optional(t.String({ example: 'hero' })),
  }),
  keywordMoviesParams: t.Object({ keyword_id: t.String() }),
  keywordMoviesQuery: t.Object({
    include_adult: t.Optional(t.Boolean({ default: false })),
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  keywordMoviesResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1701, default: 0 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/3CxUndGhUcZdt1Zggjdb2HkLLQX.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 28, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 640146, default: 0 })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_title: t.Optional(t.String({ example: 'Ant-Man and the Wasp: Quantumania' })),
          overview: t.Optional(
            t.String({
              example:
                'Das Superhelden-Duo Scott Lang und Hope Van Dyne erkundet zusammen mit Hopes Eltern Hank Pym und Janet Van Dyne das Quantenreich, interagiert mit seltsamen neuen Kreaturen und begibt sich auf ein Abenteuer, das sie über die Grenzen dessen hinaustreiben wird, was sie für möglich gehalten haben.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 9200.005, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/nA5otwVxAfpBP4PVgeuBk3qHcLY.jpg' })),
          release_date: t.Optional(t.String({ example: '2023-02-15' })),
          title: t.Optional(t.String({ example: 'Ant-Man and the Wasp: Quantumania' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 6.5, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 2079, default: 0 }),
          ),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 11, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 211, default: 0 })),
  }),
  listAddMovieParams: t.Object({
    list_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  listAddMovieQuery: t.Object({ session_id: t.String() }),
  listAddMovieBody: t.Object({ RAW_BODY: t.Optional(t.String()) }),
  listAddMovieResponse200: t.Object({
    status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12, default: 0 })),
    status_message: t.Optional(t.String({ example: 'The item/record was updated successfully.' })),
  }),
  listCheckItemStatusParams: t.Object({
    list_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  listCheckItemStatusQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    movie_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  listCheckItemStatusResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    item_present: t.Optional(t.Boolean({ example: true, default: true })),
  }),
  listClearParams: t.Object({
    list_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  listClearQuery: t.Object({ session_id: t.String(), confirm: t.Boolean({ default: false }) }),
  listClearResponse200: t.Object({
    status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12, default: 0 })),
    status_message: t.Optional(t.String({ example: 'The item/record was updated successfully.' })),
  }),
  listCreateQuery: t.Object({ session_id: t.String() }),
  listCreateBody: t.Object({ RAW_BODY: t.String() }),
  listCreateResponse200: t.Object({
    status_message: t.Optional(t.String({ example: 'The item/record was created successfully.' })),
    success: t.Optional(t.Boolean({ example: true, default: true })),
    status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    list_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5861, default: 0 })),
  }),
  listDetailsParams: t.Object({
    list_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  listDetailsQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  listDetailsResponse200: t.Object({
    created_by: t.Optional(t.String({ example: 'travisbell' })),
    description: t.Optional(
      t.String({
        example:
          'The idea behind this list is to collect the live action comic book movies from within the Marvel franchise.',
      }),
    ),
    favorite_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
    id: t.Optional(t.String({ example: '1' })),
    items: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/14QbnygCuTO0vl7CAFmPf1fgZfV.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 28, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 634649, default: 0 })),
          media_type: t.Optional(t.String({ example: 'movie' })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_title: t.Optional(t.String({ example: 'Spider-Man: No Way Home' })),
          overview: t.Optional(
            t.String({
              example:
                'Peter Parker ist demaskiert und kann sein normales Leben nicht mehr von den hohen Einsätzen als Superheld trennen. Als er Doctor Strange um Hilfe bittet, wird die Lage noch gefährlicher und er muss entdecken, was es wirklich bedeutet, Spider-Man zu sein.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 398.217, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/iNKf4D0AzOj9GLq8ZyG3WZaqibL.jpg' })),
          release_date: t.Optional(t.String({ example: '2021-12-15' })),
          title: t.Optional(t.String({ example: 'Spider-Man: No Way Home' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 8, default: 0 }),
          ),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 17267, default: 0 }),
          ),
        }),
      ),
    ),
    item_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 59, default: 0 })),
    iso_639_1: t.Optional(t.String({ example: 'en' })),
    name: t.Optional(t.String({ example: 'The Marvel Universe' })),
    poster_path: t.Optional(t.String({ example: '/coJVIUEOToAEGViuhclM7pXC75R.jpg' })),
  }),
  listDeleteParams: t.Object({
    list_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  listDeleteQuery: t.Object({ session_id: t.String() }),
  listDeleteResponse200: t.Object({
    status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12, default: 0 })),
    status_message: t.Optional(t.String({ example: 'The item/record was updated successfully.' })),
  }),
  listRemoveMovieParams: t.Object({
    list_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  listRemoveMovieQuery: t.Object({ session_id: t.String() }),
  listRemoveMovieBody: t.Object({ RAW_BODY: t.String() }),
  listRemoveMovieResponse200: t.Object({
    status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 13, default: 0 })),
    status_message: t.Optional(t.String({ example: 'The item/record was deleted successfully.' })),
  }),
  movieNowPlayingListQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    region: t.Optional(t.String()),
  }),
  movieNowPlayingListResponse200: t.Object({
    dates: t.Optional(
      t.Object({
        maximum: t.Optional(t.String({ example: '2023-05-03' })),
        minimum: t.Optional(t.String({ example: '2023-03-16' })),
      }),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/iJQIbOPm81fPEGKt5BPuZmfnA54.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 16, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 502356, default: 0 })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_title: t.Optional(t.String({ example: 'The Super Mario Bros. Movie' })),
          overview: t.Optional(
            t.String({
              example:
                'While working underground to fix a water main, Brooklyn plumbers—and brothers—Mario and Luigi are transported down a mysterious pipe and wander into a magical new world. But when the brothers are separated, Mario embarks on an epic quest to find Luigi.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 6572.614, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg' })),
          release_date: t.Optional(t.String({ example: '2023-04-05' })),
          title: t.Optional(t.String({ example: 'The Super Mario Bros. Movie' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 7.5, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1456, default: 0 }),
          ),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 87, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1734, default: 0 })),
  }),
  moviePopularListQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    region: t.Optional(t.String()),
  }),
  moviePopularListResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/gMJngTNfaqCSCqGD4y8lVMZXKDn.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 28, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 640146, default: 0 })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_title: t.Optional(t.String({ example: 'Ant-Man and the Wasp: Quantumania' })),
          overview: t.Optional(
            t.String({
              example:
                "Super-Hero partners Scott Lang and Hope van Dyne, along with with Hope's parents Janet van Dyne and Hank Pym, and Scott's daughter Cassie Lang, find themselves exploring the Quantum Realm, interacting with strange new creatures and embarking on an adventure that will push them beyond the limits of what they thought possible.",
            }),
          ),
          popularity: t.Optional(t.Number({ example: 8567.865, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/ngl2FKBlU4fhbdsrtdom9LVLBXw.jpg' })),
          release_date: t.Optional(t.String({ example: '2023-02-15' })),
          title: t.Optional(t.String({ example: 'Ant-Man and the Wasp: Quantumania' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 6.5, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1886, default: 0 }),
          ),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 38029, default: 0 })),
    total_results: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 760569, default: 0 }),
    ),
  }),
  movieTopRatedListQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    region: t.Optional(t.String()),
  }),
  movieTopRatedListResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/tmU7GeKVybMWFButWEGl2M4GeiP.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 18, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 238, default: 0 })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_title: t.Optional(t.String({ example: 'The Godfather' })),
          overview: t.Optional(
            t.String({
              example:
                'Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family. When organized crime family patriarch, Vito Corleone barely survives an attempt on his life, his youngest son, Michael steps in to take care of the would-be killers, launching a campaign of bloody revenge.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 100.932, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/3bhkrj58Vtu7enYsRolD1fZdja1.jpg' })),
          release_date: t.Optional(t.String({ example: '1972-03-14' })),
          title: t.Optional(t.String({ example: 'The Godfather' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 8.7, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 17806, default: 0 }),
          ),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 552, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 11032, default: 0 })),
  }),
  movieUpcomingListQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    region: t.Optional(t.String()),
  }),
  movieUpcomingListResponse200: t.Object({
    dates: t.Optional(
      t.Object({
        maximum: t.Optional(t.String({ example: '2023-05-23' })),
        minimum: t.Optional(t.String({ example: '2023-05-04' })),
      }),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/7bWxAsNPv9CXHOhZbJVlj2KxgfP.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 27, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 713704, default: 0 })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_title: t.Optional(t.String({ example: 'Evil Dead Rise' })),
          overview: t.Optional(
            t.String({
              example:
                'Two sisters find an ancient vinyl that gives birth to bloodthirsty demons that run amok in a Los Angeles apartment building and thrusts them into a primal battle for survival as they face the most nightmarish version of family imaginable.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 1696.367, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/mIBCtPvKZQlxubxKMeViO2UrP3q.jpg' })),
          release_date: t.Optional(t.String({ example: '2023-04-12' })),
          title: t.Optional(t.String({ example: 'Evil Dead Rise' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
          ),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 207, default: 0 }),
          ),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 19, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 369, default: 0 })),
  }),
  movieDetailsParams: t.Object({
    movie_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  movieDetailsQuery: t.Object({
    append_to_response: t.Optional(t.String()),
    language: t.Optional(t.String({ default: 'en-US' })),
  }),
  movieDetailsResponse200: t.Object({
    adult: t.Optional(t.Boolean({ example: false, default: 'false' })),
    backdrop_path: t.Optional(t.String({ example: '/2w4xG178RpB4MDAIfTkqAuSJzec.jpg' })),
    belongs_to_collection: t.Optional(
      t.Object({
        id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10, default: 0 })),
        name: t.Optional(t.String({ example: 'Star Wars Collection' })),
        poster_path: t.Optional(t.String({ example: '/pWVLFh4OuejTpUaDQbB1C4zoS2p.jpg' })),
        backdrop_path: t.Optional(t.String({ example: '/iY2ujEY2m68OTTlPFTiHub9joHS.jpg' })),
      }),
    ),
    budget: t.Optional(t.Integer({ maximum: 9007199254740991, example: 11000000, default: 0 })),
    genres: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 12, default: 0 })),
          name: t.Optional(t.String({ example: 'Adventure' })),
        }),
      ),
    ),
    homepage: t.Optional(
      t.String({ example: 'http://www.starwars.com/films/star-wars-episode-iv-a-new-hope' }),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 11, default: 0 })),
    imdb_id: t.Optional(t.String({ example: 'tt0076759' })),
    origin_country: t.Optional(t.Array(t.String({ example: 'US' }))),
    original_language: t.Optional(t.String({ example: 'en' })),
    original_title: t.Optional(t.String({ example: 'Star Wars' })),
    overview: t.Optional(
      t.String({
        example:
          'Princess Leia is captured and held hostage by the evil Imperial forces in their effort to take over the galactic Empire. Venturesome Luke Skywalker and dashing captain Han Solo team together with the loveable robot duo R2-D2 and C-3PO to rescue the beautiful princess and restore peace and justice in the Empire.',
      }),
    ),
    popularity: t.Optional(t.Number({ example: 20.6912, default: 0 })),
    poster_path: t.Optional(t.String({ example: '/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg' })),
    production_companies: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
          logo_path: t.Optional(t.String({ example: '/tlVSws0RvvtPBwViUyOFAO0vcQS.png' })),
          name: t.Optional(t.String({ example: 'Lucasfilm Ltd.' })),
          origin_country: t.Optional(t.String({ example: 'US' })),
        }),
      ),
    ),
    production_countries: t.Optional(
      t.Array(
        t.Object({
          iso_3166_1: t.Optional(t.String({ example: 'US' })),
          name: t.Optional(t.String({ example: 'United States of America' })),
        }),
      ),
    ),
    release_date: t.Optional(t.String({ example: '1977-05-25' })),
    revenue: t.Optional(t.Integer({ maximum: 9007199254740991, example: 775398007, default: 0 })),
    runtime: t.Optional(t.Integer({ maximum: 9007199254740991, example: 121, default: 0 })),
    spoken_languages: t.Optional(
      t.Array(
        t.Object({
          english_name: t.Optional(t.String({ example: 'English' })),
          iso_639_1: t.Optional(t.String({ example: 'en' })),
          name: t.Optional(t.String({ example: 'English' })),
        }),
      ),
    ),
    status: t.Optional(t.String({ example: 'Released' })),
    tagline: t.Optional(t.String({ example: 'A long time ago in a galaxy far, far away...' })),
    title: t.Optional(t.String({ example: 'Star Wars' })),
    video: t.Optional(t.Boolean({ example: false, default: 'false' })),
    vote_average: t.Optional(t.Number({ example: 8.2, default: 0 })),
    vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 22061, default: 0 })),
  }),
  movieAccountStatesParams: t.Object({
    movie_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  movieAccountStatesQuery: t.Object({
    session_id: t.Optional(t.String()),
    guest_session_id: t.Optional(t.String()),
  }),
  movieAccountStatesResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 550, default: 0 })),
    favorite: t.Optional(t.Boolean({ example: true, default: true })),
    rated: t.Optional(
      t.Object({
        value: t.Optional(t.Integer({ maximum: 9007199254740991, example: 9, default: 0 })),
      }),
    ),
    watchlist: t.Optional(t.Boolean({ example: false, default: true })),
  }),
  movieAlternativeTitlesParams: t.Object({
    movie_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  movieAlternativeTitlesQuery: t.Object({ country: t.Optional(t.String()) }),
  movieAlternativeTitlesResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 550, default: 0 })),
    titles: t.Optional(
      t.Array(
        t.Object({
          iso_3166_1: t.Optional(t.String({ example: 'RS' })),
          title: t.Optional(t.String({ example: 'Borilački klub' })),
          type: t.Optional(t.String({ example: '' })),
        }),
      ),
    ),
  }),
  movieChangesParams: t.Object({
    movie_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  movieChangesQuery: t.Object({
    end_date: t.Optional(t.Date()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    start_date: t.Optional(t.Date()),
  }),
  movieChangesResponse200: t.Object({
    changes: t.Optional(
      t.Array(
        t.Object({
          key: t.Optional(t.String({ example: 'images' })),
          items: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(t.String({ example: '643197b96dea3a00d4377270' })),
                action: t.Optional(t.String({ example: 'added' })),
                time: t.Optional(t.String({ example: '2023-04-08 16:35:05 UTC' })),
                iso_639_1: t.Optional(t.String({ example: '' })),
                iso_3166_1: t.Optional(t.String({ example: '' })),
                value: t.Optional(
                  t.Object({
                    poster: t.Optional(
                      t.Object({
                        file_path: t.Optional(
                          t.String({ example: '/s9ZrHprviFCx3azfWNBtt1LPSnL.jpg' }),
                        ),
                      }),
                    ),
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
  }),
  movieCreditsParams: t.Object({
    movie_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  movieCreditsQuery: t.Object({ language: t.Optional(t.String({ default: 'en-US' })) }),
  movieCreditsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 550, default: 0 })),
    cast: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 819, default: 0 })),
          known_for_department: t.Optional(t.String({ example: 'Acting' })),
          name: t.Optional(t.String({ example: 'Edward Norton' })),
          original_name: t.Optional(t.String({ example: 'Edward Norton' })),
          popularity: t.Optional(t.Number({ example: 26.99, default: 0 })),
          profile_path: t.Optional(t.String({ example: '/8nytsqL59SFJTVYVrN72k6qkGgJ.jpg' })),
          cast_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
          character: t.Optional(t.String({ example: 'The Narrator' })),
          credit_id: t.Optional(t.String({ example: '52fe4250c3a36847f80149f3' })),
          order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
        }),
      ),
    ),
    crew: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 376, default: 0 })),
          known_for_department: t.Optional(t.String({ example: 'Production' })),
          name: t.Optional(t.String({ example: 'Arnon Milchan' })),
          original_name: t.Optional(t.String({ example: 'Arnon Milchan' })),
          popularity: t.Optional(t.Number({ example: 2.931, default: 0 })),
          profile_path: t.Optional(t.String({ example: '/b2hBExX4NnczNAnLuTBF4kmNhZm.jpg' })),
          credit_id: t.Optional(t.String({ example: '55731b8192514111610027d7' })),
          department: t.Optional(t.String({ example: 'Production' })),
          job: t.Optional(t.String({ example: 'Executive Producer' })),
        }),
      ),
    ),
  }),
  movieExternalIdsParams: t.Object({
    movie_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  movieExternalIdsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 550, default: 0 })),
    imdb_id: t.Optional(t.String({ example: 'tt0137523' })),
    wikidata_id: t.Optional(t.Unknown()),
    facebook_id: t.Optional(t.String({ example: 'FightClub' })),
    instagram_id: t.Optional(t.Unknown()),
    twitter_id: t.Optional(t.Unknown()),
  }),
  movieImagesParams: t.Object({
    movie_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  movieImagesQuery: t.Object({
    include_image_language: t.Optional(t.String()),
    language: t.Optional(t.String()),
  }),
  movieImagesResponse200: t.Object({
    backdrops: t.Optional(
      t.Array(
        t.Object({
          aspect_ratio: t.Optional(t.Number({ example: 1.778, default: 0 })),
          height: t.Optional(t.Integer({ maximum: 9007199254740991, example: 800, default: 0 })),
          iso_639_1: t.Optional(t.Unknown()),
          file_path: t.Optional(t.String({ example: '/hZkgoQYus5vegHoetLkCJzb17zJ.jpg' })),
          vote_average: t.Optional(t.Number({ example: 5.622, default: 0 })),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20, default: 0 })),
          width: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1422, default: 0 })),
        }),
      ),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 550, default: 0 })),
    logos: t.Optional(
      t.Array(
        t.Object({
          aspect_ratio: t.Optional(t.Number({ example: 5.203, default: 0 })),
          height: t.Optional(t.Integer({ maximum: 9007199254740991, example: 79, default: 0 })),
          iso_639_1: t.Optional(t.String({ example: 'he' })),
          file_path: t.Optional(t.String({ example: '/c1KLulrIhUqY5fT42nmC5aERGCp.png' })),
          vote_average: t.Optional(t.Number({ example: 5.312, default: 0 })),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
          width: t.Optional(t.Integer({ maximum: 9007199254740991, example: 411, default: 0 })),
        }),
      ),
    ),
    posters: t.Optional(
      t.Array(
        t.Object({
          aspect_ratio: t.Optional(t.Number({ example: 0.667, default: 0 })),
          height: t.Optional(t.Integer({ maximum: 9007199254740991, example: 900, default: 0 })),
          iso_639_1: t.Optional(t.String({ example: 'pt' })),
          file_path: t.Optional(t.String({ example: '/r3pPehX4ik8NLYPpbDRAh0YRtMb.jpg' })),
          vote_average: t.Optional(t.Number({ example: 5.258, default: 0 })),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 6, default: 0 })),
          width: t.Optional(t.Integer({ maximum: 9007199254740991, example: 600, default: 0 })),
        }),
      ),
    ),
  }),
  movieKeywordsParams: t.Object({ movie_id: t.String() }),
  movieKeywordsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 550, default: 0 })),
    keywords: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 818, default: 0 })),
          name: t.Optional(t.String({ example: 'based on novel or book' })),
        }),
      ),
    ),
  }),
  movieLatestIdResponse200: t.Object({
    adult: t.Optional(t.Boolean({ example: false, default: true })),
    backdrop_path: t.Optional(t.Unknown()),
    belongs_to_collection: t.Optional(t.Unknown()),
    budget: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
    genres: t.Optional(t.Array(t.Unknown())),
    homepage: t.Optional(t.String({ example: '' })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1119232, default: 0 })),
    imdb_id: t.Optional(t.Unknown()),
    original_language: t.Optional(t.String({ example: 'fr' })),
    original_title: t.Optional(t.String({ example: 'König Charles III' })),
    overview: t.Optional(t.String({ example: '' })),
    popularity: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
    poster_path: t.Optional(t.Unknown()),
    production_companies: t.Optional(t.Array(t.Unknown())),
    production_countries: t.Optional(t.Array(t.Unknown())),
    release_date: t.Optional(t.String({ example: '' })),
    revenue: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
    runtime: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
    spoken_languages: t.Optional(t.Array(t.Unknown())),
    status: t.Optional(t.String({ example: 'Released' })),
    tagline: t.Optional(t.String({ example: '' })),
    title: t.Optional(t.String({ example: 'König Charles III' })),
    video: t.Optional(t.Boolean({ example: false, default: true })),
    vote_average: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
    vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
  }),
  movieListsParams: t.Object({
    movie_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  movieListsQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  movieListsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 550, default: 0 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          description: t.Optional(t.String({ example: 'Movies I own' })),
          favorite_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 0, default: 0 }),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8248696, default: 0 })),
          item_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 409, default: 0 }),
          ),
          iso_639_1: t.Optional(t.String({ example: 'en' })),
          list_type: t.Optional(t.String({ example: 'movie' })),
          name: t.Optional(t.String({ example: 'My Movies' })),
          poster_path: t.Optional(t.Unknown()),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 122, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2422, default: 0 })),
  }),
  movieRecommendationsParams: t.Object({
    movie_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  movieRecommendationsQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  movieRecommendationsResponse200: t.Object({}),
  movieReleaseDatesParams: t.Object({
    movie_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  movieReleaseDatesResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 550, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          iso_3166_1: t.Optional(t.String({ example: 'BG' })),
          release_dates: t.Optional(
            t.Array(
              t.Object({
                certification: t.Optional(t.String({ example: 'c' })),
                descriptors: t.Optional(t.Array(t.Unknown())),
                iso_639_1: t.Optional(t.String({ example: '' })),
                note: t.Optional(t.String({ example: '' })),
                release_date: t.Optional(t.String({ example: '2012-08-28T00:00:00.000Z' })),
                type: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
              }),
            ),
          ),
        }),
      ),
    ),
  }),
  movieReviewsParams: t.Object({
    movie_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  movieReviewsQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  movieReviewsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 550, default: 0 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          author: t.Optional(t.String({ example: 'Goddard' })),
          author_details: t.Optional(
            t.Object({
              name: t.Optional(t.String({ example: '' })),
              username: t.Optional(t.String({ example: 'Goddard' })),
              avatar_path: t.Optional(
                t.String({
                  example:
                    '/https://secure.gravatar.com/avatar/f248ec34f953bc62cafcbdd81fddd6b6.jpg',
                }),
              ),
              rating: t.Optional(t.Unknown()),
            }),
          ),
          content: t.Optional(
            t.String({
              example:
                'Pretty awesome movie.  It shows what one crazy person can convince other crazy people to do.  Everyone needs something to believe in.  I recommend Jesus Christ, but they want Tyler Durden.',
            }),
          ),
          created_at: t.Optional(t.String({ example: '2018-06-09T17:51:53.359Z' })),
          id: t.Optional(t.String({ example: '5b1c13b9c3a36848f2026384' })),
          updated_at: t.Optional(t.String({ example: '2021-06-23T15:58:09.421Z' })),
          url: t.Optional(
            t.String({ example: 'https://www.themoviedb.org/review/5b1c13b9c3a36848f2026384' }),
          ),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8, default: 0 })),
  }),
  movieSimilarParams: t.Object({
    movie_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  movieSimilarQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  movieSimilarResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/3YAldML4EDyoC6RBpzceALigrAZ.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 18, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 9300, default: 0 })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_title: t.Optional(t.String({ example: 'Orlando' })),
          overview: t.Optional(
            t.String({
              example:
                'England, 1600. Queen Elizabeth I promises Orlando, a young nobleman obsessed with poetry, that she will grant him land and fortune if he agrees to satisfy a very particular request.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 7.768, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/xvz0qZkXXMq3dH2Revxii8drxWc.jpg' })),
          release_date: t.Optional(t.String({ example: '1992-12-11' })),
          title: t.Optional(t.String({ example: 'Orlando' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 6.966, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 262, default: 0 }),
          ),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 364, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7269, default: 0 })),
  }),
  movieTranslationsParams: t.Object({
    movie_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  movieTranslationsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 550, default: 0 })),
    translations: t.Optional(
      t.Array(
        t.Object({
          iso_3166_1: t.Optional(t.String({ example: 'SA' })),
          iso_639_1: t.Optional(t.String({ example: 'ar' })),
          name: t.Optional(t.String({ example: 'العربية' })),
          english_name: t.Optional(t.String({ example: 'Arabic' })),
          data: t.Optional(
            t.Object({
              homepage: t.Optional(t.String({ example: '' })),
              overview: t.Optional(
                t.String({
                  example:
                    'إدوارد يتعرض لضغوط حتى يصل به الحال إلى أنه لا يستطيع النوم لفتراتٍ طويلة، لكنه يجد بعض السلام في جلسات العلاج النفسي الجماعي، يتعرف إدوارد على أحد الأشخاص وهو (تايلر ديردن) الذي يحرره من تعلقه بالأشياء الذي تستعبده ،ثم يحرره من خوفه من الناس. يقومان معًا بإنشاء نادي القتال الذي يجذب الكثير من الأفراد المحبطين ،الذين يقومون بإخراج طاقة غضبهم وكرههم للعالم في القتال.',
                }),
              ),
              runtime: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
              tagline: t.Optional(t.String({ example: '' })),
              title: t.Optional(t.String({ example: '' })),
            }),
          ),
        }),
      ),
    ),
  }),
  movieVideosParams: t.Object({
    movie_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  movieVideosQuery: t.Object({ language: t.Optional(t.String({ default: 'en-US' })) }),
  movieVideosResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 550, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          iso_639_1: t.Optional(t.String({ example: 'en' })),
          iso_3166_1: t.Optional(t.String({ example: 'US' })),
          name: t.Optional(
            t.String({
              example:
                'Fight Club (1999) Trailer - Starring Brad Pitt, Edward Norton, Helena Bonham Carter',
            }),
          ),
          key: t.Optional(t.String({ example: 'O-b2VfmmbyA' })),
          site: t.Optional(t.String({ example: 'YouTube' })),
          size: t.Optional(t.Integer({ maximum: 9007199254740991, example: 720, default: 0 })),
          type: t.Optional(t.String({ example: 'Trailer' })),
          official: t.Optional(t.Boolean({ example: false, default: true })),
          published_at: t.Optional(t.String({ example: '2016-03-05T02:03:14.000Z' })),
          id: t.Optional(t.String({ example: '639d5326be6d88007f170f44' })),
        }),
      ),
    ),
  }),
  movieWatchProvidersParams: t.Object({
    movie_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  movieWatchProvidersResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 550, default: 0 })),
    results: t.Optional(
      t.Object({
        AE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=AE',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 12, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        AL: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=AL',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 35, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Rakuten TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 9, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        AR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=AR',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        AT: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=AT',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 337, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Disney Plus' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        AU: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=AU',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BA: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=BA',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 35, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Rakuten TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 9, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BB: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=BB',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 28, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=BE',
              }),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 337, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Disney Plus' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BG: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=BG',
              }),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BH: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=BH',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1000, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BO: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=BO',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=BR',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BS: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=BS',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 28, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CA: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=CA',
              }),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 8, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/sB5vHrmYmliwUvBwZe8HpXo9r8m.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 305, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Crave Starz' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CH: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=CH',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/rVOOhp6V8FheEAKtFAJMLMbnaMZ.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 150, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'blue TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/rVOOhp6V8FheEAKtFAJMLMbnaMZ.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 150, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'blue TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CL: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=CL',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CO: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=CO',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=CR',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CV: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=CV',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 13, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 13, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CZ: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=CZ',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/wTF37o4jOkQfjnWe41gmeuASYZA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 308, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'O2 TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        DE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=DE',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 337, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Disney Plus' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        DK: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=DK',
              }),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 337, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Disney Plus' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        DO: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=DO',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        EC: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=EC',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 11, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 11, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        EE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=EE',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        EG: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=EG',
              }),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        ES: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=ES',
              }),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
            ads: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 35, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Rakuten TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 11, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        FI: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=FI',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 337, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Disney Plus' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        FJ: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=FJ',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1000, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        FR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=FR',
              }),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        GB: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=GB',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 337, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Disney Plus' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        GF: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=GF',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 30, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        GI: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=GI',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        GR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=GR',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        GT: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=GT',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        HK: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=HK',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        HN: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=HN',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        HR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=HR',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
            ads: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/xrHrIraInfRXnrz1zHhY1tXJowg.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 572, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'RTL Play' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 30, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        HU: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=HU',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        ID: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=ID',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/7Fl8ylPDclt3ZYgNbW2t7rbZE9I.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 122, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Hotstar' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        IE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=IE',
              }),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        IL: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=IL',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 28, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        IN: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=IN',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 8, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 8, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        IQ: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=IQ',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        IS: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=IS',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 337, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Disney Plus' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        IT: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=IT',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 35, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Rakuten TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 35, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Rakuten TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        JM: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=JM',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 27, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        JO: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=JO',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1000, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        JP: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=JP',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 337, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Disney Plus' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/g8jqHtXJsMlc8B1Gb0Rt8AvUJMn.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 85, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'dTV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        KR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=KR',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/2ioan5BX5L9tz4fIGU93blTeFhv.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 356, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'wavve' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        KW: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=KW',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1000, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        LB: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=LB',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1000, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        LI: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=LI',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 337, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Disney Plus' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 30, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        LT: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=LT',
              }),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/xTVM8uXT9QocigQ07LE7Irc65W2.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 553, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Telia Play' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 15, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        LV: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=LV',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MD: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=MD',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1000, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 26, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MK: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=MK',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 29, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 35, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Rakuten TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 9, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MT: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=MT',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 35, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Rakuten TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 9, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 35, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Rakuten TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 9, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MU: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=MU',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 15, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 15, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MX: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=MX',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MY: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=MY',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/7Fl8ylPDclt3ZYgNbW2t7rbZE9I.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 122, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Hotstar' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 0, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MZ: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=MZ',
              }),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 16, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 16, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        NL: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=NL',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/llmnYOyknekZsXtkCaazKjhTLvG.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 71, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Pathé Thuis' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/llmnYOyknekZsXtkCaazKjhTLvG.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 71, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Pathé Thuis' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 337, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Disney Plus' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        NO: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=NO',
              }),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 337, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Disney Plus' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        NZ: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=NZ',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        OM: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=OM',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1000, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1000, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PA: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=PA',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=PE',
              }),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PH: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=PH',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PK: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=PK',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/t2yyOv40HZeVlLjYsCsPHnWLk4W.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 8, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Netflix' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 0, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PL: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=PL',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PS: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=PS',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PT: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=PT',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/dUeHhim2WUZz8S7EWjv0Ws6anRP.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 242, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Meo' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 337, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Disney Plus' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PY: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=PY',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        QA: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=QA',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1000, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        RO: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=RO',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        RS: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=RS',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 35, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Rakuten TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 9, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        RU: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=RU',
              }),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/o9ExgOSLF3OTwR6T3DJOuwOKJgq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 113, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Ivi' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1000, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/o9ExgOSLF3OTwR6T3DJOuwOKJgq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 113, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Ivi' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1000, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/zLM7f1w2L8TU2Fspzns72m6h3yY.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 501, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Wink' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1000, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SA: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=SA',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 28, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=SE',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 68, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Microsoft Store' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 68, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Microsoft Store' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 337, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Disney Plus' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SG: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=SG',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SI: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=SI',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5GEbAhFW2S5T8zVc1MNvz00pIzM.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 35, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Rakuten TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 9, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SK: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=SK',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SM: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=SM',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/7rwgEs15tFwyR9NPQ5vpzxTj19Q.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 337, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Disney Plus' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 30, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SV: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=SV',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        TH: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=TH',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/7Fl8ylPDclt3ZYgNbW2t7rbZE9I.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 122, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Hotstar' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 0, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        TR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=TR',
              }),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        TT: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=TT',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 11, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        TW: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=TW',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        UG: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=UG',
              }),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 16, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 16, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        US: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=US',
              }),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 13, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jPXksae158ukMLFhhlNvzsvaEyt.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 257, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'fuboTV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        UY: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=UY',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        VE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=VE',
              }),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        YE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=YE',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        ZA: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/movie/550-fight-club/watch?locale=ZA',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/emthp39XA2YScoYL1p0sdbAH2WA.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 119, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Prime Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
  }),
  movieAddRatingParams: t.Object({
    movie_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  movieAddRatingQuery: t.Object({
    guest_session_id: t.Optional(t.String()),
    session_id: t.Optional(t.String()),
  }),
  movieAddRatingHeaders: t.Object({
    'content-type': t.String({ default: 'application/json;charset=utf-8' }),
  }),
  movieAddRatingBody: t.Object({ RAW_BODY: t.String() }),
  movieAddRatingResponse200: t.Object({
    status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    status_message: t.Optional(t.String({ example: 'Success.' })),
  }),
  movieDeleteRatingParams: t.Object({
    movie_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  movieDeleteRatingQuery: t.Object({
    guest_session_id: t.Optional(t.String()),
    session_id: t.Optional(t.String()),
  }),
  movieDeleteRatingHeaders: t.Object({
    'content-type': t.Optional(t.String({ default: 'application/json;charset=utf-8' })),
  }),
  movieDeleteRatingResponse200: t.Object({
    status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 13, default: 0 })),
    status_message: t.Optional(t.String({ example: 'The item/record was deleted successfully.' })),
  }),
  networkDetailsParams: t.Object({
    network_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  networkDetailsResponse200: t.Object({
    headquarters: t.Optional(t.String({ example: 'New York City, New York' })),
    homepage: t.Optional(t.String({ example: 'https://www.hbo.com' })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 49, default: 0 })),
    logo_path: t.Optional(t.String({ example: '/tuomPhY2UtuPTqqFnKMVHvSb724.png' })),
    name: t.Optional(t.String({ example: 'HBO' })),
    origin_country: t.Optional(t.String({ example: 'US' })),
  }),
  detailsCopyParams: t.Object({
    network_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  detailsCopyResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 49, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ example: 'Home Box Office' })),
          type: t.Optional(t.String({ example: '' })),
        }),
      ),
    ),
  }),
  alternativeNamesCopyParams: t.Object({
    network_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  alternativeNamesCopyResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 49, default: 0 })),
    logos: t.Optional(
      t.Array(
        t.Object({
          aspect_ratio: t.Optional(t.Number({ example: 2.425287356321839, default: 0 })),
          file_path: t.Optional(t.String({ example: '/tuomPhY2UtuPTqqFnKMVHvSb724.png' })),
          height: t.Optional(t.Integer({ maximum: 9007199254740991, example: 174, default: 0 })),
          id: t.Optional(t.String({ example: '5a7a67a40e0a26020a000091' })),
          file_type: t.Optional(t.String({ example: '.svg' })),
          vote_average: t.Optional(t.Number({ example: 5.318, default: 0 })),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
          width: t.Optional(t.Integer({ maximum: 9007199254740991, example: 422, default: 0 })),
        }),
      ),
    ),
  }),
  personPopularListQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  personPopularListResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 224513, default: 0 })),
          known_for: t.Optional(
            t.Array(
              t.Object({
                adult: t.Optional(t.Boolean({ example: false, default: true })),
                backdrop_path: t.Optional(
                  t.String({ example: '/ilRyazdMJwN05exqhwK4tMKBYZs.jpg' }),
                ),
                genre_ids: t.Optional(
                  t.Array(t.Integer({ maximum: 9007199254740991, example: 878, default: 0 })),
                ),
                id: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 335984, default: 0 }),
                ),
                media_type: t.Optional(t.String({ example: 'movie' })),
                original_language: t.Optional(t.String({ example: 'en' })),
                original_title: t.Optional(t.String({ example: 'Blade Runner 2049' })),
                overview: t.Optional(
                  t.String({
                    example:
                      "Thirty years after the events of the first film, a new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos. K's discovery leads him on a quest to find Rick Deckard, a former LAPD blade runner who has been missing for 30 years.",
                  }),
                ),
                poster_path: t.Optional(t.String({ example: '/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg' })),
                release_date: t.Optional(t.String({ example: '2017-10-04' })),
                title: t.Optional(t.String({ example: 'Blade Runner 2049' })),
                video: t.Optional(t.Boolean({ example: false, default: true })),
                vote_average: t.Optional(t.Number({ example: 7.5, default: 0 })),
                vote_count: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 11771, default: 0 }),
                ),
              }),
            ),
          ),
          known_for_department: t.Optional(t.String({ example: 'Acting' })),
          name: t.Optional(t.String({ example: 'Ana de Armas' })),
          popularity: t.Optional(t.Number({ example: 343.33, default: 0 })),
          profile_path: t.Optional(t.String({ example: '/3vxvsmYLTf4jnr163SUlBIw51ee.jpg' })),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 500, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10000, default: 0 })),
  }),
  personDetailsParams: t.Object({
    person_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  personDetailsQuery: t.Object({
    append_to_response: t.Optional(t.String()),
    language: t.Optional(t.String({ default: 'en-US' })),
  }),
  personDetailsResponse200: t.Object({
    adult: t.Optional(t.Boolean({ example: false, default: true })),
    also_known_as: t.Optional(t.Array(t.String({ example: 'Thomas Jeffrey Hanks' }))),
    biography: t.Optional(
      t.String({
        example:
          "Thomas Jeffrey Hanks (born July 9, 1956) is an American actor and filmmaker. Known for both his comedic and dramatic roles, Hanks is one of the most popular and recognizable film stars worldwide, and is widely regarded as an American cultural icon.\n\nHanks made his breakthrough with leading roles in the comedies Splash (1984) and Big (1988). He won two consecutive Academy Awards for Best Actor for starring as a gay lawyer suffering from AIDS in Philadelphia (1993) and a young man with below-average IQ in Forrest Gump (1994). Hanks collaborated with film director Steven Spielberg on five films: Saving Private Ryan (1998), Catch Me If You Can (2002), The Terminal (2004), Bridge of Spies (2015), and The Post (2017), as well as the 2001 miniseries Band of Brothers, which launched him as a director, producer, and screenwriter.\n\nHanks' other notable films include the romantic comedies Sleepless in Seattle (1993) and You've Got Mail (1998); the dramas Apollo 13 (1995), The Green Mile (1999), Cast Away (2000), Road to Perdition (2002), and Cloud Atlas (2012); and the biographical dramas Saving Mr. Banks (2013), Captain Phillips (2013), Sully (2016), and A Beautiful Day in the Neighborhood (2019). He has also appeared as the title character in the Robert Langdon film series, and has voiced Sheriff Woody in the Toy Story film series.\n\nDescription above from the Wikipedia article Tom Hanks, licensed under CC-BY-SA, full list of contributors on Wikipedia.",
      }),
    ),
    birthday: t.Optional(t.String({ example: '1956-07-09' })),
    deathday: t.Optional(t.Unknown()),
    gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
    homepage: t.Optional(t.Unknown()),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 31, default: 0 })),
    imdb_id: t.Optional(t.String({ example: 'nm0000158' })),
    known_for_department: t.Optional(t.String({ example: 'Acting' })),
    name: t.Optional(t.String({ example: 'Tom Hanks' })),
    place_of_birth: t.Optional(t.String({ example: 'Concord, California, USA' })),
    popularity: t.Optional(t.Number({ example: 82.989, default: 0 })),
    profile_path: t.Optional(t.String({ example: '/xndWFsBlClOJFRdhSt4NBwiPq2o.jpg' })),
  }),
  personChangesParams: t.Object({
    person_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  personChangesQuery: t.Object({
    end_date: t.Optional(t.Date()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    start_date: t.Optional(t.Date()),
  }),
  personChangesResponse200: t.Object({
    changes: t.Optional(
      t.Array(
        t.Object({
          key: t.Optional(t.String({ example: 'biography' })),
          items: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(t.String({ example: '640469b113654500ba4e859a' })),
                action: t.Optional(t.String({ example: 'added' })),
                time: t.Optional(t.String({ example: '2023-03-05 10:06:41 UTC' })),
                iso_639_1: t.Optional(t.String({ example: 'ca' })),
                iso_3166_1: t.Optional(t.String({ example: 'ES' })),
                value: t.Optional(
                  t.String({
                    example:
                      'Thomas "Tom" Jeffrey Hanks (Concord, Califòrnia, 9 de juliol de 1956) és un actor de cinema i productor estatunidenc, guanyador dues vegades de l\'Oscar al millor actor i considerat un dels més versàtils i talentosos del cinema actual.\n\nHanks és l\'actor que més diners ha guanyat de tota la història del cinema amb un total de gairebé sis mil milions de dòlars (setembre 2006). És també copropietari de Playtone, una companyia de producció de pel·lícules.',
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
  }),
  personCombinedCreditsParams: t.Object({ person_id: t.String() }),
  personCombinedCreditsQuery: t.Object({ language: t.Optional(t.String({ default: 'en-US' })) }),
  personCombinedCreditsResponse200: t.Object({
    cast: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/3h1JZGDhZ8nzxdgvkxha0qBqi05.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 35, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 13, default: 0 })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_title: t.Optional(t.String({ example: 'Forrest Gump' })),
          overview: t.Optional(
            t.String({
              example:
                'A man with a low IQ has accomplished great things in his life and been present during significant historic events—in each case, far exceeding what anyone imagined he could do. But despite all he has achieved, his one true love eludes him.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 62.225, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg' })),
          release_date: t.Optional(t.String({ example: '1994-06-23' })),
          title: t.Optional(t.String({ example: 'Forrest Gump' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 8.481, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 24535, default: 0 }),
          ),
          character: t.Optional(t.String({ example: 'Forrest Gump' })),
          credit_id: t.Optional(t.String({ example: '52fe420ec3a36847f800074f' })),
          order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
          media_type: t.Optional(t.String({ example: 'movie' })),
        }),
      ),
    ),
    crew: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/tx3uj8GPWf5pzb0gWATJ4bokNHI.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 99, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 87061, default: 0 })),
          original_language: t.Optional(t.String({ example: 'fr' })),
          original_title: t.Optional(t.String({ example: 'Le Voyage extraordinaire' })),
          overview: t.Optional(
            t.String({
              example:
                'An account of the extraordinary life of film pioneer Georges Méliès (1861-1938) and the amazing story of the copy in color of his masterpiece “A Trip to the Moon” (1902), unexpectedly found in Spain and restored thanks to the heroic efforts of a group of true cinema lovers.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 6.007, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/zHNNT9gfiGsuadR6x38KYOp6ekq.jpg' })),
          release_date: t.Optional(t.String({ example: '2011-12-08' })),
          title: t.Optional(t.String({ example: 'The Extraordinary Voyage' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 7.6, default: 0 })),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 47, default: 0 })),
          credit_id: t.Optional(t.String({ example: '5d818a63d34eb3002c4f8fea' })),
          department: t.Optional(t.String({ example: 'Crew' })),
          job: t.Optional(t.String({ example: 'Thanks' })),
          media_type: t.Optional(t.String({ example: 'movie' })),
        }),
      ),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 31, default: 0 })),
  }),
  personExternalIdsParams: t.Object({
    person_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  personExternalIdsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 31, default: 0 })),
    freebase_mid: t.Optional(t.String({ example: '/m/0bxtg' })),
    freebase_id: t.Optional(t.String({ example: '/en/tom_hanks' })),
    imdb_id: t.Optional(t.String({ example: 'nm0000158' })),
    tvrage_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 14293, default: 0 })),
    wikidata_id: t.Optional(t.String({ example: 'Q2263' })),
    facebook_id: t.Optional(t.String({ example: 'TomHanks' })),
    instagram_id: t.Optional(t.String({ example: 'tomhanks' })),
    tiktok_id: t.Optional(t.String({ example: 'tomhanks' })),
    twitter_id: t.Optional(t.String({ example: 'tomhanks' })),
    youtube_id: t.Optional(t.Unknown()),
  }),
  personImagesParams: t.Object({
    person_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  personImagesResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 287, default: 0 })),
    profiles: t.Optional(
      t.Array(
        t.Object({
          aspect_ratio: t.Optional(t.Number({ example: 0.666, default: 0 })),
          height: t.Optional(t.Integer({ maximum: 9007199254740991, example: 980, default: 0 })),
          iso_639_1: t.Optional(t.Unknown()),
          file_path: t.Optional(t.String({ example: '/cckcYc2v0yh1tc9QjRelptcOBko.jpg' })),
          vote_average: t.Optional(t.Number({ example: 5.288, default: 0 })),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 89, default: 0 })),
          width: t.Optional(t.Integer({ maximum: 9007199254740991, example: 653, default: 0 })),
        }),
      ),
    ),
  }),
  personLatestIdResponse200: t.Object({
    adult: t.Optional(t.Boolean({ example: false, default: true })),
    also_known_as: t.Optional(t.Array(t.Unknown())),
    biography: t.Optional(t.String({ example: '' })),
    birthday: t.Optional(t.Unknown()),
    deathday: t.Optional(t.Unknown()),
    gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
    homepage: t.Optional(t.Unknown()),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4064343, default: 0 })),
    imdb_id: t.Optional(t.Unknown()),
    known_for_department: t.Optional(t.Unknown()),
    name: t.Optional(t.String({ example: 'Ángel Cruz' })),
    place_of_birth: t.Optional(t.Unknown()),
    popularity: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
    profile_path: t.Optional(t.Unknown()),
  }),
  personMovieCreditsParams: t.Object({
    person_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  personMovieCreditsQuery: t.Object({ language: t.Optional(t.String({ default: 'en-US' })) }),
  personMovieCreditsResponse200: t.Object({
    cast: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/3h1JZGDhZ8nzxdgvkxha0qBqi05.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 35, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 13, default: 0 })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_title: t.Optional(t.String({ example: 'Forrest Gump' })),
          overview: t.Optional(
            t.String({
              example:
                'A man with a low IQ has accomplished great things in his life and been present during significant historic events—in each case, far exceeding what anyone imagined he could do. But despite all he has achieved, his one true love eludes him.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 62.225, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg' })),
          release_date: t.Optional(t.String({ example: '1994-06-23' })),
          title: t.Optional(t.String({ example: 'Forrest Gump' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 8.481, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 24535, default: 0 }),
          ),
          character: t.Optional(t.String({ example: 'Forrest Gump' })),
          credit_id: t.Optional(t.String({ example: '52fe420ec3a36847f800074f' })),
          order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
        }),
      ),
    ),
    crew: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/tx3uj8GPWf5pzb0gWATJ4bokNHI.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 99, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 87061, default: 0 })),
          original_language: t.Optional(t.String({ example: 'fr' })),
          original_title: t.Optional(t.String({ example: 'Le Voyage extraordinaire' })),
          overview: t.Optional(
            t.String({
              example:
                'An account of the extraordinary life of film pioneer Georges Méliès (1861-1938) and the amazing story of the copy in color of his masterpiece “A Trip to the Moon” (1902), unexpectedly found in Spain and restored thanks to the heroic efforts of a group of true cinema lovers.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 6.007, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/zHNNT9gfiGsuadR6x38KYOp6ekq.jpg' })),
          release_date: t.Optional(t.String({ example: '2011-12-08' })),
          title: t.Optional(t.String({ example: 'The Extraordinary Voyage' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 7.6, default: 0 })),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 47, default: 0 })),
          credit_id: t.Optional(t.String({ example: '5d818a63d34eb3002c4f8fea' })),
          department: t.Optional(t.String({ example: 'Crew' })),
          job: t.Optional(t.String({ example: 'Thanks' })),
        }),
      ),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 31, default: 0 })),
  }),
  personTvCreditsParams: t.Object({
    person_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  personTvCreditsQuery: t.Object({ language: t.Optional(t.String({ default: 'en-US' })) }),
  personTvCreditsResponse200: t.Object({
    cast: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/ttvojTMgaIN7U8gqB5LlNqO4vPN.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 10767, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1900, default: 0 })),
          origin_country: t.Optional(t.Array(t.String({ example: 'US' }))),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_name: t.Optional(t.String({ example: 'LIVE with Kelly and Mark' })),
          overview: t.Optional(
            t.String({
              example:
                'A morning talk show with A-list celebrity guests, top-notch performances and one-of-a-kind segments that are unrivaled on daytime television, plus spontaneous, hilarious and unpredictable talk.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 700.508, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/l5y8egG27p2fSTyq8s21SQMmQLy.jpg' })),
          first_air_date: t.Optional(t.String({ example: '1988-09-05' })),
          name: t.Optional(t.String({ example: 'LIVE with Kelly and Mark' })),
          vote_average: t.Optional(t.Number({ example: 5.4, default: 0 })),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 25, default: 0 })),
          character: t.Optional(t.String({ example: '' })),
          credit_id: t.Optional(t.String({ example: '52571af019c29571140d5c92' })),
          episode_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
          ),
        }),
      ),
    ),
    crew: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/6uMA6EAiwcsCqQJwWgYwtORvE0v.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 35, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2391, default: 0 })),
          origin_country: t.Optional(t.Array(t.String({ example: 'US' }))),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_name: t.Optional(t.String({ example: 'Tales from the Crypt' })),
          overview: t.Optional(
            t.String({
              example:
                'Cadaverous scream legend the Crypt Keeper is your macabre host for these forays of fright and fun based on the classic E.C. Comics tales from back in the day. So shamble up to the bar and pick your poison. Will it be an insane Santa on a personal slay ride? Honeymooners out to fulfill the "til death do we part" vow ASAP?',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 24.88, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/dDfXQH6Kg2JNASI0dqNALukjhk1.jpg' })),
          first_air_date: t.Optional(t.String({ example: '1989-06-10' })),
          name: t.Optional(t.String({ example: 'Tales from the Crypt' })),
          vote_average: t.Optional(t.Number({ example: 7.978, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 757, default: 0 }),
          ),
          credit_id: t.Optional(t.String({ example: '525734f3760ee3776a397211' })),
          department: t.Optional(t.String({ example: 'Directing' })),
          episode_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
          ),
          job: t.Optional(t.String({ example: 'Director' })),
        }),
      ),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 31, default: 0 })),
  }),
  personTaggedImagesParams: t.Object({
    person_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  personTaggedImagesQuery: t.Object({
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  personTaggedImagesResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 31, default: 0 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          aspect_ratio: t.Optional(t.Number({ example: 0.6666666666666666, default: 0 })),
          file_path: t.Optional(t.String({ example: '/1wY4psJ5NVEhCuOYROwLH2XExM2.jpg' })),
          height: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1500, default: 0 })),
          id: t.Optional(t.String({ example: '5b235d740e0a265b5d0031d9' })),
          iso_639_1: t.Optional(t.String({ example: 'en' })),
          vote_average: t.Optional(t.Number({ example: 5.456, default: 0 })),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7, default: 0 })),
          width: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1000, default: 0 })),
          image_type: t.Optional(t.String({ example: 'poster' })),
          media: t.Optional(
            t.Object({
              adult: t.Optional(t.Boolean({ example: false, default: true })),
              backdrop_path: t.Optional(t.String({ example: '/bdD39MpSVhKjxarTxLSfX6baoMP.jpg' })),
              id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 857, default: 0 })),
              title: t.Optional(t.String({ example: 'Saving Private Ryan' })),
              original_language: t.Optional(t.String({ example: 'en' })),
              original_title: t.Optional(t.String({ example: 'Saving Private Ryan' })),
              overview: t.Optional(
                t.String({
                  example:
                    'As U.S. troops storm the beaches of Normandy, three brothers lie dead on the battlefield, with a fourth trapped behind enemy lines. Ranger captain John Miller and seven men are tasked with penetrating German-held territory and bringing the boy home.',
                }),
              ),
              poster_path: t.Optional(t.String({ example: '/uqx37cS8cpHg8U35f9U5IBlrCV3.jpg' })),
              media_type: t.Optional(t.String({ example: 'movie' })),
              genre_ids: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991, example: 18, default: 0 })),
              ),
              popularity: t.Optional(t.Number({ example: 70.45, default: 0 })),
              release_date: t.Optional(t.String({ example: '1998-07-24' })),
              video: t.Optional(t.Boolean({ example: false, default: true })),
              vote_average: t.Optional(t.Number({ example: 8.208, default: 0 })),
              vote_count: t.Optional(
                t.Integer({ maximum: 9007199254740991, example: 14134, default: 0 }),
              ),
            }),
          ),
          media_type: t.Optional(t.String({ example: 'movie' })),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 13, default: 0 })),
  }),
  translationsParams: t.Object({
    person_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  translationsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 31, default: 0 })),
    translations: t.Optional(
      t.Array(
        t.Object({
          iso_3166_1: t.Optional(t.String({ example: 'US' })),
          iso_639_1: t.Optional(t.String({ example: 'en' })),
          name: t.Optional(t.String({ example: 'English' })),
          english_name: t.Optional(t.String({ example: 'English' })),
          data: t.Optional(
            t.Object({
              biography: t.Optional(
                t.String({
                  example:
                    "Thomas Jeffrey Hanks (born July 9, 1956) is an American actor and filmmaker. Known for both his comedic and dramatic roles, Hanks is one of the most popular and recognizable film stars worldwide, and is widely regarded as an American cultural icon.\n\nHanks made his breakthrough with leading roles in the comedies Splash (1984) and Big (1988). He won two consecutive Academy Awards for Best Actor for starring as a gay lawyer suffering from AIDS in Philadelphia (1993) and a young man with below-average IQ in Forrest Gump (1994). Hanks collaborated with film director Steven Spielberg on five films: Saving Private Ryan (1998), Catch Me If You Can (2002), The Terminal (2004), Bridge of Spies (2015), and The Post (2017), as well as the 2001 miniseries Band of Brothers, which launched him as a director, producer, and screenwriter.\n\nHanks' other notable films include the romantic comedies Sleepless in Seattle (1993) and You've Got Mail (1998); the dramas Apollo 13 (1995), The Green Mile (1999), Cast Away (2000), Road to Perdition (2002), and Cloud Atlas (2012); and the biographical dramas Saving Mr. Banks (2013), Captain Phillips (2013), Sully (2016), and A Beautiful Day in the Neighborhood (2019). He has also appeared as the title character in the Robert Langdon film series, and has voiced Sheriff Woody in the Toy Story film series.\n\nDescription above from the Wikipedia article Tom Hanks, licensed under CC-BY-SA, full list of contributors on Wikipedia.",
                }),
              ),
              name: t.Optional(t.String({ example: 'Tom Hanks' })),
            }),
          ),
        }),
      ),
    ),
  }),
  reviewDetailsParams: t.Object({ review_id: t.String() }),
  reviewDetailsResponse200: t.Object({
    id: t.Optional(t.String({ example: '640b2aeecaaca20079decdcc' })),
    author: t.Optional(t.String({ example: 'Ricardo Oliveira' })),
    author_details: t.Optional(
      t.Object({
        name: t.Optional(t.String({ example: 'Ricardo Oliveira' })),
        username: t.Optional(t.String({ example: 'RSOliveira' })),
        avatar_path: t.Optional(t.String({ example: '/23Cl7rhsknc7IIAcZZAGKzovjTu.jpg' })),
        rating: t.Optional(t.Integer({ maximum: 9007199254740991, example: 9, default: 0 })),
      }),
    ),
    content: t.Optional(
      t.String({
        example:
          '"The Last of Us" is a post-apocalyptic TV series based on the popular video game of the same name. The story follows the journey of Joel, a smuggler, and Ellie, a teenage girl who may be the key to finding a cure for a deadly fungal infection that has ravaged the world.\r\n\r\nThe series features outstanding performances from Pedro Pascal as Joel, Bella Ramsey as Ellie, and Anna Torv as Tess. The chemistry between the main characters is excellent, and the casting is spot-on.\r\n\r\nThe show\'s writing is superb, and it captures the essence of the video game while adding a fresh perspective. The narrative is engaging, and the pacing is just right, with each episode leaving you on the edge of your seat, eager to see what happens next.\r\n\r\nThe show\'s production value is top-notch, with stunning visuals and cinematography that capture the bleak and haunting atmosphere of a post-apocalyptic world. The use of practical effects and makeup is impressive and adds to the overall immersion of the story.\r\n\r\nOverall, "The Last of Us" is an outstanding TV series that does justice to the source material. It\'s a must-watch for fans of the video game and anyone who enjoys gripping and emotional storytelling. I would rate it a 9 out of 10.\r\n\r\n \r\n\r\nWritten and Reviewed by RSOliveira',
      }),
    ),
    created_at: t.Optional(t.String({ example: '2023-03-10T13:04:46.674Z' })),
    iso_639_1: t.Optional(t.String({ example: 'en' })),
    media_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 100088, default: 0 })),
    media_title: t.Optional(t.String({ example: 'The Last of Us' })),
    media_type: t.Optional(t.String({ example: 'tv' })),
    updated_at: t.Optional(t.String({ example: '2023-03-10T13:04:46.734Z' })),
    url: t.Optional(
      t.String({ example: 'https://www.themoviedb.org/review/640b2aeecaaca20079decdcc' }),
    ),
  }),
  searchCollectionQuery: t.Object({
    query: t.String(),
    include_adult: t.Optional(t.Boolean({ default: false })),
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    region: t.Optional(t.String()),
  }),
  searchCollectionResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/zuW6fOiusv4X9nnW3paHGfXcSll.jpg' })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 86311, default: 0 })),
          name: t.Optional(t.String({ example: 'The Avengers Collection' })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_name: t.Optional(t.String({ example: 'The Avengers Collection' })),
          overview: t.Optional(
            t.String({
              example:
                'A superhero film series produced by Marvel Studios based on the Marvel Comics superhero team of the same name, and part of the Marvel Cinematic Universe (MCU).  The series features an ensemble cast from the Marvel Cinematic Universe series films, as they join forces for the peacekeeping organization S.H.I.E.L.D. led by Nick Fury.',
            }),
          ),
          poster_path: t.Optional(t.String({ example: '/yFSIUVTCvgYrpalUktulvk3Gi5Y.jpg' })),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
  }),
  searchCompanyQuery: t.Object({
    query: t.String(),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  searchCompanyResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3268, default: 0 })),
          logo_path: t.Optional(t.String({ example: '/tuomPhY2UtuPTqqFnKMVHvSb724.png' })),
          name: t.Optional(t.String({ example: 'HBO' })),
          origin_country: t.Optional(t.String({ example: 'US' })),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 22, default: 0 })),
  }),
  searchKeywordQuery: t.Object({
    query: t.String(),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  searchKeywordResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 262419, default: 0 })),
          name: t.Optional(t.String({ example: 'lost' })),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 84, default: 0 })),
  }),
  searchMovieQuery: t.Object({
    query: t.String(),
    include_adult: t.Optional(t.Boolean({ default: false })),
    language: t.Optional(t.String({ default: 'en-US' })),
    primary_release_year: t.Optional(t.String()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    region: t.Optional(t.String()),
    year: t.Optional(t.String()),
  }),
  searchMovieResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/hZkgoQYus5vegHoetLkCJzb17zJ.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 18, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 550, default: 0 })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_title: t.Optional(t.String({ example: 'Fight Club' })),
          overview: t.Optional(
            t.String({
              example:
                'A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy. Their concept catches on, with underground "fight clubs" forming in every town, until an eccentric gets in the way and ignites an out-of-control spiral toward oblivion.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 73.433, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg' })),
          release_date: t.Optional(t.String({ example: '1999-10-15' })),
          title: t.Optional(t.String({ example: 'Fight Club' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 8.433, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 26279, default: 0 }),
          ),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 39, default: 0 })),
  }),
  searchMultiQuery: t.Object({
    query: t.String(),
    include_adult: t.Optional(t.Boolean({ default: false })),
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  searchMultiResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/aDYSnJAK0BTVeE8osOy22Kz3SXY.jpg' })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 11, default: 0 })),
          title: t.Optional(t.String({ example: 'Star Wars' })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_title: t.Optional(t.String({ example: 'Star Wars' })),
          overview: t.Optional(
            t.String({
              example:
                'Princess Leia is captured and held hostage by the evil Imperial forces in their effort to take over the galactic Empire. Venturesome Luke Skywalker and dashing captain Han Solo team together with the loveable robot duo R2-D2 and C-3PO to rescue the beautiful princess and restore peace and justice in the Empire.',
            }),
          ),
          poster_path: t.Optional(t.String({ example: '/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg' })),
          media_type: t.Optional(t.String({ example: 'movie' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 12, default: 0 })),
          ),
          popularity: t.Optional(t.Number({ example: 78.047, default: 0 })),
          release_date: t.Optional(t.String({ example: '1977-05-25' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 8.208, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 18528, default: 0 }),
          ),
          name: t.Optional(t.String()),
          original_name: t.Optional(t.String()),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 11, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 201, default: 0 })),
  }),
  searchPersonQuery: t.Object({
    query: t.String(),
    include_adult: t.Optional(t.Boolean({ default: false })),
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  searchPersonResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 31, default: 0 })),
          known_for_department: t.Optional(t.String({ example: 'Acting' })),
          name: t.Optional(t.String({ example: 'Tom Hanks' })),
          original_name: t.Optional(t.String({ example: 'Tom Hanks' })),
          popularity: t.Optional(t.Number({ example: 84.631, default: 0 })),
          profile_path: t.Optional(t.String({ example: '/xndWFsBlClOJFRdhSt4NBwiPq2o.jpg' })),
          known_for: t.Optional(
            t.Array(
              t.Object({
                adult: t.Optional(t.Boolean({ example: false, default: true })),
                backdrop_path: t.Optional(
                  t.String({ example: '/3h1JZGDhZ8nzxdgvkxha0qBqi05.jpg' }),
                ),
                id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 13, default: 0 })),
                title: t.Optional(t.String({ example: 'Forrest Gump' })),
                original_language: t.Optional(t.String({ example: 'en' })),
                original_title: t.Optional(t.String({ example: 'Forrest Gump' })),
                overview: t.Optional(
                  t.String({
                    example:
                      'A man with a low IQ has accomplished great things in his life and been present during significant historic events—in each case, far exceeding what anyone imagined he could do. But despite all he has achieved, his one true love eludes him.',
                  }),
                ),
                poster_path: t.Optional(t.String({ example: '/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg' })),
                media_type: t.Optional(t.String({ example: 'movie' })),
                genre_ids: t.Optional(
                  t.Array(t.Integer({ maximum: 9007199254740991, example: 35, default: 0 })),
                ),
                popularity: t.Optional(t.Number({ example: 67.209, default: 0 })),
                release_date: t.Optional(t.String({ example: '1994-06-23' })),
                video: t.Optional(t.Boolean({ example: false, default: true })),
                vote_average: t.Optional(t.Number({ example: 8.481, default: 0 })),
                vote_count: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 24525, default: 0 }),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
  }),
  searchTvQuery: t.Object({
    query: t.String(),
    first_air_date_year: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    include_adult: t.Optional(t.Boolean({ default: false })),
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  searchTvResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/bsNm9z2TJfe0WO3RedPGWQ8mG1X.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 18, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1396, default: 0 })),
          origin_country: t.Optional(t.Array(t.String({ example: 'US' }))),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_name: t.Optional(t.String({ example: 'Breaking Bad' })),
          overview: t.Optional(
            t.String({
              example:
                "When Walter White, a New Mexico chemistry teacher, is diagnosed with Stage III cancer and given a prognosis of only two years left to live. He becomes filled with a sense of fearlessness and an unrelenting desire to secure his family's financial future at any cost as he enters the dangerous world of drugs and crime.",
            }),
          ),
          popularity: t.Optional(t.Number({ example: 298.884, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/ggFHVNu6YYI5L9pCfOacjizRGt.jpg' })),
          first_air_date: t.Optional(t.String({ example: '2008-01-20' })),
          name: t.Optional(t.String({ example: 'Breaking Bad' })),
          vote_average: t.Optional(t.Number({ example: 8.879, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 11536, default: 0 }),
          ),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
  }),
  trendingAllParams: t.Object({ time_window: t.UnionEnum(['day', 'week'], { default: 'day' }) }),
  trendingAllQuery: t.Object({ language: t.Optional(t.String({ default: 'en-US' })) }),
  trendingAllResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/44immBwzhDVyjn87b3x3l9mlhAD.jpg' })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 934433, default: 0 })),
          title: t.Optional(t.String({ example: 'Scream VI' })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_title: t.Optional(t.String({ example: 'Scream VI' })),
          overview: t.Optional(
            t.String({
              example:
                'Following the latest Ghostface killings, the four survivors leave Woodsboro behind and start a fresh chapter.',
            }),
          ),
          poster_path: t.Optional(t.String({ example: '/wDWwtvkRRlgTiUr6TyLSMX8FCuZ.jpg' })),
          media_type: t.Optional(t.String({ example: 'movie' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 27, default: 0 })),
          ),
          popularity: t.Optional(t.Number({ example: 609.941, default: 0 })),
          release_date: t.Optional(t.String({ example: '2023-03-08' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 7.374, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 684, default: 0 }),
          ),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1000, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20000, default: 0 })),
  }),
  trendingMoviesParams: t.Object({ time_window: t.UnionEnum(['day', 'week'], { default: 'day' }) }),
  trendingMoviesQuery: t.Object({ language: t.Optional(t.String({ default: 'en-US' })) }),
  trendingMoviesResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/44immBwzhDVyjn87b3x3l9mlhAD.jpg' })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 934433, default: 0 })),
          title: t.Optional(t.String({ example: 'Scream VI' })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_title: t.Optional(t.String({ example: 'Scream VI' })),
          overview: t.Optional(
            t.String({
              example:
                'Following the latest Ghostface killings, the four survivors leave Woodsboro behind and start a fresh chapter.',
            }),
          ),
          poster_path: t.Optional(t.String({ example: '/wDWwtvkRRlgTiUr6TyLSMX8FCuZ.jpg' })),
          media_type: t.Optional(t.String({ example: 'movie' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 27, default: 0 })),
          ),
          popularity: t.Optional(t.Number({ example: 609.941, default: 0 })),
          release_date: t.Optional(t.String({ example: '2023-03-08' })),
          video: t.Optional(t.Boolean({ example: false, default: true })),
          vote_average: t.Optional(t.Number({ example: 7.374, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 684, default: 0 }),
          ),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1000, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20000, default: 0 })),
  }),
  trendingPeopleParams: t.Object({ time_window: t.UnionEnum(['day', 'week'], { default: 'day' }) }),
  trendingPeopleQuery: t.Object({ language: t.Optional(t.String({ default: 'en-US' })) }),
  trendingPeopleResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 224513, default: 0 })),
          name: t.Optional(t.String({ example: 'Ana de Armas' })),
          original_name: t.Optional(t.String({ example: 'Ana de Armas' })),
          media_type: t.Optional(t.String({ example: 'person' })),
          popularity: t.Optional(t.Number({ example: 349.766, default: 0 })),
          gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
          known_for_department: t.Optional(t.String({ example: 'Acting' })),
          profile_path: t.Optional(t.String({ example: '/3vxvsmYLTf4jnr163SUlBIw51ee.jpg' })),
          known_for: t.Optional(
            t.Array(
              t.Object({
                adult: t.Optional(t.Boolean({ example: false, default: true })),
                backdrop_path: t.Optional(
                  t.String({ example: '/ilRyazdMJwN05exqhwK4tMKBYZs.jpg' }),
                ),
                id: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 335984, default: 0 }),
                ),
                title: t.Optional(t.String({ example: 'Blade Runner 2049' })),
                original_language: t.Optional(t.String({ example: 'en' })),
                original_title: t.Optional(t.String({ example: 'Blade Runner 2049' })),
                overview: t.Optional(
                  t.String({
                    example:
                      "Thirty years after the events of the first film, a new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos. K's discovery leads him on a quest to find Rick Deckard, a former LAPD blade runner who has been missing for 30 years.",
                  }),
                ),
                poster_path: t.Optional(t.String({ example: '/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg' })),
                media_type: t.Optional(t.String({ example: 'movie' })),
                genre_ids: t.Optional(
                  t.Array(t.Integer({ maximum: 9007199254740991, example: 878, default: 0 })),
                ),
                popularity: t.Optional(t.Number({ example: 79.571, default: 0 })),
                release_date: t.Optional(t.String({ example: '2017-10-04' })),
                video: t.Optional(t.Boolean({ example: false, default: true })),
                vote_average: t.Optional(t.Number({ example: 7.531, default: 0 })),
                vote_count: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 11771, default: 0 }),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1000, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20000, default: 0 })),
  }),
  trendingTvParams: t.Object({ time_window: t.UnionEnum(['day', 'week'], { default: 'day' }) }),
  trendingTvQuery: t.Object({ language: t.Optional(t.String({ default: 'en-US' })) }),
  trendingTvResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/8P15FsYcTwQZ4G5rRMd1TKD14Aq.jpg' })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 103768, default: 0 })),
          name: t.Optional(t.String({ example: 'Sweet Tooth' })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_name: t.Optional(t.String({ example: 'Sweet Tooth' })),
          overview: t.Optional(
            t.String({
              example:
                "On a perilous adventure across a post-apocalyptic world, a lovable boy who's half-human and half-deer searches for a new beginning with a gruff protector.",
            }),
          ),
          poster_path: t.Optional(t.String({ example: '/dBxxtfhC4vYrxB2fLsSxOTY2dQc.jpg' })),
          media_type: t.Optional(t.String({ example: 'tv' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 18, default: 0 })),
          ),
          popularity: t.Optional(t.Number({ example: 137.498, default: 0 })),
          first_air_date: t.Optional(t.String({ example: '2021-06-04' })),
          vote_average: t.Optional(t.Number({ example: 7.928, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1094, default: 0 }),
          ),
          origin_country: t.Optional(t.Array(t.String({ example: 'US' }))),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1000, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20000, default: 0 })),
  }),
  tvSeriesAiringTodayListQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    timezone: t.Optional(t.String()),
  }),
  tvSeriesAiringTodayListResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          backdrop_path: t.Optional(t.String({ example: '/mAJ84W6I8I272Da87qplS2Dp9ST.jpg' })),
          first_air_date: t.Optional(t.String({ example: '2023-01-23' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 9648, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 202250, default: 0 })),
          name: t.Optional(t.String({ example: 'Dirty Linen' })),
          origin_country: t.Optional(t.Array(t.String({ example: 'PH' }))),
          original_language: t.Optional(t.String({ example: 'tl' })),
          original_name: t.Optional(t.String({ example: 'Dirty Linen' })),
          overview: t.Optional(
            t.String({
              example:
                'To exact vengeance, a young woman infiltrates the household of an influential family as a housemaid to expose their dirty secrets. However, love will get in the way of her revenge plot.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 2797.914, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/aoAZgnmMzY9vVy9VWnO3U5PZENh.jpg' })),
          vote_average: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
          ),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 13, default: 0 })),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 14, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 265, default: 0 })),
  }),
  tvSeriesOnTheAirListQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    timezone: t.Optional(t.String()),
  }),
  tvSeriesOnTheAirListResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          backdrop_path: t.Optional(t.String({ example: '/mAJ84W6I8I272Da87qplS2Dp9ST.jpg' })),
          first_air_date: t.Optional(t.String({ example: '2023-01-23' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 9648, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 202250, default: 0 })),
          name: t.Optional(t.String({ example: 'Dirty Linen' })),
          origin_country: t.Optional(t.Array(t.String({ example: 'PH' }))),
          original_language: t.Optional(t.String({ example: 'tl' })),
          original_name: t.Optional(t.String({ example: 'Dirty Linen' })),
          overview: t.Optional(
            t.String({
              example:
                'To exact vengeance, a young woman infiltrates the household of an influential family as a housemaid to expose their dirty secrets. However, love will get in the way of her revenge plot.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 2797.914, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/aoAZgnmMzY9vVy9VWnO3U5PZENh.jpg' })),
          vote_average: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
          ),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 13, default: 0 })),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 58, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1151, default: 0 })),
  }),
  tvSeriesPopularListQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  tvSeriesPopularListResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          backdrop_path: t.Optional(t.String({ example: '/mAJ84W6I8I272Da87qplS2Dp9ST.jpg' })),
          first_air_date: t.Optional(t.String({ example: '2023-01-23' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 9648, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 202250, default: 0 })),
          name: t.Optional(t.String({ example: 'Dirty Linen' })),
          origin_country: t.Optional(t.Array(t.String({ example: 'PH' }))),
          original_language: t.Optional(t.String({ example: 'tl' })),
          original_name: t.Optional(t.String({ example: 'Dirty Linen' })),
          overview: t.Optional(
            t.String({
              example:
                'To exact vengeance, a young woman infiltrates the household of an influential family as a housemaid to expose their dirty secrets. However, love will get in the way of her revenge plot.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 2797.914, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/aoAZgnmMzY9vVy9VWnO3U5PZENh.jpg' })),
          vote_average: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
          ),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 13, default: 0 })),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7416, default: 0 })),
    total_results: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 148302, default: 0 }),
    ),
  }),
  tvSeriesTopRatedListQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  tvSeriesTopRatedListResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          backdrop_path: t.Optional(t.String({ example: '/99vBORZixICa32Pwdwj0lWcr8K.jpg' })),
          first_air_date: t.Optional(t.String({ example: '2021-09-03' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 10764, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 130392, default: 0 })),
          name: t.Optional(t.String({ example: "The D'Amelio Show" })),
          origin_country: t.Optional(t.Array(t.String({ example: 'US' }))),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_name: t.Optional(t.String({ example: "The D'Amelio Show" })),
          overview: t.Optional(
            t.String({
              example:
                'From relative obscurity and a seemingly normal life, to overnight success and thrust into the Hollywood limelight overnight, the D’Amelios are faced with new challenges and opportunities they could not have imagined.',
            }),
          ),
          popularity: t.Optional(t.Number({ example: 12.459, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/phv2Jc4H8cvRzvTKb9X1uKMboTu.jpg' })),
          vote_average: t.Optional(t.Number({ example: 8.9, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 3190, default: 0 }),
          ),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 142, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2833, default: 0 })),
  }),
  tvSeriesDetailsParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeriesDetailsQuery: t.Object({
    append_to_response: t.Optional(t.String()),
    language: t.Optional(t.String({ default: 'en-US' })),
  }),
  tvSeriesDetailsResponse200: t.Object({
    adult: t.Optional(t.Boolean({ example: false, default: true })),
    backdrop_path: t.Optional(t.String({ example: '/6LWy0jvMpmjoS9fojNgHIKoWL05.jpg' })),
    created_by: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 9813, default: 0 })),
          credit_id: t.Optional(t.String({ example: '5256c8c219c2956ff604858a' })),
          name: t.Optional(t.String({ example: 'David Benioff' })),
          gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
          profile_path: t.Optional(t.String({ example: '/xvNN5huL0X8yJ7h3IZfGG4O2zBD.jpg' })),
        }),
      ),
    ),
    episode_run_time: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991, example: 60, default: 0 })),
    ),
    first_air_date: t.Optional(t.String({ example: '2011-04-17' })),
    genres: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10765, default: 0 })),
          name: t.Optional(t.String({ example: 'Sci-Fi & Fantasy' })),
        }),
      ),
    ),
    homepage: t.Optional(t.String({ example: 'http://www.hbo.com/game-of-thrones' })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1399, default: 0 })),
    in_production: t.Optional(t.Boolean({ example: false, default: true })),
    languages: t.Optional(t.Array(t.String({ example: 'en' }))),
    last_air_date: t.Optional(t.String({ example: '2019-05-19' })),
    last_episode_to_air: t.Optional(
      t.Object({
        id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1551830, default: 0 })),
        name: t.Optional(t.String({ example: 'The Iron Throne' })),
        overview: t.Optional(
          t.String({
            example:
              "In the aftermath of the devastating attack on King's Landing, Daenerys must face the survivors.",
          }),
        ),
        vote_average: t.Optional(t.Number({ example: 4.809, default: 0 })),
        vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 241, default: 0 })),
        air_date: t.Optional(t.String({ example: '2019-05-19' })),
        episode_number: t.Optional(
          t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
        ),
        production_code: t.Optional(t.String({ example: '806' })),
        runtime: t.Optional(t.Integer({ maximum: 9007199254740991, example: 80, default: 0 })),
        season_number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8, default: 0 })),
        show_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1399, default: 0 })),
        still_path: t.Optional(t.String({ example: '/zBi2O5EJfgTS6Ae0HdAYLm9o2nf.jpg' })),
      }),
    ),
    name: t.Optional(t.String({ example: 'Game of Thrones' })),
    next_episode_to_air: t.Optional(t.Unknown()),
    networks: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 49, default: 0 })),
          logo_path: t.Optional(t.String({ example: '/tuomPhY2UtuPTqqFnKMVHvSb724.png' })),
          name: t.Optional(t.String({ example: 'HBO' })),
          origin_country: t.Optional(t.String({ example: 'US' })),
        }),
      ),
    ),
    number_of_episodes: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 73, default: 0 }),
    ),
    number_of_seasons: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8, default: 0 })),
    origin_country: t.Optional(t.Array(t.String({ example: 'US' }))),
    original_language: t.Optional(t.String({ example: 'en' })),
    original_name: t.Optional(t.String({ example: 'Game of Thrones' })),
    overview: t.Optional(
      t.String({
        example:
          "Seven noble families fight for control of the mythical land of Westeros. Friction between the houses leads to full-scale war. All while a very ancient evil awakens in the farthest north. Amidst the war, a neglected military order of misfits, the Night's Watch, is all that stands between the realms of men and icy horrors beyond.",
      }),
    ),
    popularity: t.Optional(t.Number({ example: 346.098, default: 0 })),
    poster_path: t.Optional(t.String({ example: '/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg' })),
    production_companies: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 76043, default: 0 })),
          logo_path: t.Optional(t.String({ example: '/9RO2vbQ67otPrBLXCaC8UMp3Qat.png' })),
          name: t.Optional(t.String({ example: 'Revolution Sun Studios' })),
          origin_country: t.Optional(t.String({ example: 'US' })),
        }),
      ),
    ),
    production_countries: t.Optional(
      t.Array(
        t.Object({
          iso_3166_1: t.Optional(t.String({ example: 'GB' })),
          name: t.Optional(t.String({ example: 'United Kingdom' })),
        }),
      ),
    ),
    seasons: t.Optional(
      t.Array(
        t.Object({
          air_date: t.Optional(t.String({ example: '2010-12-05' })),
          episode_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 272, default: 0 }),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3627, default: 0 })),
          name: t.Optional(t.String({ example: 'Specials' })),
          overview: t.Optional(t.String({ example: '' })),
          poster_path: t.Optional(t.String({ example: '/kMTcwNRfFKCZ0O2OaBZS0nZ2AIe.jpg' })),
          season_number: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 0, default: 0 }),
          ),
          vote_average: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 0, default: 0 }),
          ),
        }),
      ),
    ),
    spoken_languages: t.Optional(
      t.Array(
        t.Object({
          english_name: t.Optional(t.String({ example: 'English' })),
          iso_639_1: t.Optional(t.String({ example: 'en' })),
          name: t.Optional(t.String({ example: 'English' })),
        }),
      ),
    ),
    status: t.Optional(t.String({ example: 'Ended' })),
    tagline: t.Optional(t.String({ example: 'Winter Is Coming' })),
    type: t.Optional(t.String({ example: 'Scripted' })),
    vote_average: t.Optional(t.Number({ example: 8.438, default: 0 })),
    vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 21390, default: 0 })),
  }),
  tvSeriesAccountStatesParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeriesAccountStatesQuery: t.Object({
    session_id: t.Optional(t.String()),
    guest_session_id: t.Optional(t.String()),
  }),
  tvSeriesAccountStatesResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 550, default: 0 })),
    favorite: t.Optional(t.Boolean({ example: true, default: true })),
    rated: t.Optional(
      t.Object({
        value: t.Optional(t.Integer({ maximum: 9007199254740991, example: 9, default: 0 })),
      }),
    ),
    watchlist: t.Optional(t.Boolean({ example: false, default: true })),
  }),
  tvSeriesAggregateCreditsParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeriesAggregateCreditsQuery: t.Object({ language: t.Optional(t.String({ default: 'en-US' })) }),
  tvSeriesAggregateCreditsResponse200: t.Object({
    cast: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1223786, default: 0 })),
          known_for_department: t.Optional(t.String({ example: 'Acting' })),
          name: t.Optional(t.String({ example: 'Emilia Clarke' })),
          original_name: t.Optional(t.String({ example: 'Emilia Clarke' })),
          popularity: t.Optional(t.Number({ example: 42.737, default: 0 })),
          profile_path: t.Optional(t.String({ example: '/u59kTmNHXzaGZqokivxLPiBVIML.jpg' })),
          roles: t.Optional(
            t.Array(
              t.Object({
                credit_id: t.Optional(t.String({ example: '5256c8af19c2956ff60479f6' })),
                character: t.Optional(t.String({ example: 'Daenerys Targaryen' })),
                episode_count: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 78, default: 0 }),
                ),
              }),
            ),
          ),
          total_episode_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 78, default: 0 }),
          ),
          order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 6, default: 0 })),
        }),
      ),
    ),
    crew: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 6411, default: 0 })),
          known_for_department: t.Optional(t.String({ example: 'Art' })),
          name: t.Optional(t.String({ example: 'Deborah Riley' })),
          original_name: t.Optional(t.String({ example: 'Deborah Riley' })),
          popularity: t.Optional(t.Number({ example: 1.4, default: 0 })),
          profile_path: t.Optional(t.String({ example: '/cjhADpqdrnwB1PdDUKaBnWrIj2Q.jpg' })),
          jobs: t.Optional(
            t.Array(
              t.Object({
                credit_id: t.Optional(t.String({ example: '54eee9e5c3a3686d5800584e' })),
                job: t.Optional(t.String({ example: 'Production Design' })),
                episode_count: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 43, default: 0 }),
                ),
              }),
            ),
          ),
          department: t.Optional(t.String({ example: 'Art' })),
          total_episode_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 43, default: 0 }),
          ),
        }),
      ),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1399, default: 0 })),
  }),
  tvSeriesAlternativeTitlesParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeriesAlternativeTitlesResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1399, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          iso_3166_1: t.Optional(t.String({ example: 'AL' })),
          title: t.Optional(t.String({ example: 'Froni i shpatave' })),
          type: t.Optional(t.String({ example: '' })),
        }),
      ),
    ),
  }),
  tvSeriesChangesParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeriesChangesQuery: t.Object({
    end_date: t.Optional(t.String()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    start_date: t.Optional(t.String()),
  }),
  tvSeriesChangesResponse200: t.Object({
    changes: t.Optional(
      t.Array(
        t.Object({
          key: t.Optional(t.String({ example: 'images' })),
          items: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(t.String({ example: '640435cf021cee0084710972' })),
                action: t.Optional(t.String({ example: 'updated' })),
                time: t.Optional(t.String({ example: '2023-03-05 06:25:19 UTC' })),
                iso_639_1: t.Optional(t.String({ example: 'en' })),
                iso_3166_1: t.Optional(t.String({ example: '' })),
                value: t.Optional(
                  t.Object({
                    poster: t.Optional(
                      t.Object({
                        file_path: t.Optional(
                          t.String({ example: '/ouudK6RCNnsbT1CSXrlATXQIQTG.jpg' }),
                        ),
                        iso_639_1: t.Optional(t.String({ example: 'en' })),
                      }),
                    ),
                  }),
                ),
                original_value: t.Optional(
                  t.Object({
                    poster: t.Optional(
                      t.Object({
                        file_path: t.Optional(
                          t.String({ example: '/ouudK6RCNnsbT1CSXrlATXQIQTG.jpg' }),
                        ),
                        iso_639_1: t.Optional(t.String({ example: 'fr' })),
                      }),
                    ),
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
  }),
  tvSeriesContentRatingsParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeriesContentRatingsResponse200: t.Object({
    results: t.Optional(
      t.Array(
        t.Object({
          descriptors: t.Optional(t.Array(t.Unknown())),
          iso_3166_1: t.Optional(t.String({ example: 'DE' })),
          rating: t.Optional(t.String({ example: '16' })),
        }),
      ),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1399, default: 0 })),
  }),
  tvSeriesCreditsParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeriesCreditsQuery: t.Object({ language: t.Optional(t.String({ default: 'en-US' })) }),
  tvSeriesCreditsResponse200: t.Object({
    cast: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 22970, default: 0 })),
          known_for_department: t.Optional(t.String({ example: 'Acting' })),
          name: t.Optional(t.String({ example: 'Peter Dinklage' })),
          original_name: t.Optional(t.String({ example: 'Peter Dinklage' })),
          popularity: t.Optional(t.Number({ example: 30.6, default: 0 })),
          profile_path: t.Optional(t.String({ example: '/lRsRgnksAhBRXwAB68MFjmTtLrk.jpg' })),
          character: t.Optional(t.String({ example: 'Tyrion Lannister' })),
          credit_id: t.Optional(t.String({ example: '5256c8b219c2956ff6047cd8' })),
          order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
        }),
      ),
    ),
    crew: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1406855, default: 0 })),
          known_for_department: t.Optional(t.String({ example: 'Production' })),
          name: t.Optional(t.String({ example: 'Duncan Muggoch' })),
          original_name: t.Optional(t.String({ example: 'Duncan Muggoch' })),
          popularity: t.Optional(t.Number({ example: 1.592, default: 0 })),
          profile_path: t.Optional(t.String({ example: '/ukGjJ62Ejd4cFziald03G34Fsrp.jpg' })),
          credit_id: t.Optional(t.String({ example: '5ceab029c3a3682e93217a85' })),
          department: t.Optional(t.String({ example: 'Production' })),
          job: t.Optional(t.String({ example: 'Producer' })),
        }),
      ),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1399, default: 0 })),
  }),
  tvSeriesEpisodeGroupsParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeriesEpisodeGroupsResponse200: t.Object({
    results: t.Optional(
      t.Array(
        t.Object({
          description: t.Optional(t.String({ example: '' })),
          episode_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 102, default: 0 }),
          ),
          group_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 9, default: 0 })),
          id: t.Optional(t.String({ example: '5e9077d2e640d600151f32bd' })),
          name: t.Optional(t.String({ example: 'Aired Order' })),
          network: t.Optional(
            t.Object({
              id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 49, default: 0 })),
              logo_path: t.Optional(t.String({ example: '/tuomPhY2UtuPTqqFnKMVHvSb724.png' })),
              name: t.Optional(t.String({ example: 'HBO' })),
              origin_country: t.Optional(t.String({ example: 'US' })),
            }),
          ),
          type: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
        }),
      ),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1399, default: 0 })),
  }),
  tvSeriesExternalIdsParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeriesExternalIdsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1399, default: 0 })),
    imdb_id: t.Optional(t.String({ example: 'tt0944947' })),
    freebase_mid: t.Optional(t.String({ example: '/m/0524b41' })),
    freebase_id: t.Optional(t.String({ example: '/en/game_of_thrones' })),
    tvdb_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 121361, default: 0 })),
    tvrage_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 24493, default: 0 })),
    wikidata_id: t.Optional(t.String({ example: 'Q23572' })),
    facebook_id: t.Optional(t.String({ example: 'GameOfThrones' })),
    instagram_id: t.Optional(t.String({ example: 'gameofthrones' })),
    twitter_id: t.Optional(t.String({ example: 'GameOfThrones' })),
  }),
  tvSeriesImagesParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeriesImagesQuery: t.Object({
    include_image_language: t.Optional(t.String()),
    language: t.Optional(t.String()),
  }),
  tvSeriesImagesResponse200: t.Object({
    backdrops: t.Optional(
      t.Array(
        t.Object({
          aspect_ratio: t.Optional(t.Number({ example: 1.778, default: 0 })),
          height: t.Optional(t.Integer({ maximum: 9007199254740991, example: 800, default: 0 })),
          iso_639_1: t.Optional(t.Unknown()),
          file_path: t.Optional(t.String({ example: '/hZkgoQYus5vegHoetLkCJzb17zJ.jpg' })),
          vote_average: t.Optional(t.Number({ example: 5.622, default: 0 })),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20, default: 0 })),
          width: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1422, default: 0 })),
        }),
      ),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 550, default: 0 })),
    logos: t.Optional(
      t.Array(
        t.Object({
          aspect_ratio: t.Optional(t.Number({ example: 5.203, default: 0 })),
          height: t.Optional(t.Integer({ maximum: 9007199254740991, example: 79, default: 0 })),
          iso_639_1: t.Optional(t.String({ example: 'he' })),
          file_path: t.Optional(t.String({ example: '/c1KLulrIhUqY5fT42nmC5aERGCp.png' })),
          vote_average: t.Optional(t.Number({ example: 5.312, default: 0 })),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
          width: t.Optional(t.Integer({ maximum: 9007199254740991, example: 411, default: 0 })),
        }),
      ),
    ),
    posters: t.Optional(
      t.Array(
        t.Object({
          aspect_ratio: t.Optional(t.Number({ example: 0.667, default: 0 })),
          height: t.Optional(t.Integer({ maximum: 9007199254740991, example: 900, default: 0 })),
          iso_639_1: t.Optional(t.String({ example: 'pt' })),
          file_path: t.Optional(t.String({ example: '/r3pPehX4ik8NLYPpbDRAh0YRtMb.jpg' })),
          vote_average: t.Optional(t.Number({ example: 5.258, default: 0 })),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 6, default: 0 })),
          width: t.Optional(t.Integer({ maximum: 9007199254740991, example: 600, default: 0 })),
        }),
      ),
    ),
  }),
  tvSeriesKeywordsParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeriesKeywordsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1399, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ example: 'based on novel or book' })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 818, default: 0 })),
        }),
      ),
    ),
  }),
  tvSeriesLatestIdResponse200: t.Object({
    adult: t.Optional(t.Boolean({ example: false, default: true })),
    backdrop_path: t.Optional(t.Unknown()),
    created_by: t.Optional(t.Array(t.Unknown())),
    episode_run_time: t.Optional(t.Array(t.Unknown())),
    first_air_date: t.Optional(t.String({ example: '' })),
    genres: t.Optional(t.Array(t.Unknown())),
    homepage: t.Optional(t.String({ example: '' })),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 225491, default: 0 })),
    in_production: t.Optional(t.Boolean({ example: true, default: true })),
    languages: t.Optional(t.Array(t.Unknown())),
    last_air_date: t.Optional(t.String({ example: '2023-04-21' })),
    last_episode_to_air: t.Optional(
      t.Object({
        id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4398801, default: 0 })),
        name: t.Optional(t.String({ example: 'Episode 8' })),
        overview: t.Optional(t.String({ example: '' })),
        vote_average: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
        vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
        air_date: t.Optional(t.String({ example: '2023-04-21' })),
        episode_number: t.Optional(
          t.Integer({ maximum: 9007199254740991, example: 8, default: 0 }),
        ),
        production_code: t.Optional(t.String({ example: '' })),
        runtime: t.Optional(t.Unknown()),
        season_number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
        show_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 225491, default: 0 })),
        still_path: t.Optional(t.Unknown()),
      }),
    ),
    name: t.Optional(t.String({ example: '妖怪传' })),
    next_episode_to_air: t.Optional(t.Unknown()),
    networks: t.Optional(t.Array(t.Unknown())),
    number_of_episodes: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
    ),
    number_of_seasons: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    origin_country: t.Optional(t.Array(t.String({ example: 'CN' }))),
    original_language: t.Optional(t.String({ example: 'zh' })),
    original_name: t.Optional(t.String({ example: '妖怪传' })),
    overview: t.Optional(t.String({ example: '' })),
    popularity: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
    poster_path: t.Optional(t.Unknown()),
    production_companies: t.Optional(t.Array(t.Unknown())),
    production_countries: t.Optional(t.Array(t.Unknown())),
    seasons: t.Optional(
      t.Array(
        t.Object({
          air_date: t.Optional(t.Unknown()),
          episode_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 338956, default: 0 })),
          name: t.Optional(t.String({ example: 'Season 1' })),
          overview: t.Optional(t.String({ example: '' })),
          poster_path: t.Optional(t.Unknown()),
          season_number: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
          ),
        }),
      ),
    ),
    spoken_languages: t.Optional(t.Array(t.Unknown())),
    status: t.Optional(t.String({ example: 'Returning Series' })),
    tagline: t.Optional(t.String({ example: '' })),
    type: t.Optional(t.String({ example: 'Scripted' })),
    vote_average: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
    vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
  }),
  listsCopyParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  listsCopyQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  listsCopyResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1399, default: 0 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          description: t.Optional(t.String({ example: '' })),
          favorite_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 0, default: 0 }),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8257231, default: 0 })),
          item_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 182, default: 0 }),
          ),
          iso_639_1: t.Optional(t.String({ example: 'en' })),
          iso_3166_1: t.Optional(t.String({ example: 'US' })),
          name: t.Optional(t.String({ example: 'Done' })),
          poster_path: t.Optional(t.Unknown()),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 96, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1906, default: 0 })),
  }),
  tvSeriesRecommendationsParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeriesRecommendationsQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  tvSeriesRecommendationsResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/bsNm9z2TJfe0WO3RedPGWQ8mG1X.jpg' })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1396, default: 0 })),
          name: t.Optional(t.String({ example: 'Breaking Bad' })),
          original_language: t.Optional(t.String({ example: 'en' })),
          original_name: t.Optional(t.String({ example: 'Breaking Bad' })),
          overview: t.Optional(
            t.String({
              example:
                "When Walter White, a New Mexico chemistry teacher, is diagnosed with Stage III cancer and given a prognosis of only two years left to live. He becomes filled with a sense of fearlessness and an unrelenting desire to secure his family's financial future at any cost as he enters the dangerous world of drugs and crime.",
            }),
          ),
          poster_path: t.Optional(t.String({ example: '/ggFHVNu6YYI5L9pCfOacjizRGt.jpg' })),
          media_type: t.Optional(t.String({ example: 'tv' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 18, default: 0 })),
          ),
          popularity: t.Optional(t.Number({ example: 292.904, default: 0 })),
          first_air_date: t.Optional(t.String({ example: '2008-01-20' })),
          vote_average: t.Optional(t.Number({ example: 8.878, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 11544, default: 0 }),
          ),
          origin_country: t.Optional(t.Array(t.String({ example: 'US' }))),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 40, default: 0 })),
  }),
  tvSeriesReviewsParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeriesReviewsQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  tvSeriesReviewsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1399, default: 0 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          author: t.Optional(t.String({ example: 'lmao7' })),
          author_details: t.Optional(
            t.Object({
              name: t.Optional(t.String({ example: 'lmao7' })),
              username: t.Optional(t.String({ example: 'lmao7' })),
              avatar_path: t.Optional(t.String({ example: '/ekmYOUU4tfx9zGGadjRdE7UPce.jpg' })),
              rating: t.Optional(t.Integer({ maximum: 9007199254740991, example: 9, default: 0 })),
            }),
          ),
          content: t.Optional(
            t.String({
              example:
                "I started watching when it came out as I heard that fans of LOTR also liked this. I stopped watching after Season 1 as I was devastated lol kinda. Only 2015 I decided to continue watching and got addicted like it seemed complicated at first, too many stories and characters. I even used a guide from internet like family tree per house while watching or GOT wiki so I can have more background on the characters. For a TV series, this show can really take you to a different world and never knowing what will happen. It is very daring that any time anybody can just die (I learned not to be attached and have accepted that they will all die so I won't be devastated hehe). I have never read the books but the show is entertaining and you will really root for your faves and really hate on those you hate. \r\n\r\nFantasy, action, drama, comedy, love...and lots of surprises!",
            }),
          ),
          created_at: t.Optional(t.String({ example: '2017-02-20T05:47:28.872Z' })),
          id: t.Optional(t.String({ example: '58aa82f09251416f92006a3a' })),
          updated_at: t.Optional(t.String({ example: '2021-06-23T15:57:54.649Z' })),
          url: t.Optional(
            t.String({ example: 'https://www.themoviedb.org/review/58aa82f09251416f92006a3a' }),
          ),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 11, default: 0 })),
  }),
  tvSeriesScreenedTheatricallyParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeriesScreenedTheatricallyResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1399, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1159054, default: 0 })),
          episode_number: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
          ),
          season_number: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
          ),
        }),
      ),
    ),
  }),
  tvSeriesSimilarParams: t.Object({ series_id: t.String() }),
  tvSeriesSimilarQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  tvSeriesSimilarResponse200: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          backdrop_path: t.Optional(t.String({ example: '/zcFSvWa34nDn2NcqOPuthyOIBWT.jpg' })),
          genre_ids: t.Optional(
            t.Array(t.Integer({ maximum: 9007199254740991, example: 18, default: 0 })),
          ),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 197063, default: 0 })),
          origin_country: t.Optional(t.Array(t.String({ example: 'KR' }))),
          original_language: t.Optional(t.String({ example: 'ko' })),
          original_name: t.Optional(t.String({ example: '종이달' })),
          overview: t.Optional(
            t.String({
              example:
                "A thriller drama about Yoo I-hwa, a stay-at-home mom living her comfortable and contented life without desires, but to her husband's indifference. While working as a bank contract employee, she unexpectedly touches money from VIP clients and gradually falls into an irreversible collapse.",
            }),
          ),
          popularity: t.Optional(t.Number({ example: 12.299, default: 0 })),
          poster_path: t.Optional(t.String({ example: '/xXWynVdMGyJXBUDvIN27AXM3iJJ.jpg' })),
          first_air_date: t.Optional(t.String({ example: '2023-04-10' })),
          name: t.Optional(t.String({ example: 'Pale Moon' })),
          vote_average: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
          ),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
        }),
      ),
    ),
    total_pages: t.Optional(t.Integer({ maximum: 9007199254740991, example: 82, default: 0 })),
    total_results: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1639, default: 0 })),
  }),
  tvSeriesTranslationsParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeriesTranslationsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1399, default: 0 })),
    translations: t.Optional(
      t.Array(
        t.Object({
          iso_3166_1: t.Optional(t.String({ example: 'SA' })),
          iso_639_1: t.Optional(t.String({ example: 'ar' })),
          name: t.Optional(t.String({ example: 'العربية' })),
          english_name: t.Optional(t.String({ example: 'Arabic' })),
          data: t.Optional(
            t.Object({
              name: t.Optional(t.String({ example: 'صراع العروش' })),
              overview: t.Optional(
                t.String({
                  example:
                    'تتقاتل سبع عائلات نبيلة من أجل السيطرة على أرض - ويستيروس - الأسطورية. الاحتكاك بين العوائل يؤدي إلى حرب واسعة النطاق.  في حين يستيقظ الشر القديم في أقصى الشمال. وفي خضم الحرب، نظام عسكري مهمَل - حرس الليل - هم كل ما يقف بين عالم الإنسان والأهوال الجليدية.',
                }),
              ),
              homepage: t.Optional(t.String({ example: '' })),
              tagline: t.Optional(t.String({ example: 'الشتاء قادم' })),
            }),
          ),
        }),
      ),
    ),
  }),
  tvSeriesVideosParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeriesVideosQuery: t.Object({
    include_video_language: t.Optional(t.String()),
    language: t.Optional(t.String({ default: 'en-US' })),
  }),
  tvSeriesVideosResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1399, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          iso_639_1: t.Optional(t.String({ example: 'en' })),
          iso_3166_1: t.Optional(t.String({ example: 'US' })),
          name: t.Optional(
            t.String({ example: 'Inside Game of Thrones: A Story in Camera Work – BTS (HBO)' }),
          ),
          key: t.Optional(t.String({ example: 'y2ZJ3lTaREY' })),
          site: t.Optional(t.String({ example: 'YouTube' })),
          size: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1080, default: 0 })),
          type: t.Optional(t.String({ example: 'Behind the Scenes' })),
          official: t.Optional(t.Boolean({ example: true, default: true })),
          published_at: t.Optional(t.String({ example: '2019-03-25T14:00:06.000Z' })),
          id: t.Optional(t.String({ example: '5c999b48c3a36863b73b9d42' })),
        }),
      ),
    ),
  }),
  tvSeriesWatchProvidersParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeriesWatchProvidersResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1399, default: 0 })),
    results: t.Optional(
      t.Object({
        AE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AE',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 629, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'OSN' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 11, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        AR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AR',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        AT: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AT',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/y0kyIFElN5sJAsmW8Txj69wzrD2.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 321, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Sky X' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 23, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        AU: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AU',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/d3ixI1no0EpTj2i7u0Sd2DBXVlG.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 385, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'BINGE' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BA: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BA',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 28, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BB: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BB',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 28, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BE',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/pq8p1umEnJjdFAP1nFvNArTR61X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 311, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Be TV Go' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BG: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BG',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 15, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BO: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BO',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BR',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BS: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BS',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 28, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CA: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CA',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/gJ3yVMWouaVj6iHd59TISJ1TlM5.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 230, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Crave' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CH: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CH',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/sHP8XLo4Ac4WMbziRyAdRQdb76q.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 210, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Sky' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tbEdFQDwx5LEVr8WpSeXQSIirVq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CI: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CI',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 25, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CL: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CL',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CO: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CO',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CR',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CZ: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CZ',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 22, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        DE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DE',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/MiVcYLkztM6qqLeVSYWHFCUcXx.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 30, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'WOW' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        DK: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DK',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        DO: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DO',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 28, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        DZ: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DZ',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 27, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        EC: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=EC',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/cDzkhgvozSr4GW2aRdV22uDuFpw.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 339, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Movistar Play' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        EG: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=EG',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 629, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'OSN' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 27, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        ES: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ES',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 9, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        FI: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=FI',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 68, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Microsoft Store' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 12, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        FR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=FR',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/loOaayvNiLnD0zKl70TO2L5vlAL.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1870, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Pass Warner Amazon Channel' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 95, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        GB: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GB',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/fBHHXKC34ffxAsQvDe0ZJbvmTEQ.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 29, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Sky Go' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 9, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        GF: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GF',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 30, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        GH: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GH',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 11, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        GQ: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GQ',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 11, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        GT: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GT',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        HK: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HK',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 425, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Go' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 40, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        HN: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HN',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        HR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HR',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 34, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        HU: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HU',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 22, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        ID: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ID',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 425, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Go' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 14, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        IE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IE',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/fBHHXKC34ffxAsQvDe0ZJbvmTEQ.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 29, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Sky Go' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 8, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/2pCbao1J9s0DMak2KKnEzmzHni8.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 130, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Sky Store' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 9, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        IL: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IL',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 629, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'OSN' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 13, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        IQ: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IQ',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 629, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'OSN' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 12, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        IT: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IT',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/cksgBjTHV3rzAVaO2zUyS1mH4Ke.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 40, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Chili' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 11, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/fBHHXKC34ffxAsQvDe0ZJbvmTEQ.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 29, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Sky Go' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 8, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        JM: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JM',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 27, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        JP: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JP',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/npg1OiBidQSndMsBZwgEPOYU6Jq.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 84, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'U-NEXT' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5NyLm42TmCqCMOZFvH4fcoSNKEW.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        KE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=KE',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        KR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=KR',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/2ioan5BX5L9tz4fIGU93blTeFhv.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 356, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'wavve' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        LB: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LB',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 629, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'OSN' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 13, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        LT: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LT',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/xTVM8uXT9QocigQ07LE7Irc65W2.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 553, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Telia Play' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 15, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        LY: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LY',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 27, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MD: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MD',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 26, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MK: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MK',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 29, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MU: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MU',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 8, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MX: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MX',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 11, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MY: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MY',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 425, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Go' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 14, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MZ: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MZ',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        NE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NE',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 25, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        NG: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NG',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 27, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        NL: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NL',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 47, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 68, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Microsoft Store' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 12, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        NO: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NO',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 68, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Microsoft Store' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 9, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        NZ: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NZ',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/od4YNSSLgOP3p8EtQTnEYfrPa77.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 273, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Neon TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PA: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PA',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 27, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PE',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 8, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PH: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PH',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 425, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Go' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 12, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PL: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PL',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/l5Wxbsgral716BOtZsGyPVNn8GC.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 250, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Horizon' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/bZNXgd8fwVTD68aAGlElkpAtu7b.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 549, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'IPLA' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 17, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PS: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PS',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 629, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'OSN' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 12, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PT: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PT',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 28, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PY: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PY',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        RO: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RO',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 17, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        RS: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RS',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 32, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        RU: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RU',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/w1T8s7FqakcfucR8cgOvbe6UeXN.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 115, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Okko' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 0, default: 0 }),
                  ),
                }),
              ),
            ),
            ads: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/3jJtMOIwtvcrCyeRMUvv4wsfhJk.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 577, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'TvIgle' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 22, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SA: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SA',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/xEPXbwbfABzPrUTWbgtDFH1NOa.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 629, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'OSN' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 25, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SC: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SC',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 9, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SE',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/shq88b09gTBYC4hA7K7MUL8Q4zP.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 68, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Microsoft Store' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SG: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SG',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 425, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Go' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 13, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SI: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SI',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 29, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SK: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SK',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 37, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SN: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SN',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 11, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SV: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SV',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 25, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        TH: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TH',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 425, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Go' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 12, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        TR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TR',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/z3XAGCCbDD3KTZFvc96Ytr3XR56.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 341, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'blutv' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        TT: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TT',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 11, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        TW: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TW',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/bxdNcDbk1ohVeOMmM3eusAAiTLw.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 425, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Go' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 40, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        TZ: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TZ',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 9, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        UG: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=UG',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        US: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=US',
              }),
            ),
            free: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        UY: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=UY',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/kV8XFGI5OLJKl72dI8DtnKplfFr.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 467, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'DIRECTV GO' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 9, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        VE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=VE',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/Ajqyt5aNxNGjmF9uOfxArGrdf3X.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 384, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 8, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        ZA: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZA',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        ZM: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZM',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/okiQZMXnqwv0aD3QDYmu5DBNLce.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
  }),
  tvSeriesAddRatingParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeriesAddRatingQuery: t.Object({
    guest_session_id: t.Optional(t.String()),
    session_id: t.Optional(t.String()),
  }),
  tvSeriesAddRatingHeaders: t.Object({
    'content-type': t.String({ default: 'application/json;charset=utf-8' }),
  }),
  tvSeriesAddRatingBody: t.Object({ RAW_BODY: t.String() }),
  tvSeriesAddRatingResponse200: t.Object({
    status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    status_message: t.Optional(t.String({ example: 'Success.' })),
  }),
  tvSeriesDeleteRatingParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeriesDeleteRatingQuery: t.Object({
    guest_session_id: t.Optional(t.String()),
    session_id: t.Optional(t.String()),
  }),
  tvSeriesDeleteRatingHeaders: t.Object({
    'content-type': t.Optional(t.String({ default: 'application/json;charset=utf-8' })),
  }),
  tvSeriesDeleteRatingResponse200: t.Object({
    status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 13, default: 0 })),
    status_message: t.Optional(t.String({ example: 'The item/record was deleted successfully.' })),
  }),
  tvSeasonDetailsParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    season_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeasonDetailsQuery: t.Object({
    append_to_response: t.Optional(t.String()),
    language: t.Optional(t.String({ default: 'en-US' })),
  }),
  tvSeasonDetailsResponse200: t.Object({
    _id: t.Optional(t.String({ example: '5256c89f19c2956ff6046d47' })),
    air_date: t.Optional(t.String({ example: '2011-04-17' })),
    episodes: t.Optional(
      t.Array(
        t.Object({
          air_date: t.Optional(t.String({ example: '2011-04-17' })),
          episode_number: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
          ),
          episode_type: t.Optional(t.String({ example: 'standard' })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 63056, default: 0 })),
          name: t.Optional(t.String({ example: 'Winter Is Coming' })),
          overview: t.Optional(
            t.String({
              example:
                "Jon Arryn, the Hand of the King, is dead. King Robert Baratheon plans to ask his oldest friend, Eddard Stark, to take Jon's place. Across the sea, Viserys Targaryen plans to wed his sister to a nomadic warlord in exchange for an army.",
            }),
          ),
          production_code: t.Optional(t.String({ example: '101' })),
          runtime: t.Optional(t.Integer({ maximum: 9007199254740991, example: 62, default: 0 })),
          season_number: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
          ),
          show_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1399, default: 0 })),
          still_path: t.Optional(t.String({ example: '/9hGF3WUkBf7cSjMg0cdMDHJkByd.jpg' })),
          vote_average: t.Optional(t.Number({ example: 8.1, default: 0 })),
          vote_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 396, default: 0 }),
          ),
          crew: t.Optional(
            t.Array(
              t.Object({
                department: t.Optional(t.String({ example: 'Directing' })),
                job: t.Optional(t.String({ example: 'Director' })),
                credit_id: t.Optional(t.String({ example: '5256c8a219c2956ff6046e77' })),
                adult: t.Optional(t.Boolean({ example: false, default: true })),
                gender: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                ),
                id: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 44797, default: 0 }),
                ),
                known_for_department: t.Optional(t.String({ example: 'Directing' })),
                name: t.Optional(t.String({ example: 'Tim Van Patten' })),
                original_name: t.Optional(t.String({ example: 'Tim Van Patten' })),
                popularity: t.Optional(t.Number({ example: 0.8004, default: 0 })),
                profile_path: t.Optional(t.String({ example: '/vwcARZBg4PEzOwnPsXdjRWeUVrZ.jpg' })),
              }),
            ),
          ),
          guest_stars: t.Optional(
            t.Array(
              t.Object({
                character: t.Optional(t.String({ example: 'Benjen Stark' })),
                credit_id: t.Optional(t.String({ example: '5256c8b919c2956ff604836a' })),
                order: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 61, default: 0 }),
                ),
                adult: t.Optional(t.Boolean({ example: false, default: true })),
                gender: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                ),
                id: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 119783, default: 0 }),
                ),
                known_for_department: t.Optional(t.String({ example: 'Acting' })),
                name: t.Optional(t.String({ example: 'Joseph Mawle' })),
                original_name: t.Optional(t.String({ example: 'Joseph Mawle' })),
                popularity: t.Optional(t.Number({ example: 0.8932, default: 0 })),
                profile_path: t.Optional(t.String({ example: '/1Ocb9v3h54beGVoJMm4w50UQhLf.jpg' })),
              }),
            ),
          ),
        }),
      ),
    ),
    name: t.Optional(t.String({ example: 'Season 1' })),
    networks: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 49, default: 0 })),
          logo_path: t.Optional(t.String({ example: '/tuomPhY2UtuPTqqFnKMVHvSb724.png' })),
          name: t.Optional(t.String({ example: 'HBO' })),
          origin_country: t.Optional(t.String({ example: 'US' })),
        }),
      ),
    ),
    overview: t.Optional(
      t.String({
        example:
          "Trouble is brewing in the Seven Kingdoms of Westeros. For the driven inhabitants of this visionary world, control of Westeros' Iron Throne holds the lure of great power. But in a land where the seasons can last a lifetime, winter is coming...and beyond the Great Wall that protects them, an ancient evil has returned. In Season One, the story centers on three primary areas: the Stark and the Lannister families, whose designs on controlling the throne threaten a tenuous peace; the dragon princess Daenerys, heir to the former dynasty, who waits just over the Narrow Sea with her malevolent brother Viserys; and the Great Wall--a massive barrier of ice where a forgotten danger is stirring.",
      }),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3624, default: 0 })),
    poster_path: t.Optional(t.String({ example: '/wgfKiqzuMrFIkU1M68DDDY8kGC1.jpg' })),
    season_number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    vote_average: t.Optional(t.Number({ example: 8.4, default: 0 })),
  }),
  tvSeasonAccountStatesParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    season_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeasonAccountStatesQuery: t.Object({
    session_id: t.Optional(t.String()),
    guest_session_id: t.Optional(t.String()),
  }),
  tvSeasonAccountStatesResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3624, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 63056, default: 0 })),
          episode_number: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
          ),
          rated: t.Optional(
            t.Object({
              value: t.Optional(t.Integer({ maximum: 9007199254740991, example: 9, default: 0 })),
            }),
          ),
        }),
      ),
    ),
  }),
  tvSeasonAggregateCreditsParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    season_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeasonAggregateCreditsQuery: t.Object({ language: t.Optional(t.String({ default: 'en-US' })) }),
  tvSeasonAggregateCreditsResponse200: t.Object({
    cast: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 22970, default: 0 })),
          known_for_department: t.Optional(t.String({ example: 'Acting' })),
          name: t.Optional(t.String({ example: 'Peter Dinklage' })),
          original_name: t.Optional(t.String({ example: 'Peter Dinklage' })),
          popularity: t.Optional(t.Number({ example: 30.6, default: 0 })),
          profile_path: t.Optional(t.String({ example: '/lRsRgnksAhBRXwAB68MFjmTtLrk.jpg' })),
          roles: t.Optional(
            t.Array(
              t.Object({
                credit_id: t.Optional(t.String({ example: '5256c8b219c2956ff6047cd8' })),
                character: t.Optional(t.String({ example: 'Tyrion Lannister' })),
                episode_count: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                ),
              }),
            ),
          ),
          total_episode_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
          ),
          order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
        }),
      ),
    ),
    crew: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 9153, default: 0 })),
          known_for_department: t.Optional(t.String({ example: 'Art' })),
          name: t.Optional(t.String({ example: 'Gemma Jackson' })),
          original_name: t.Optional(t.String({ example: 'Gemma Jackson' })),
          popularity: t.Optional(t.Number({ example: 0.995, default: 0 })),
          profile_path: t.Optional(t.Unknown()),
          jobs: t.Optional(
            t.Array(
              t.Object({
                credit_id: t.Optional(t.String({ example: '54eee8b8c3a3686d5e005430' })),
                job: t.Optional(t.String({ example: 'Production Design' })),
                episode_count: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                ),
              }),
            ),
          ),
          department: t.Optional(t.String({ example: 'Art' })),
          total_episode_count: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
          ),
        }),
      ),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3624, default: 0 })),
  }),
  tvSeasonChangesByIdParams: t.Object({
    season_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeasonChangesByIdQuery: t.Object({
    end_date: t.Optional(t.String()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    start_date: t.Optional(t.String()),
  }),
  tvSeasonChangesByIdResponse200: t.Object({
    changes: t.Optional(
      t.Array(
        t.Object({
          key: t.Optional(t.String({ example: 'episode' })),
          items: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(t.String({ example: '5717c8c69251414cfd00250f' })),
                action: t.Optional(t.String({ example: 'updated' })),
                time: t.Optional(t.String({ example: '2016-04-20 18:21:58 UTC' })),
                value: t.Optional(
                  t.Object({
                    episode_id: t.Optional(
                      t.Integer({ maximum: 9007199254740991, example: 63056, default: 0 }),
                    ),
                    episode_number: t.Optional(
                      t.Integer({ maximum: 9007199254740991, example: 1, default: 0 }),
                    ),
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
  }),
  tvSeasonCreditsParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    season_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeasonCreditsQuery: t.Object({ language: t.Optional(t.String({ default: 'en-US' })) }),
  tvSeasonCreditsResponse200: t.Object({
    cast: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 22970, default: 0 })),
          known_for_department: t.Optional(t.String({ example: 'Acting' })),
          name: t.Optional(t.String({ example: 'Peter Dinklage' })),
          original_name: t.Optional(t.String({ example: 'Peter Dinklage' })),
          popularity: t.Optional(t.Number({ example: 30.6, default: 0 })),
          profile_path: t.Optional(t.String({ example: '/lRsRgnksAhBRXwAB68MFjmTtLrk.jpg' })),
          character: t.Optional(t.String({ example: 'Tyrion Lannister' })),
          credit_id: t.Optional(t.String({ example: '5256c8b219c2956ff6047cd8' })),
          order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
        }),
      ),
    ),
    crew: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1223796, default: 0 })),
          known_for_department: t.Optional(t.String({ example: 'Production' })),
          name: t.Optional(t.String({ example: 'Frank Doelger' })),
          original_name: t.Optional(t.String({ example: 'Frank Doelger' })),
          popularity: t.Optional(t.Number({ example: 0.694, default: 0 })),
          profile_path: t.Optional(t.Unknown()),
          credit_id: t.Optional(t.String({ example: '5256c8c419c2956ff604867c' })),
          department: t.Optional(t.String({ example: 'Production' })),
          job: t.Optional(t.String({ example: 'Producer' })),
        }),
      ),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3624, default: 0 })),
  }),
  tvSeasonExternalIdsParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    season_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeasonExternalIdsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3624, default: 0 })),
    freebase_mid: t.Optional(t.String({ example: '/m/0gmd1gd' })),
    freebase_id: t.Optional(t.String({ example: '/m/0gmd1gd' })),
    tvdb_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 364731, default: 0 })),
    tvrage_id: t.Optional(t.Unknown()),
    wikidata_id: t.Optional(t.String({ example: 'Q1658029' })),
  }),
  tvSeasonImagesParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    season_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeasonImagesQuery: t.Object({
    include_image_language: t.Optional(t.String()),
    language: t.Optional(t.String()),
  }),
  tvSeasonImagesResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3624, default: 0 })),
    posters: t.Optional(
      t.Array(
        t.Object({
          aspect_ratio: t.Optional(t.Number({ example: 0.667, default: 0 })),
          height: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1500, default: 0 })),
          iso_639_1: t.Optional(t.String({ example: 'en' })),
          file_path: t.Optional(t.String({ example: '/wgfKiqzuMrFIkU1M68DDDY8kGC1.jpg' })),
          vote_average: t.Optional(t.Number({ example: 5.514, default: 0 })),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 18, default: 0 })),
          width: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1000, default: 0 })),
        }),
      ),
    ),
  }),
  tvSeasonTranslationsParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    season_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeasonTranslationsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3624, default: 0 })),
    translations: t.Optional(
      t.Array(
        t.Object({
          iso_3166_1: t.Optional(t.String({ example: 'SA' })),
          iso_639_1: t.Optional(t.String({ example: 'ar' })),
          name: t.Optional(t.String({ example: 'العربية' })),
          english_name: t.Optional(t.String({ example: 'Arabic' })),
          data: t.Optional(
            t.Object({
              name: t.Optional(t.String({ example: '' })),
              overview: t.Optional(
                t.String({
                  example:
                    'سلسلة درامية مبنية على سلسلة روايات لـ جورج آر آر مارتن بعنوان "إيه سونغ أوف آيس أن فاير" والتي حققت مبيعات كبيرة وتتمحور حول الصراعات التي كانت تحدث في العصور الوسطى بين العائلات النبيلة للسيطرة على عرش وستيروس.',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
  }),
  tvSeasonVideosParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    season_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeasonVideosQuery: t.Object({
    include_video_language: t.Optional(t.String()),
    language: t.Optional(t.String({ default: 'en-US' })),
  }),
  tvSeasonVideosResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3624, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          iso_639_1: t.Optional(t.String({ example: 'en' })),
          iso_3166_1: t.Optional(t.String({ example: 'US' })),
          name: t.Optional(
            t.String({ example: 'Game Of Thrones - Season 1 Recap - Official HBO UK' }),
          ),
          key: t.Optional(t.String({ example: 'e0Y8KpQpW8c' })),
          site: t.Optional(t.String({ example: 'YouTube' })),
          size: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1080, default: 0 })),
          type: t.Optional(t.String({ example: 'Recap' })),
          official: t.Optional(t.Boolean({ example: true, default: true })),
          published_at: t.Optional(t.String({ example: '2015-05-19T16:31:23.000Z' })),
          id: t.Optional(t.String({ example: '5ce71a920e0a265ac0cfe497' })),
        }),
      ),
    ),
  }),
  tvSeasonWatchProvidersParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    season_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvSeasonWatchProvidersQuery: t.Object({ language: t.Optional(t.String({ default: 'en-US' })) }),
  tvSeasonWatchProvidersResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3624, default: 0 })),
    results: t.Optional(
      t.Object({
        AD: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AD',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 24, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        AE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AE',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 629, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'OSN+' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        AG: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AG',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 11, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        AR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AR',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/nr5UBW4IGKgBwmhpTMOfcvnX2vX.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 467, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'DIRECTV GO' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 12, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        AT: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AT',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/seGSXajazLMCKGB5hnRCidtjay1.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/kAZkQcIxMxTmlwdgSB05fqtymp0.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 29, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Sky Go' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 8, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        AU: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=AU',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/fejdSG7TwNQ5E0p6u7A6LVs280R.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 134, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Foxtel Now' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 8, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 11, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BA: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BA',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 27, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BB: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BB',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 23, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BE',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/seGSXajazLMCKGB5hnRCidtjay1.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 33, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/kwftIxtjuCAROIcdd53UEjzSmca.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1857, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Telenet' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 31, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BG: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BG',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 21, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BH: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BH',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 629, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'OSN+' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 29, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BO: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BO',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 30, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BR',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BS: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BS',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 24, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        BZ: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=BZ',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 9, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CA: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CA',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/ewOptMVIYcOadMGGJz8DJueH2bH.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 230, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Crave' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CH: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CH',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/8z7rC8uIDaTM91X0ZfkRf04ydj2.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Google Play Movies' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/ytApMa9fThUQUFTn696AeNBrB8f.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 210, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Sky' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CI: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CI',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 19, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CL: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CL',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CM: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CM',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 0, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CO: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CO',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CR',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        CZ: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=CZ',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/489t5n9o1KhH7voGNQkrXT7vBKV.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1939, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Lepsi TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 26, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        DE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DE',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/kAZkQcIxMxTmlwdgSB05fqtymp0.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 29, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Sky Go' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 8, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        DK: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DK',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 39, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        DO: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=DO',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 30, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        EC: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=EC',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/tRNA2CRgA4XHvd7Mx9dH3sFtDVb.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 339, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'MovistarTV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        EG: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=EG',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 629, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'OSN+' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 20, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        ES: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ES',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/f6TRLB3H4jDpFEZ0z2KWSSvu1SB.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 149, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Movistar Plus+ Ficción Total ' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/seGSXajazLMCKGB5hnRCidtjay1.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 32, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        FI: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=FI',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/eglAxQEXSO13p6gNf3HKymrIu7y.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 540, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Elisa Viihde' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 18, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/seGSXajazLMCKGB5hnRCidtjay1.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 54, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        FR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=FR',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 78, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        GB: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GB',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/oMYZg3cGAGp9ecKGlBgumcjDmnN.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Apple TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/g0E9h3JAeIwmdvxlT73jiEuxdNj.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 39, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Now TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 43, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        GG: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GG',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/seGSXajazLMCKGB5hnRCidtjay1.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 84, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        GQ: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GQ',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        GT: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GT',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        GY: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=GY',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        HK: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HK',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 38, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        HN: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HN',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 30, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        HR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HR',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 33, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        HU: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=HU',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 28, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        ID: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ID',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 39, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        IE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IE',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/g0E9h3JAeIwmdvxlT73jiEuxdNj.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 39, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Now TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/6AKbY2ayaEuH4zKg2prqoVQ9iaY.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 130, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Sky Store' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 9, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        IN: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IN',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/kVqjgpcwvDJOhCupjcLzwwtOp52.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2336, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'JioHotstar' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        IQ: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IQ',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 629, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'OSN+' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        IT: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=IT',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/seGSXajazLMCKGB5hnRCidtjay1.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 33, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/g0E9h3JAeIwmdvxlT73jiEuxdNj.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 39, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Now TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        JM: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JM',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 22, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        JO: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JO',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 629, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'OSN+' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 31, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        JP: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=JP',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/a5T7vNaGvoeckYO6rQkHolvyYf4.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 84, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'U-NEXT' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/seGSXajazLMCKGB5hnRCidtjay1.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
            rent: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/seGSXajazLMCKGB5hnRCidtjay1.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        KE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=KE',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        LB: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LB',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 629, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'OSN+' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        LC: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=LC',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MC: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MC',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 25, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MD: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MD',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 25, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        ME: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ME',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MG: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MG',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 0, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MK: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MK',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 26, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        ML: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ML',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 0, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MU: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MU',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MX: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MX',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MY: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MY',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 31, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        MZ: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=MZ',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        NE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NE',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 19, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        NG: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NG',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 21, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        NI: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NI',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 13, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        NL: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NL',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/seGSXajazLMCKGB5hnRCidtjay1.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 34, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 48, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        NO: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NO',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/3ZigBD8WTEPcEHAvMWiJGUsv5u4.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 578, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Strim' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 27, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        NZ: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=NZ',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/seGSXajazLMCKGB5hnRCidtjay1.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 59, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/iscLKFDwQlr0BAgVDBcuRapLiwC.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 273, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Neon TV' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        OM: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=OM',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 629, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'OSN+' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 31, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PA: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PA',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 30, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PE',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PH: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PH',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 32, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PL: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PL',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jhMNVBV2UocEGepRkr9oFPD7Gpb.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 505, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Player' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/seGSXajazLMCKGB5hnRCidtjay1.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 27, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PT: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PT',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/seGSXajazLMCKGB5hnRCidtjay1.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 43, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 32, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        PY: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=PY',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 29, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        QA: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=QA',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 629, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'OSN+' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 31, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        RO: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RO',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 23, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        RS: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RS',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 28, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        RU: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=RU',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/5z8dpQN27kybhn21EVLZcJPpMEo.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 115, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Okko' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 0, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SA: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SA',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/kC6JTo59Gj6I4vJPyBAYGh0sKAE.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 629, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'OSN+' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 20, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SC: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SC',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SE',
              }),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/seGSXajazLMCKGB5hnRCidtjay1.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 39, default: 0 }),
                  ),
                }),
              ),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 44, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SG: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SG',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 31, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SI: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SI',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 28, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SK: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SK',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 37, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SN: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SN',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        SV: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=SV',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 30, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        TC: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TC',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        TD: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TD',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 0, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        TH: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TH',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 30, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        TR: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TR',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 29, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        TT: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TT',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 11, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        TW: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=TW',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 38, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        US: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=US',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 11, default: 0 }),
                  ),
                }),
              ),
            ),
            buy: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/seGSXajazLMCKGB5hnRCidtjay1.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 10, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'Amazon Video' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        UY: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=UY',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        VE: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=VE',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/jbe4gVSfRlbPTdESXhEKpornsfu.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 1899, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'HBO Max' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 27, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        ZA: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZA',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 4, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        ZM: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZM',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 7, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
        ZW: t.Optional(
          t.Object({
            link: t.Optional(
              t.String({
                example: 'https://www.themoviedb.org/tv/1399-game-of-thrones/watch?locale=ZW',
              }),
            ),
            flatrate: t.Optional(
              t.Array(
                t.Object({
                  logo_path: t.Optional(t.String({ example: '/ilR8XFZOr3e3wETQ4ZXLjXQXrts.jpg' })),
                  provider_id: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 55, default: 0 }),
                  ),
                  provider_name: t.Optional(t.String({ example: 'ShowMax' })),
                  display_priority: t.Optional(
                    t.Integer({ maximum: 9007199254740991, example: 0, default: 0 }),
                  ),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
  }),
  tvEpisodeDetailsParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    season_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    episode_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvEpisodeDetailsQuery: t.Object({
    append_to_response: t.Optional(t.String()),
    language: t.Optional(t.String({ default: 'en-US' })),
  }),
  tvEpisodeDetailsResponse200: t.Object({
    air_date: t.Optional(t.String({ example: '2011-04-17' })),
    crew: t.Optional(
      t.Array(
        t.Object({
          department: t.Optional(t.String({ example: 'Directing' })),
          job: t.Optional(t.String({ example: 'Director' })),
          credit_id: t.Optional(t.String({ example: '5256c8a219c2956ff6046e77' })),
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 44797, default: 0 })),
          known_for_department: t.Optional(t.String({ example: 'Directing' })),
          name: t.Optional(t.String({ example: 'Timothy Van Patten' })),
          original_name: t.Optional(t.String({ example: 'Timothy Van Patten' })),
          popularity: t.Optional(t.Number({ example: 7.775, default: 0 })),
          profile_path: t.Optional(t.String({ example: '/MzSOFrd99HRdr6pkSRSctk3kBR.jpg' })),
        }),
      ),
    ),
    episode_number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    guest_stars: t.Optional(
      t.Array(
        t.Object({
          character: t.Optional(t.String({ example: 'Benjen Stark' })),
          credit_id: t.Optional(t.String({ example: '5256c8b919c2956ff604836a' })),
          order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 62, default: 0 })),
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 119783, default: 0 })),
          known_for_department: t.Optional(t.String({ example: 'Acting' })),
          name: t.Optional(t.String({ example: 'Joseph Mawle' })),
          original_name: t.Optional(t.String({ example: 'Joseph Mawle' })),
          popularity: t.Optional(t.Number({ example: 6.758, default: 0 })),
          profile_path: t.Optional(t.String({ example: '/1Ocb9v3h54beGVoJMm4w50UQhLf.jpg' })),
        }),
      ),
    ),
    name: t.Optional(t.String({ example: 'Winter Is Coming' })),
    overview: t.Optional(
      t.String({
        example:
          "Jon Arryn, the Hand of the King, is dead. King Robert Baratheon plans to ask his oldest friend, Eddard Stark, to take Jon's place. Across the sea, Viserys Targaryen plans to wed his sister to a nomadic warlord in exchange for an army.",
      }),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 63056, default: 0 })),
    production_code: t.Optional(t.String({ example: '101' })),
    runtime: t.Optional(t.Integer({ maximum: 9007199254740991, example: 62, default: 0 })),
    season_number: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    still_path: t.Optional(t.String({ example: '/9hGF3WUkBf7cSjMg0cdMDHJkByd.jpg' })),
    vote_average: t.Optional(t.Number({ example: 7.8, default: 0 })),
    vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 286, default: 0 })),
  }),
  tvEpisodeAccountStatesParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    season_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    episode_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvEpisodeAccountStatesQuery: t.Object({
    session_id: t.Optional(t.String()),
    guest_session_id: t.Optional(t.String()),
  }),
  tvEpisodeAccountStatesResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 550, default: 0 })),
    favorite: t.Optional(t.Boolean({ example: true, default: true })),
    rated: t.Optional(
      t.Object({
        value: t.Optional(t.Integer({ maximum: 9007199254740991, example: 9, default: 0 })),
      }),
    ),
    watchlist: t.Optional(t.Boolean({ example: false, default: true })),
  }),
  tvEpisodeChangesByIdParams: t.Object({
    episode_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvEpisodeChangesByIdResponse200: t.Object({
    changes: t.Optional(
      t.Array(
        t.Object({
          key: t.Optional(t.String({ example: 'production_code' })),
          items: t.Optional(
            t.Array(
              t.Object({
                id: t.Optional(t.String({ example: '54bd9ed7c3a3686c6b00da66' })),
                action: t.Optional(t.String({ example: 'added' })),
                time: t.Optional(t.String({ example: '2015-01-20 00:18:31 UTC' })),
                value: t.Optional(t.String({ example: '101' })),
              }),
            ),
          ),
        }),
      ),
    ),
  }),
  tvEpisodeCreditsParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    season_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    episode_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvEpisodeCreditsQuery: t.Object({ language: t.Optional(t.String({ default: 'en-US' })) }),
  tvEpisodeCreditsResponse200: t.Object({
    cast: t.Optional(
      t.Array(
        t.Object({
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 22970, default: 0 })),
          known_for_department: t.Optional(t.String({ example: 'Acting' })),
          name: t.Optional(t.String({ example: 'Peter Dinklage' })),
          original_name: t.Optional(t.String({ example: 'Peter Dinklage' })),
          popularity: t.Optional(t.Number({ example: 30.6, default: 0 })),
          profile_path: t.Optional(t.String({ example: '/lRsRgnksAhBRXwAB68MFjmTtLrk.jpg' })),
          character: t.Optional(t.String({ example: 'Tyrion Lannister' })),
          credit_id: t.Optional(t.String({ example: '5256c8b219c2956ff6047cd8' })),
          order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
        }),
      ),
    ),
    crew: t.Optional(
      t.Array(
        t.Object({
          department: t.Optional(t.String({ example: 'Directing' })),
          job: t.Optional(t.String({ example: 'Director' })),
          credit_id: t.Optional(t.String({ example: '5256c8a219c2956ff6046e77' })),
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 44797, default: 0 })),
          known_for_department: t.Optional(t.String({ example: 'Directing' })),
          name: t.Optional(t.String({ example: 'Timothy Van Patten' })),
          original_name: t.Optional(t.String({ example: 'Timothy Van Patten' })),
          popularity: t.Optional(t.Number({ example: 8.292, default: 0 })),
          profile_path: t.Optional(t.String({ example: '/MzSOFrd99HRdr6pkSRSctk3kBR.jpg' })),
        }),
      ),
    ),
    guest_stars: t.Optional(
      t.Array(
        t.Object({
          character: t.Optional(t.String({ example: 'Benjen Stark' })),
          credit_id: t.Optional(t.String({ example: '5256c8b919c2956ff604836a' })),
          order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 62, default: 0 })),
          adult: t.Optional(t.Boolean({ example: false, default: true })),
          gender: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
          id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 119783, default: 0 })),
          known_for_department: t.Optional(t.String({ example: 'Acting' })),
          name: t.Optional(t.String({ example: 'Joseph Mawle' })),
          original_name: t.Optional(t.String({ example: 'Joseph Mawle' })),
          popularity: t.Optional(t.Number({ example: 8.559, default: 0 })),
          profile_path: t.Optional(t.String({ example: '/1Ocb9v3h54beGVoJMm4w50UQhLf.jpg' })),
        }),
      ),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 63056, default: 0 })),
  }),
  tvEpisodeExternalIdsParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    season_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    episode_number: t.String(),
  }),
  tvEpisodeExternalIdsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 63056, default: 0 })),
    imdb_id: t.Optional(t.String({ example: 'tt1480055' })),
    freebase_mid: t.Optional(t.String({ example: '/m/0gmc6ph' })),
    freebase_id: t.Optional(t.String({ example: '/en/winter_is_coming' })),
    tvdb_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3254641, default: 0 })),
    tvrage_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1065008299, default: 0 }),
    ),
    wikidata_id: t.Optional(t.String({ example: 'Q2614622' })),
  }),
  tvEpisodeImagesParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    season_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    episode_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvEpisodeImagesQuery: t.Object({
    include_image_language: t.Optional(t.String()),
    language: t.Optional(t.String()),
  }),
  tvEpisodeImagesResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 63056, default: 0 })),
    stills: t.Optional(
      t.Array(
        t.Object({
          aspect_ratio: t.Optional(t.Number({ example: 1.778, default: 0 })),
          height: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1080, default: 0 })),
          iso_639_1: t.Optional(t.Unknown()),
          file_path: t.Optional(t.String({ example: '/9hGF3WUkBf7cSjMg0cdMDHJkByd.jpg' })),
          vote_average: t.Optional(t.Number({ example: 5.454, default: 0 })),
          vote_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
          width: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1920, default: 0 })),
        }),
      ),
    ),
  }),
  tvEpisodeTranslationsParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    season_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    episode_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvEpisodeTranslationsResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 63056, default: 0 })),
    translations: t.Optional(
      t.Array(
        t.Object({
          iso_3166_1: t.Optional(t.String({ example: 'SA' })),
          iso_639_1: t.Optional(t.String({ example: 'ar' })),
          name: t.Optional(t.String({ example: 'العربية' })),
          english_name: t.Optional(t.String({ example: 'Arabic' })),
          data: t.Optional(
            t.Object({
              name: t.Optional(t.String({ example: '' })),
              overview: t.Optional(
                t.String({
                  example:
                    'خلف باب واسع من الجليد في شمالي وستيروس هناك شيء يحدث. تتلقى عائلة ستارك التي من وينترفيل زيارة من العائلة المالكة، بينما يشكل أمير عائلة تارغارين المنفي تحالفاً جديداً للسيطرة على العرش من جديد.',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
  }),
  tvEpisodeVideosParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    season_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    episode_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvEpisodeVideosQuery: t.Object({
    include_video_language: t.Optional(t.String()),
    language: t.Optional(t.String({ default: 'en-US' })),
  }),
  tvEpisodeVideosResponse200: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3624, default: 0 })),
    results: t.Optional(
      t.Array(
        t.Object({
          iso_639_1: t.Optional(t.String({ example: 'en' })),
          iso_3166_1: t.Optional(t.String({ example: 'US' })),
          name: t.Optional(
            t.String({ example: 'Game Of Thrones - Season 1 Recap - Official HBO UK' }),
          ),
          key: t.Optional(t.String({ example: 'e0Y8KpQpW8c' })),
          site: t.Optional(t.String({ example: 'YouTube' })),
          size: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1080, default: 0 })),
          type: t.Optional(t.String({ example: 'Recap' })),
          official: t.Optional(t.Boolean({ example: true, default: true })),
          published_at: t.Optional(t.String({ example: '2015-05-19T16:31:23.000Z' })),
          id: t.Optional(t.String({ example: '5ce71a920e0a265ac0cfe497' })),
        }),
      ),
    ),
  }),
  tvEpisodeAddRatingParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    season_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    episode_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvEpisodeAddRatingQuery: t.Object({
    guest_session_id: t.Optional(t.String()),
    session_id: t.Optional(t.String()),
  }),
  tvEpisodeAddRatingHeaders: t.Object({
    'content-type': t.String({ default: 'application/json;charset=utf-8' }),
  }),
  tvEpisodeAddRatingBody: t.Object({ RAW_BODY: t.String() }),
  tvEpisodeAddRatingResponse200: t.Object({
    status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
    status_message: t.Optional(t.String({ example: 'Success.' })),
  }),
  tvEpisodeDeleteRatingParams: t.Object({
    series_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    season_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    episode_number: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  tvEpisodeDeleteRatingQuery: t.Object({
    guest_session_id: t.Optional(t.String()),
    session_id: t.Optional(t.String()),
  }),
  tvEpisodeDeleteRatingHeaders: t.Object({
    'content-type': t.Optional(t.String({ default: 'application/json;charset=utf-8' })),
  }),
  tvEpisodeDeleteRatingResponse200: t.Object({
    status_code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 13, default: 0 })),
    status_message: t.Optional(t.String({ example: 'The item/record was deleted successfully.' })),
  }),
  tvEpisodeGroupDetailsParams: t.Object({ tv_episode_group_id: t.String() }),
  tvEpisodeGroupDetailsResponse200: t.Object({
    description: t.Optional(
      t.String({ example: "Comedians in Cars organized in Netflix's collections." }),
    ),
    episode_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 83, default: 0 })),
    group_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 6, default: 0 })),
    groups: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ example: '5acf93efc3a368739a0000a9' })),
          name: t.Optional(t.String({ example: 'First Cup' })),
          order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
          episodes: t.Optional(
            t.Array(
              t.Object({
                air_date: t.Optional(t.String({ example: '2015-06-17' })),
                episode_number: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 3, default: 0 }),
                ),
                id: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 1078262, default: 0 }),
                ),
                name: t.Optional(
                  t.String({ example: "Jim Carrey: We Love Breathing What You're Burning, Baby" }),
                ),
                overview: t.Optional(
                  t.String({
                    example:
                      'Jerry’s full of testosterone as he steps into a ‘76 Lamborghini Countach with Jim Carrey, who’s between a three-week cleanse and a five-day silent retreat. After coffee, it’s off to Carrey’s studio to study a portrait of a gorilla with a machine gun. Wow.',
                  }),
                ),
                production_code: t.Optional(t.String({ example: '' })),
                runtime: t.Optional(t.Unknown()),
                season_number: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 6, default: 0 }),
                ),
                show_id: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 59717, default: 0 }),
                ),
                still_path: t.Optional(t.String({ example: '/aOyE420zuFq9zWtEWjIccAiTrzU.jpg' })),
                vote_average: t.Optional(t.Number({ example: 7.4, default: 0 })),
                vote_count: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 5, default: 0 }),
                ),
                order: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0, default: 0 })),
              }),
            ),
          ),
          locked: t.Optional(t.Boolean({ example: true, default: true })),
        }),
      ),
    ),
    id: t.Optional(t.String({ example: '5acf93e60e0a26346d0000ce' })),
    name: t.Optional(t.String({ example: 'Netflix Collections' })),
    network: t.Optional(
      t.Object({
        id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 213, default: 0 })),
        logo_path: t.Optional(t.String({ example: '/wwemzKWzjKYJFfCeiB57q3r4Bcm.png' })),
        name: t.Optional(t.String({ example: 'Netflix' })),
        origin_country: t.Optional(t.String({ example: '' })),
      }),
    ),
    type: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
  }),
  watchProvidersAvailableRegionsQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
  }),
  watchProvidersAvailableRegionsResponse200: t.Object({
    results: t.Optional(
      t.Array(
        t.Object({
          iso_3166_1: t.Optional(t.String({ example: 'AD' })),
          english_name: t.Optional(t.String({ example: 'Andorra' })),
          native_name: t.Optional(t.String({ example: 'Andorra' })),
        }),
      ),
    ),
  }),
  watchProvidersMovieListQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    watch_region: t.Optional(t.String()),
  }),
  watchProvidersMovieListResponse200: t.Object({
    results: t.Optional(
      t.Array(
        t.Object({
          display_priorities: t.Optional(
            t.Object({
              CA: t.Optional(t.Integer({ maximum: 9007199254740991, example: 6, default: 0 })),
              AE: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
              AR: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
              AT: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              AU: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10, default: 0 })),
              BE: t.Optional(t.Integer({ maximum: 9007199254740991, example: 6, default: 0 })),
              BO: t.Optional(t.Integer({ maximum: 9007199254740991, example: 6, default: 0 })),
              BR: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8, default: 0 })),
              BG: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
              CH: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              CL: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
              CO: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              CR: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5, default: 0 })),
              CZ: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
              DE: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              DK: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7, default: 0 })),
              EC: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7, default: 0 })),
              EE: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
              EG: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
              ES: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              FI: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10, default: 0 })),
              FR: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5, default: 0 })),
              GB: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5, default: 0 })),
              GR: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
              GT: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7, default: 0 })),
              HK: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5, default: 0 })),
              HN: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7, default: 0 })),
              HU: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
              ID: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              IE: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              IN: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8, default: 0 })),
              IT: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              JP: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7, default: 0 })),
              LT: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
              LV: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
              MX: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              MY: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              NL: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8, default: 0 })),
              NO: t.Optional(t.Integer({ maximum: 9007199254740991, example: 6, default: 0 })),
              NZ: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              PE: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
              PH: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              PL: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
              PT: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              PY: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7, default: 0 })),
              RU: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
              SA: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
              SE: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8, default: 0 })),
              SG: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5, default: 0 })),
              SK: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
              TH: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              TR: t.Optional(t.Integer({ maximum: 9007199254740991, example: 6, default: 0 })),
              TW: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7, default: 0 })),
              US: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              VE: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              ZA: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
              SI: t.Optional(t.Integer({ maximum: 9007199254740991, example: 31, default: 0 })),
              CV: t.Optional(t.Integer({ maximum: 9007199254740991, example: 13, default: 0 })),
              GH: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17, default: 0 })),
              MU: t.Optional(t.Integer({ maximum: 9007199254740991, example: 15, default: 0 })),
              MZ: t.Optional(t.Integer({ maximum: 9007199254740991, example: 16, default: 0 })),
              UG: t.Optional(t.Integer({ maximum: 9007199254740991, example: 16, default: 0 })),
              IL: t.Optional(t.Integer({ maximum: 9007199254740991, example: 28, default: 0 })),
            }),
          ),
          display_priority: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
          ),
          logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
          provider_name: t.Optional(t.String({ example: 'Apple TV' })),
          provider_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
        }),
      ),
    ),
  }),
  watchProviderTvListQuery: t.Object({
    language: t.Optional(t.String({ default: 'en-US' })),
    watch_region: t.Optional(t.String()),
  }),
  watchProviderTvListResponse200: t.Object({
    results: t.Optional(
      t.Array(
        t.Object({
          display_priorities: t.Optional(
            t.Object({
              CA: t.Optional(t.Integer({ maximum: 9007199254740991, example: 6, default: 0 })),
              AE: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
              AR: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
              AT: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              AU: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10, default: 0 })),
              BE: t.Optional(t.Integer({ maximum: 9007199254740991, example: 6, default: 0 })),
              BO: t.Optional(t.Integer({ maximum: 9007199254740991, example: 6, default: 0 })),
              BR: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8, default: 0 })),
              BG: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
              CH: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              CL: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
              CO: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              CR: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5, default: 0 })),
              CZ: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
              DE: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              DK: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7, default: 0 })),
              EC: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7, default: 0 })),
              EE: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
              EG: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
              ES: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              FI: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10, default: 0 })),
              FR: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5, default: 0 })),
              GB: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5, default: 0 })),
              GR: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
              GT: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7, default: 0 })),
              HK: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5, default: 0 })),
              HN: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7, default: 0 })),
              HU: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
              ID: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              IE: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              IN: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8, default: 0 })),
              IT: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              JP: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7, default: 0 })),
              LT: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
              LV: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
              MX: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              MY: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              NL: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8, default: 0 })),
              NO: t.Optional(t.Integer({ maximum: 9007199254740991, example: 6, default: 0 })),
              NZ: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              PE: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
              PH: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              PL: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
              PT: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              PY: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7, default: 0 })),
              RU: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
              SA: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 0 })),
              SE: t.Optional(t.Integer({ maximum: 9007199254740991, example: 8, default: 0 })),
              SG: t.Optional(t.Integer({ maximum: 9007199254740991, example: 5, default: 0 })),
              SK: t.Optional(t.Integer({ maximum: 9007199254740991, example: 3, default: 0 })),
              TH: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              TR: t.Optional(t.Integer({ maximum: 9007199254740991, example: 6, default: 0 })),
              TW: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7, default: 0 })),
              US: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              VE: t.Optional(t.Integer({ maximum: 9007199254740991, example: 4, default: 0 })),
              ZA: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
              SI: t.Optional(t.Integer({ maximum: 9007199254740991, example: 31, default: 0 })),
              CV: t.Optional(t.Integer({ maximum: 9007199254740991, example: 13, default: 0 })),
              GH: t.Optional(t.Integer({ maximum: 9007199254740991, example: 17, default: 0 })),
              MU: t.Optional(t.Integer({ maximum: 9007199254740991, example: 15, default: 0 })),
              MZ: t.Optional(t.Integer({ maximum: 9007199254740991, example: 16, default: 0 })),
              UG: t.Optional(t.Integer({ maximum: 9007199254740991, example: 16, default: 0 })),
              IL: t.Optional(t.Integer({ maximum: 9007199254740991, example: 28, default: 0 })),
            }),
          ),
          display_priority: t.Optional(
            t.Integer({ maximum: 9007199254740991, example: 2, default: 0 }),
          ),
          logo_path: t.Optional(t.String({ example: '/peURlLlr8jggOwK53fJ5wdQl05y.jpg' })),
          provider_name: t.Optional(t.String({ example: 'Apple TV' })),
          provider_id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2, default: 0 })),
        }),
      ),
    ),
  }),
} as const

export type _3Model = { [k in keyof typeof _3Model]: UnwrapSchema<(typeof _3Model)[k]> }
