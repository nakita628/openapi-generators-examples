export const SuccessfulAnalyzeImageByDomainRequestExample = {
  value: {
    metadata: { format: 'Jpeg', height: 1000, width: 1500 },
    requestId: 'f0027b4b-dc0d-4082-9228-1545ed246b03',
    result: {
      celebrities: [
        {
          confidence: 0.999028444,
          faceRectangle: { height: 248, left: 597, top: 162, width: 248 },
          name: 'Satya Nadella',
        },
      ],
    },
  },
} as const

export const SuccessfulAnalyzeImageRequestExample = {
  value: {
    adult: {
      adultScore: 0.0934349000453949,
      goreScore: 0.012872257380997575,
      isAdultContent: false,
      isGoryContent: false,
      isRacyContent: false,
      racyScore: 0.06861349195241928,
    },
    brands: [
      { confidence: 0.857, name: 'Pepsi', rectangle: { h: 177, w: 161, x: 489, y: 79 } },
      { confidence: 0.893, name: 'Coca-Cola', rectangle: { h: 372, w: 171, x: 216, y: 55 } },
    ],
    categories: [
      { name: 'abstract_', score: 0.00390625 },
      {
        detail: {
          celebrities: [
            {
              confidence: 0.999028444,
              faceRectangle: { height: 248, left: 597, top: 162, width: 248 },
              name: 'Satya Nadella',
            },
          ],
          landmarks: [{ confidence: 0.9978346, name: 'Forbidden City' }],
        },
        name: 'people_',
        score: 0.83984375,
      },
    ],
    color: {
      accentColor: '873B59',
      dominantColorBackground: 'Brown',
      dominantColorForeground: 'Brown',
      dominantColors: ['Brown', 'Black'],
      isBWImg: false,
    },
    description: {
      captions: [{ confidence: 0.48293603002174407, text: 'Satya Nadella sitting on a bench' }],
      tags: ['person', 'man', 'outdoor', 'window', 'glasses'],
    },
    faces: [
      { age: 44, faceRectangle: { height: 250, left: 593, top: 160, width: 250 }, gender: 'Male' },
    ],
    imageType: { clipArtType: 0, lineDrawingType: 0 },
    metadata: { format: 'Jpeg', height: 1000, width: 1500 },
    objects: [
      {
        confidence: 0.9,
        object: 'tree',
        parent: { confidence: 0.95, object: 'plant' },
        rectangle: { h: 50, w: 50, x: 0, y: 0 },
      },
    ],
    requestId: '0dbec5ad-a3d3-4f7e-96b4-dfd57efe967d',
    tags: [
      { confidence: 0.9897908568382263, name: 'person' },
      { confidence: 0.9449388980865479, name: 'man' },
      { confidence: 0.938492476940155, name: 'outdoor' },
      { confidence: 0.8951393961906433, name: 'window' },
      { confidence: 0.7250059783791661, hint: 'mammal', name: 'pangolin' },
    ],
  },
} as const

export const SuccessfulDescribeImageRequestExample = {
  value: {
    description: {
      captions: [
        { confidence: 0.48293603002174407, text: 'Satya Nadella sitting on a bench' },
        { confidence: 0.4003700681542283, text: 'Satya Nadella is sitting on a bench' },
        { confidence: 0.38035155997373377, text: 'Satya Nadella sitting in front of a building' },
      ],
      tags: ['person', 'man', 'outdoor', 'window', 'glasses'],
    },
    metadata: { format: 'Jpeg', height: 1000, width: 1500 },
    requestId: 'ed2de1c6-fb55-4686-b0da-4da6e05d283f',
  },
} as const

export const SuccessfulDetectObjectsRequestExample = {
  value: {
    metadata: { format: 'Jpeg', height: 100, width: 100 },
    objects: [
      {
        confidence: 0.9,
        object: 'tree',
        parent: { confidence: 0.95, object: 'plant' },
        rectangle: { h: 50, w: 50, x: 0, y: 0 },
      },
    ],
    requestId: '1ad0e45e-b7b4-4be3-8042-53be96103337',
  },
} as const

export const SuccessfulGenerateThumbnailRequestExample = { value: '{binary}' } as const

export const SuccessfulGetAreaOfInterestRequestExample = {
  value: {
    areaOfInterest: { h: 951, w: 950, x: 160, y: 0 },
    metadata: { format: 'Jpeg', height: 951, width: 1378 },
    requestId: 'ed2de1c6-fb55-4686-b0da-4da6e05d283f',
  },
} as const

export const SuccessfulListModelsRequestExample = {
  value: {
    models: [
      { categories: ['people_'], name: 'celebrities' },
      { categories: ['building_'], name: 'landmarks' },
    ],
  },
} as const

export const SuccessfulRecognizePrintedTextRequestExample = {
  value: {
    language: 'en',
    orientation: 'Up',
    regions: [
      {
        boundingBox: '462,379,497,258',
        lines: [
          {
            boundingBox: '462,379,497,74',
            words: [
              { boundingBox: '462,379,41,73', text: 'A' },
              { boundingBox: '523,379,153,73', text: 'GOAL' },
              { boundingBox: '694,379,265,74', text: 'WITHOUT' },
            ],
          },
          {
            boundingBox: '565,471,289,74',
            words: [
              { boundingBox: '565,471,41,73', text: 'A' },
              { boundingBox: '626,471,150,73', text: 'PLAN' },
              { boundingBox: '801,472,53,73', text: 'IS' },
            ],
          },
          {
            boundingBox: '519,563,375,74',
            words: [
              { boundingBox: '519,563,149,74', text: 'JUST' },
              { boundingBox: '683,564,41,72', text: 'A' },
              { boundingBox: '741,564,153,73', text: 'WISH' },
            ],
          },
        ],
      },
    ],
    textAngle: -2.0000000000000338,
  },
} as const

export const SuccessfulTagImageRequestExample = {
  value: {
    metadata: { format: 'Jpeg', height: 400, width: 400 },
    requestId: '1ad0e45e-b7b4-4be3-8042-53be96103337',
    tags: [
      { confidence: 0.9999997615814209, name: 'grass' },
      { confidence: 0.9999706745147705, name: 'outdoor' },
      { confidence: 0.9992897510528564, name: 'sky' },
      { confidence: 0.9964632391929626, name: 'building' },
      { confidence: 0.9927980303764343, name: 'house' },
      { confidence: 0.8226802945137024, name: 'lawn' },
      { confidence: 0.6412225365638733, name: 'green' },
      { confidence: 0.31403225660324097, name: 'residential' },
    ],
  },
} as const
