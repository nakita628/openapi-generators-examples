import { t } from 'elysia'

export const ChartAxesSchema = t.Object({
  axisDataTypeId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'Chart.Axes' }),
  ),
  chartsId: t.Optional(t.String({ format: 'uuid', title: 'Chart.Axes' })),
  id: t.Optional(t.String({ format: 'uuid', title: 'Chart.Axes' })),
  ooxmlId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'Chart.Axes' }),
  ),
})

export const SlideGroupElementTypesDetailsSchema = t.Object({
  dateCreated: t.Optional(t.Date({ title: 'Slide.GroupElementTypes.Details' })),
  dateModified: t.Optional(t.Date({ title: 'Slide.GroupElementTypes.Details' })),
  description: t.Optional(
    t.Union([t.String({ title: 'Slide.GroupElementTypes.Details' }), t.Null()]),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Slide.GroupElementTypes.Details' })),
  name: t.Optional(t.Union([t.String({ title: 'Slide.GroupElementTypes.Details' }), t.Null()])),
  typeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.GroupElementTypes.Details',
    }),
  ),
  userCreated: t.Optional(t.String({ format: 'uuid', title: 'Slide.GroupElementTypes.Details' })),
  userModified: t.Optional(t.String({ format: 'uuid', title: 'Slide.GroupElementTypes.Details' })),
})

const SlideSmartArtsDetailsModule = t.Module({
  'Slide.SmartArts.Details': t.Object({
    baseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Slide.SmartArts.Details' }), t.Null()]),
    ),
    changedBaseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Slide.SmartArts.Details' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Slide.SmartArts.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Slide.SmartArts.Details' })),
    graphicsId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Slide.SmartArts.Details' }), t.Null()]),
    ),
    id: t.Optional(t.String({ format: 'uuid', title: 'Slide.SmartArts.Details' })),
    name: t.Optional(t.Union([t.String({ title: 'Slide.SmartArts.Details' }), t.Null()])),
    packageUri: t.Optional(t.Union([t.String({ title: 'Slide.SmartArts.Details' }), t.Null()])),
    parentGraphic: t.Optional(t.Ref('Slide.Graphics.Details')),
    svgBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.SmartArts.Details' }), t.Null()])),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Slide.SmartArts.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Slide.SmartArts.Details' })),
  }),
  'Slide.Groups.Details': t.Object({
    baseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Slide.Groups.Details' }), t.Null()]),
    ),
    changedBaseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Slide.Groups.Details' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Slide.Groups.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Slide.Groups.Details' })),
    groupElement: t.Optional(t.Ref('Slide.GroupElements.Details')),
    groupElementId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Slide.Groups.Details' }), t.Null()]),
    ),
    hidden: t.Optional(t.Boolean({ title: 'Slide.Groups.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Slide.Groups.Details' })),
    name: t.Optional(t.Union([t.String({ title: 'Slide.Groups.Details' }), t.Null()])),
    ooxmlId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.Groups.Details',
      }),
    ),
    packageUri: t.Optional(t.Union([t.String({ title: 'Slide.Groups.Details' }), t.Null()])),
    svgBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.Groups.Details' }), t.Null()])),
    title: t.Optional(t.Union([t.String({ title: 'Slide.Groups.Details' }), t.Null()])),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Slide.Groups.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Slide.Groups.Details' })),
  }),
  'Shared.Pictures.Details': t.Object({
    baseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Shared.Pictures.Details' }), t.Null()]),
    ),
    changedBaseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Shared.Pictures.Details' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Shared.Pictures.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Shared.Pictures.Details' })),
    fileExtension: t.Optional(t.Union([t.String({ title: 'Shared.Pictures.Details' }), t.Null()])),
    graphicsId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.Pictures.Details' }), t.Null()]),
    ),
    id: t.Optional(t.String({ format: 'uuid', title: 'Shared.Pictures.Details' })),
    imageFileBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Shared.Pictures.Details' }), t.Null()]),
    ),
    imageFill: t.Optional(t.Ref('Shared.ImageFills.Details')),
    imageFillsId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.Pictures.Details' }), t.Null()]),
    ),
    name: t.Optional(t.Union([t.String({ title: 'Shared.Pictures.Details' }), t.Null()])),
    packageUri: t.Optional(t.Union([t.String({ title: 'Shared.Pictures.Details' }), t.Null()])),
    parentGraphic: t.Optional(t.Ref('Slide.Graphics.Details')),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Shared.Pictures.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Shared.Pictures.Details' })),
  }),
  'Shared.ImageFills.Details': t.Object({
    compressionState: t.Optional(
      t.Union([t.String({ title: 'Shared.ImageFills.Details' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Shared.ImageFills.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Shared.ImageFills.Details' })),
    dpi: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          title: 'Shared.ImageFills.Details',
        }),
        t.Null(),
      ]),
    ),
    effectsJson: t.Optional(t.Union([t.String({ title: 'Shared.ImageFills.Details' }), t.Null()])),
    fillMap: t.Optional(t.Ref('Shared.FillMap.Details')),
    fillMapId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.ImageFills.Details' }), t.Null()]),
    ),
    id: t.Optional(t.String({ format: 'uuid', title: 'Shared.ImageFills.Details' })),
    picture: t.Optional(t.Ref('Shared.Pictures.Details')),
    rotateWithShape: t.Optional(t.Boolean({ title: 'Shared.ImageFills.Details' })),
    sourceRectangle: t.Optional(
      t.Union([t.String({ title: 'Shared.ImageFills.Details' }), t.Null()]),
    ),
    stretch: t.Optional(t.Boolean({ title: 'Shared.ImageFills.Details' })),
    tile: t.Optional(t.Union([t.String({ title: 'Shared.ImageFills.Details' }), t.Null()])),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Shared.ImageFills.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Shared.ImageFills.Details' })),
  }),
  'Slide.ColorMaps.Details': t.Object({
    accent1: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.ColorMaps.Details',
      }),
    ),
    accent2: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.ColorMaps.Details',
      }),
    ),
    accent3: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.ColorMaps.Details',
      }),
    ),
    accent4: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.ColorMaps.Details',
      }),
    ),
    accent5: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.ColorMaps.Details',
      }),
    ),
    accent6: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.ColorMaps.Details',
      }),
    ),
    background1: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.ColorMaps.Details',
      }),
    ),
    background2: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.ColorMaps.Details',
      }),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Slide.ColorMaps.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Slide.ColorMaps.Details' })),
    followedHyperlink: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.ColorMaps.Details',
      }),
    ),
    hyperlink: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.ColorMaps.Details',
      }),
    ),
    id: t.Optional(t.String({ format: 'uuid', title: 'Slide.ColorMaps.Details' })),
    slideMaster: t.Optional(t.Ref('Slide.SlideMasters.Details')),
    slideMasterId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Slide.ColorMaps.Details' }), t.Null()]),
    ),
    text1: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.ColorMaps.Details',
      }),
    ),
    text2: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.ColorMaps.Details',
      }),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Slide.ColorMaps.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Slide.ColorMaps.Details' })),
  }),
  'Slide.SlideMasters.Details': t.Object({
    colorMap: t.Optional(t.Ref('Slide.ColorMaps.Details')),
    dateCreated: t.Optional(t.Date({ title: 'Slide.SlideMasters.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Slide.SlideMasters.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Slide.SlideMasters.Details' })),
    parentSlide: t.Optional(t.Ref('Slide.Slides.Details')),
    slideId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Slide.SlideMasters.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Slide.SlideMasters.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Slide.SlideMasters.Details' })),
  }),
  'Slide.ShapeTrees.Details': t.Object({
    baseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Slide.ShapeTrees.Details' }), t.Null()]),
    ),
    changedBaseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Slide.ShapeTrees.Details' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Slide.ShapeTrees.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Slide.ShapeTrees.Details' })),
    groupElement: t.Optional(t.Ref('Slide.GroupElements.Details')),
    groupElementId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Slide.ShapeTrees.Details' }), t.Null()]),
    ),
    groupElements: t.Optional(
      t.Union([
        t.Array(t.Ref('Slide.GroupElements.Details'), { title: 'Slide.ShapeTrees.Details' }),
        t.Null(),
      ]),
    ),
    hidden: t.Optional(t.Boolean({ title: 'Slide.ShapeTrees.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Slide.ShapeTrees.Details' })),
    name: t.Optional(t.Union([t.String({ title: 'Slide.ShapeTrees.Details' }), t.Null()])),
    ooxmlId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.ShapeTrees.Details',
      }),
    ),
    packageUri: t.Optional(t.Union([t.String({ title: 'Slide.ShapeTrees.Details' }), t.Null()])),
    slide: t.Optional(t.Ref('Slide.Slides.Details')),
    slideId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Slide.ShapeTrees.Details' }), t.Null()]),
    ),
    svgBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.ShapeTrees.Details' }), t.Null()])),
    title: t.Optional(t.Union([t.String({ title: 'Slide.ShapeTrees.Details' }), t.Null()])),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Slide.ShapeTrees.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Slide.ShapeTrees.Details' })),
  }),
  'Document.Details': t.Object({
    baseElementBlobUrl: t.Optional(t.Union([t.String({ title: 'Document.Details' }), t.Null()])),
    blobLocation: t.Optional(t.Union([t.String({ title: 'Document.Details' }), t.Null()])),
    changedBaseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Document.Details' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Document.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Document.Details' })),
    documentTypeId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Document.Details',
      }),
    ),
    filename: t.Optional(t.Union([t.String({ title: 'Document.Details' }), t.Null()])),
    id: t.Optional(t.String({ format: 'uuid', title: 'Document.Details' })),
    name: t.Optional(t.Union([t.String({ title: 'Document.Details' }), t.Null()])),
    ownerGuid: t.Optional(t.String({ format: 'uuid', title: 'Document.Details' })),
    packageUri: t.Optional(t.Union([t.String({ title: 'Document.Details' }), t.Null()])),
    slides: t.Optional(
      t.Union([t.Array(t.Ref('Slide.Slides.Details'), { title: 'Document.Details' }), t.Null()]),
    ),
    storyId: t.Optional(t.String({ format: 'uuid', title: 'Document.Details' })),
    tableStylesXmlBlobUrl: t.Optional(t.Union([t.String({ title: 'Document.Details' }), t.Null()])),
    title: t.Optional(t.Union([t.String({ title: 'Document.Details' }), t.Null()])),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Document.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Document.Details' })),
  }),
  'Slide.Slides.Details': t.Object({
    baseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Slide.Slides.Details' }), t.Null()]),
    ),
    changedBaseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Slide.Slides.Details' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Slide.Slides.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Slide.Slides.Details' })),
    document: t.Optional(t.Ref('Document.Details')),
    documentId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Slide.Slides.Details' }), t.Null()]),
    ),
    id: t.Optional(t.String({ format: 'uuid', title: 'Slide.Slides.Details' })),
    name: t.Optional(t.Union([t.String({ title: 'Slide.Slides.Details' }), t.Null()])),
    number: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.Slides.Details',
      }),
    ),
    ooxmlId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.Slides.Details',
      }),
    ),
    packageUri: t.Optional(t.Union([t.String({ title: 'Slide.Slides.Details' }), t.Null()])),
    shapeTree: t.Optional(t.Ref('Slide.ShapeTrees.Details')),
    slideDocumentUrl: t.Optional(t.Union([t.String({ title: 'Slide.Slides.Details' }), t.Null()])),
    slideMaster: t.Optional(t.Ref('Slide.SlideMasters.Details')),
    svgBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.Slides.Details' }), t.Null()])),
    theme: t.Optional(t.Ref('Theme.Themes.Details')),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Slide.Slides.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Slide.Slides.Details' })),
  }),
  'Theme.Fonts.Details': t.Object({
    bodyFont: t.Optional(t.Union([t.String({ title: 'Theme.Fonts.Details' }), t.Null()])),
    dateCreated: t.Optional(t.Date({ title: 'Theme.Fonts.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Theme.Fonts.Details' })),
    headingFont: t.Optional(t.Union([t.String({ title: 'Theme.Fonts.Details' }), t.Null()])),
    id: t.Optional(t.String({ format: 'uuid', title: 'Theme.Fonts.Details' })),
    theme: t.Optional(t.Ref('Theme.Themes.Details')),
    themeId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Theme.Fonts.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Theme.Fonts.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Theme.Fonts.Details' })),
  }),
  'Theme.Fills.Details': t.Object({
    dateCreated: t.Optional(t.Date({ title: 'Theme.Fills.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Theme.Fills.Details' })),
    fillMap: t.Optional(t.Ref('Shared.FillMap.Details')),
    id: t.Optional(t.String({ format: 'uuid', title: 'Theme.Fills.Details' })),
    intensityId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Theme.Fills.Details',
      }),
    ),
    theme: t.Optional(t.Ref('Theme.Themes.Details')),
    themeId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Theme.Fills.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Theme.Fills.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Theme.Fills.Details' })),
  }),
  'Theme.EffectMap.Details': t.Object({
    dateCreated: t.Optional(t.Date({ title: 'Theme.EffectMap.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Theme.EffectMap.Details' })),
    effect: t.Optional(t.Ref('Shared.Effects.Details')),
    id: t.Optional(t.String({ format: 'uuid', title: 'Theme.EffectMap.Details' })),
    intensityId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Theme.EffectMap.Details',
      }),
    ),
    theme: t.Optional(t.Ref('Theme.Themes.Details')),
    themeId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Theme.EffectMap.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Theme.EffectMap.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Theme.EffectMap.Details' })),
  }),
  'Theme.CustomColors.Details': t.Object({
    dateCreated: t.Optional(t.Date({ title: 'Theme.CustomColors.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Theme.CustomColors.Details' })),
    hexValue: t.Optional(t.Union([t.String({ title: 'Theme.CustomColors.Details' }), t.Null()])),
    id: t.Optional(t.String({ format: 'uuid', title: 'Theme.CustomColors.Details' })),
    name: t.Optional(t.Union([t.String({ title: 'Theme.CustomColors.Details' }), t.Null()])),
    theme: t.Optional(t.Ref('Theme.Themes.Details')),
    themeId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Theme.CustomColors.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Theme.CustomColors.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Theme.CustomColors.Details' })),
  }),
  'Theme.Colors.Details': t.Object({
    accent1: t.Optional(t.Union([t.String({ title: 'Theme.Colors.Details' }), t.Null()])),
    accent2: t.Optional(t.Union([t.String({ title: 'Theme.Colors.Details' }), t.Null()])),
    accent3: t.Optional(t.Union([t.String({ title: 'Theme.Colors.Details' }), t.Null()])),
    accent4: t.Optional(t.Union([t.String({ title: 'Theme.Colors.Details' }), t.Null()])),
    accent5: t.Optional(t.Union([t.String({ title: 'Theme.Colors.Details' }), t.Null()])),
    accent6: t.Optional(t.Union([t.String({ title: 'Theme.Colors.Details' }), t.Null()])),
    dark1: t.Optional(t.Union([t.String({ title: 'Theme.Colors.Details' }), t.Null()])),
    dark2: t.Optional(t.Union([t.String({ title: 'Theme.Colors.Details' }), t.Null()])),
    dateCreated: t.Optional(t.Date({ title: 'Theme.Colors.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Theme.Colors.Details' })),
    followedHyperlink: t.Optional(t.Union([t.String({ title: 'Theme.Colors.Details' }), t.Null()])),
    hyperlink: t.Optional(t.Union([t.String({ title: 'Theme.Colors.Details' }), t.Null()])),
    id: t.Optional(t.String({ format: 'uuid', title: 'Theme.Colors.Details' })),
    light1: t.Optional(t.Union([t.String({ title: 'Theme.Colors.Details' }), t.Null()])),
    light2: t.Optional(t.Union([t.String({ title: 'Theme.Colors.Details' }), t.Null()])),
    name: t.Optional(t.Union([t.String({ title: 'Theme.Colors.Details' }), t.Null()])),
    theme: t.Optional(t.Ref('Theme.Themes.Details')),
    themeId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Theme.Colors.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Theme.Colors.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Theme.Colors.Details' })),
  }),
  'Theme.BackgroundFills.Details': t.Object({
    dateCreated: t.Optional(t.Date({ title: 'Theme.BackgroundFills.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Theme.BackgroundFills.Details' })),
    fillMap: t.Optional(t.Ref('Shared.FillMap.Details')),
    id: t.Optional(t.String({ format: 'uuid', title: 'Theme.BackgroundFills.Details' })),
    intensityId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Theme.BackgroundFills.Details',
      }),
    ),
    theme: t.Optional(t.Ref('Theme.Themes.Details')),
    themeId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Theme.BackgroundFills.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Theme.BackgroundFills.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Theme.BackgroundFills.Details' })),
  }),
  'Theme.Themes.Details': t.Object({
    backgroundFills: t.Optional(
      t.Union([
        t.Array(t.Ref('Theme.BackgroundFills.Details'), { title: 'Theme.Themes.Details' }),
        t.Null(),
      ]),
    ),
    baseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Theme.Themes.Details' }), t.Null()]),
    ),
    changedBaseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Theme.Themes.Details' }), t.Null()]),
    ),
    colors: t.Optional(t.Ref('Theme.Colors.Details')),
    customColors: t.Optional(
      t.Union([
        t.Array(t.Ref('Theme.CustomColors.Details'), { title: 'Theme.Themes.Details' }),
        t.Null(),
      ]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Theme.Themes.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Theme.Themes.Details' })),
    effectMaps: t.Optional(
      t.Union([
        t.Array(t.Ref('Theme.EffectMap.Details'), { title: 'Theme.Themes.Details' }),
        t.Null(),
      ]),
    ),
    fills: t.Optional(
      t.Union([t.Array(t.Ref('Theme.Fills.Details'), { title: 'Theme.Themes.Details' }), t.Null()]),
    ),
    fonts: t.Optional(t.Ref('Theme.Fonts.Details')),
    id: t.Optional(t.String({ format: 'uuid', title: 'Theme.Themes.Details' })),
    lineMaps: t.Optional(
      t.Union([
        t.Array(t.Ref('Theme.LineMap.Details'), { title: 'Theme.Themes.Details' }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.Union([t.String({ title: 'Theme.Themes.Details' }), t.Null()])),
    packageUri: t.Optional(t.Union([t.String({ title: 'Theme.Themes.Details' }), t.Null()])),
    slide: t.Optional(t.Ref('Slide.Slides.Details')),
    slideId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Theme.Themes.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Theme.Themes.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Theme.Themes.Details' })),
  }),
  'Theme.LineMap.Details': t.Object({
    dateCreated: t.Optional(t.Date({ title: 'Theme.LineMap.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Theme.LineMap.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Theme.LineMap.Details' })),
    intensityId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Theme.LineMap.Details',
      }),
    ),
    line: t.Optional(t.Ref('Shared.Lines.Details')),
    theme: t.Optional(t.Ref('Theme.Themes.Details')),
    themeId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Theme.LineMap.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Theme.LineMap.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Theme.LineMap.Details' })),
  }),
  'Slide.Shapes.Details': t.Object({
    baseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Slide.Shapes.Details' }), t.Null()]),
    ),
    changedBaseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Slide.Shapes.Details' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Slide.Shapes.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Slide.Shapes.Details' })),
    effect: t.Optional(t.Ref('Shared.Effects.Details')),
    fillMap: t.Optional(t.Ref('Shared.FillMap.Details')),
    flipHorizontal: t.Optional(t.Boolean({ title: 'Slide.Shapes.Details' })),
    flipVertical: t.Optional(t.Boolean({ title: 'Slide.Shapes.Details' })),
    freeFormPathXml: t.Optional(t.Union([t.String({ title: 'Slide.Shapes.Details' }), t.Null()])),
    groupElement: t.Optional(t.Ref('Slide.GroupElements.Details')),
    groupElementsId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Slide.Shapes.Details' }), t.Null()]),
    ),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.Shapes.Details',
      }),
    ),
    hidden: t.Optional(t.Boolean({ title: 'Slide.Shapes.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Slide.Shapes.Details' })),
    isThemeEffect: t.Optional(t.Boolean({ title: 'Slide.Shapes.Details' })),
    isThemeFill: t.Optional(t.Boolean({ title: 'Slide.Shapes.Details' })),
    isThemeLine: t.Optional(t.Boolean({ title: 'Slide.Shapes.Details' })),
    line: t.Optional(t.Ref('Shared.Lines.Details')),
    name: t.Optional(t.Union([t.String({ title: 'Slide.Shapes.Details' }), t.Null()])),
    ooxmlId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.Shapes.Details',
      }),
    ),
    packageUri: t.Optional(t.Union([t.String({ title: 'Slide.Shapes.Details' }), t.Null()])),
    presetTypeId: t.Optional(t.Union([t.String({ title: 'Slide.Shapes.Details' }), t.Null()])),
    rotation: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.Shapes.Details',
      }),
    ),
    svgBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.Shapes.Details' }), t.Null()])),
    textContainer: t.Optional(t.Ref('Shared.TextContainer.Details')),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Slide.Shapes.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Slide.Shapes.Details' })),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.Shapes.Details',
      }),
    ),
    xOffset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.Shapes.Details',
      }),
    ),
    yOffset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.Shapes.Details',
      }),
    ),
  }),
  'Shared.Text.Details': t.Object({
    colorSolidFill: t.Optional(t.Ref('Shared.SolidFills.Details')),
    colorSolidFillsId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.Text.Details' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Shared.Text.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Shared.Text.Details' })),
    font: t.Optional(t.Union([t.String({ title: 'Shared.Text.Details' }), t.Null()])),
    fontSize: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          title: 'Shared.Text.Details',
        }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String({ format: 'uuid', title: 'Shared.Text.Details' })),
    isBold: t.Optional(t.Boolean({ title: 'Shared.Text.Details' })),
    isItalic: t.Optional(t.Boolean({ title: 'Shared.Text.Details' })),
    isThemeFont: t.Optional(t.Boolean({ title: 'Shared.Text.Details' })),
    isUnderline: t.Optional(t.Boolean({ title: 'Shared.Text.Details' })),
    paragraph: t.Optional(t.Ref('Shared.Paragraph.Details')),
    paragraphId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.Text.Details' }), t.Null()]),
    ),
    rawText: t.Optional(t.Union([t.String({ title: 'Shared.Text.Details' }), t.Null()])),
    sequence: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Shared.Text.Details',
      }),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Shared.Text.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Shared.Text.Details' })),
  }),
  'Shared.Paragraph.Details': t.Object({
    dateCreated: t.Optional(t.Date({ title: 'Shared.Paragraph.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Shared.Paragraph.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Shared.Paragraph.Details' })),
    number: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Shared.Paragraph.Details',
      }),
    ),
    text: t.Optional(
      t.Union([
        t.Array(t.Ref('Shared.Text.Details'), { title: 'Shared.Paragraph.Details' }),
        t.Null(),
      ]),
    ),
    textContainer: t.Optional(t.Ref('Shared.TextContainer.Details')),
    textContainerId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.Paragraph.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Shared.Paragraph.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Shared.Paragraph.Details' })),
  }),
  'Shared.TextContainer.Details': t.Object({
    axis: t.Optional(t.Ref('Chart.Axes.Details')),
    axisId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.TextContainer.Details' }), t.Null()]),
    ),
    chart: t.Optional(t.Ref('Chart.Charts.Details')),
    chartId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.TextContainer.Details' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Shared.TextContainer.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Shared.TextContainer.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Shared.TextContainer.Details' })),
    outerXml: t.Optional(t.Union([t.String({ title: 'Shared.TextContainer.Details' }), t.Null()])),
    paragraphs: t.Optional(
      t.Union([
        t.Array(t.Ref('Shared.Paragraph.Details'), { title: 'Shared.TextContainer.Details' }),
        t.Null(),
      ]),
    ),
    parentShape: t.Optional(t.Ref('Slide.Shapes.Details')),
    shapeId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.TextContainer.Details' }), t.Null()]),
    ),
    tableCell: t.Optional(t.Ref('Table.Cells.Details')),
    tableCellId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.TextContainer.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Shared.TextContainer.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Shared.TextContainer.Details' })),
  }),
  'Table.Rows.Details': t.Object({
    cells: t.Optional(
      t.Union([t.Array(t.Ref('Table.Cells.Details'), { title: 'Table.Rows.Details' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Table.Rows.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Table.Rows.Details' })),
    height: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Table.Rows.Details' }),
    ),
    id: t.Optional(t.String({ format: 'uuid', title: 'Table.Rows.Details' })),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Table.Rows.Details',
      }),
    ),
    table: t.Optional(t.Ref('Table.Tables.Details')),
    tableId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Table.Rows.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Table.Rows.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Table.Rows.Details' })),
  }),
  'Table.Tables.Details': t.Object({
    baseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Table.Tables.Details' }), t.Null()]),
    ),
    cells: t.Optional(
      t.Union([t.Array(t.Ref('Table.Cells.Details'), { title: 'Table.Tables.Details' }), t.Null()]),
    ),
    changedBaseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Table.Tables.Details' }), t.Null()]),
    ),
    columns: t.Optional(
      t.Union([
        t.Array(t.Ref('Table.Columns.Details'), { title: 'Table.Tables.Details' }),
        t.Null(),
      ]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Table.Tables.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Table.Tables.Details' })),
    hasStylePart: t.Optional(t.Boolean({ title: 'Table.Tables.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Table.Tables.Details' })),
    name: t.Optional(t.Union([t.String({ title: 'Table.Tables.Details' }), t.Null()])),
    packageUri: t.Optional(t.Union([t.String({ title: 'Table.Tables.Details' }), t.Null()])),
    parentGraphic: t.Optional(t.Ref('Slide.Graphics.Details')),
    parentGraphicId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Table.Tables.Details' }), t.Null()]),
    ),
    rows: t.Optional(
      t.Union([t.Array(t.Ref('Table.Rows.Details'), { title: 'Table.Tables.Details' }), t.Null()]),
    ),
    stylePartOuterXml: t.Optional(t.Union([t.String({ title: 'Table.Tables.Details' }), t.Null()])),
    svgBlobUrl: t.Optional(t.Union([t.String({ title: 'Table.Tables.Details' }), t.Null()])),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Table.Tables.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Table.Tables.Details' })),
  }),
  'Table.Columns.Details': t.Object({
    cells: t.Optional(
      t.Union([
        t.Array(t.Ref('Table.Cells.Details'), { title: 'Table.Columns.Details' }),
        t.Null(),
      ]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Table.Columns.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Table.Columns.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Table.Columns.Details' })),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Table.Columns.Details',
      }),
    ),
    table: t.Optional(t.Ref('Table.Tables.Details')),
    tableId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Table.Columns.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Table.Columns.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Table.Columns.Details' })),
    width: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Table.Columns.Details' }),
    ),
  }),
  'Table.Cells.Details': t.Object({
    border: t.Optional(t.Ref('Table.Borders.Details')),
    column: t.Optional(t.Ref('Table.Columns.Details')),
    columnId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Table.Cells.Details' }), t.Null()]),
    ),
    columnSpan: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Table.Cells.Details',
      }),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Table.Cells.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Table.Cells.Details' })),
    fillMap: t.Optional(t.Ref('Shared.FillMap.Details')),
    id: t.Optional(t.String({ format: 'uuid', title: 'Table.Cells.Details' })),
    isMergedHorozontal: t.Optional(t.Boolean({ title: 'Table.Cells.Details' })),
    isMergedVertical: t.Optional(t.Boolean({ title: 'Table.Cells.Details' })),
    row: t.Optional(t.Ref('Table.Rows.Details')),
    rowId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Table.Cells.Details' }), t.Null()]),
    ),
    rowSpan: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Table.Cells.Details',
      }),
    ),
    textContainer: t.Optional(t.Ref('Shared.TextContainer.Details')),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Table.Cells.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Table.Cells.Details' })),
  }),
  'Table.Borders.Details': t.Object({
    bLtoTR: t.Optional(t.Ref('Shared.Lines.Details')),
    bottom: t.Optional(t.Ref('Shared.Lines.Details')),
    cell: t.Optional(t.Ref('Table.Cells.Details')),
    cellId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Table.Borders.Details' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Table.Borders.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Table.Borders.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Table.Borders.Details' })),
    left: t.Optional(t.Ref('Shared.Lines.Details')),
    right: t.Optional(t.Ref('Shared.Lines.Details')),
    tLtoBR: t.Optional(t.Ref('Shared.Lines.Details')),
    top: t.Optional(t.Ref('Shared.Lines.Details')),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Table.Borders.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Table.Borders.Details' })),
  }),
  'Shared.Lines.Details': t.Object({
    bLtoTRBorder: t.Optional(t.Ref('Table.Borders.Details')),
    bLtoTRBorderId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.Lines.Details' }), t.Null()]),
    ),
    bottomBorder: t.Optional(t.Ref('Table.Borders.Details')),
    bottomBorderId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.Lines.Details' }), t.Null()]),
    ),
    connectorId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.Lines.Details' }), t.Null()]),
    ),
    dashTypeId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Shared.Lines.Details',
      }),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Shared.Lines.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Shared.Lines.Details' })),
    headEndHeightId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Shared.Lines.Details',
      }),
    ),
    headEndTypeId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Shared.Lines.Details',
      }),
    ),
    headEndWidthId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Shared.Lines.Details',
      }),
    ),
    id: t.Optional(t.String({ format: 'uuid', title: 'Shared.Lines.Details' })),
    leftBorder: t.Optional(t.Ref('Table.Borders.Details')),
    leftBorderId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.Lines.Details' }), t.Null()]),
    ),
    lineColorSolidFill: t.Optional(t.Ref('Shared.SolidFills.Details')),
    lineMap: t.Optional(t.Ref('Theme.LineMap.Details')),
    lineMapId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.Lines.Details' }), t.Null()]),
    ),
    parentConnector: t.Optional(t.Ref('Slide.Connector.Details')),
    parentShape: t.Optional(t.Ref('Slide.Shapes.Details')),
    rightBorder: t.Optional(t.Ref('Table.Borders.Details')),
    rightBorderId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.Lines.Details' }), t.Null()]),
    ),
    shapeId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.Lines.Details' }), t.Null()]),
    ),
    tLtoBRBorder: t.Optional(t.Ref('Table.Borders.Details')),
    tLtoBRBorderId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.Lines.Details' }), t.Null()]),
    ),
    tailEndHeightId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Shared.Lines.Details',
      }),
    ),
    tailEndTypeId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Shared.Lines.Details',
      }),
    ),
    tailEndWidthId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Shared.Lines.Details',
      }),
    ),
    topBorder: t.Optional(t.Ref('Table.Borders.Details')),
    topBorderId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.Lines.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Shared.Lines.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Shared.Lines.Details' })),
    weight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Shared.Lines.Details',
      }),
    ),
  }),
  'Shared.ColorTransformationAttributes.Details': t.Object({
    colorTransformation: t.Optional(t.Ref('Shared.ColorTransformations.Details')),
    colorTransformationsId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', title: 'Shared.ColorTransformationAttributes.Details' }),
        t.Null(),
      ]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Shared.ColorTransformationAttributes.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Shared.ColorTransformationAttributes.Details' })),
    id: t.Optional(
      t.String({ format: 'uuid', title: 'Shared.ColorTransformationAttributes.Details' }),
    ),
    name: t.Optional(
      t.Union([t.String({ title: 'Shared.ColorTransformationAttributes.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(
      t.String({ format: 'uuid', title: 'Shared.ColorTransformationAttributes.Details' }),
    ),
    userModified: t.Optional(
      t.String({ format: 'uuid', title: 'Shared.ColorTransformationAttributes.Details' }),
    ),
    value: t.Optional(
      t.Union([t.String({ title: 'Shared.ColorTransformationAttributes.Details' }), t.Null()]),
    ),
  }),
  'Shared.ColorTransformations.Details': t.Object({
    colorTransformationAttributes: t.Optional(
      t.Union([
        t.Array(t.Ref('Shared.ColorTransformationAttributes.Details'), {
          title: 'Shared.ColorTransformations.Details',
        }),
        t.Null(),
      ]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Shared.ColorTransformations.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Shared.ColorTransformations.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Shared.ColorTransformations.Details' })),
    name: t.Optional(
      t.Union([t.String({ title: 'Shared.ColorTransformations.Details' }), t.Null()]),
    ),
    parentSolidFill: t.Optional(t.Ref('Shared.SolidFills.Details')),
    solidFillsId: t.Optional(
      t.Union([
        t.String({ format: 'uuid', title: 'Shared.ColorTransformations.Details' }),
        t.Null(),
      ]),
    ),
    userCreated: t.Optional(
      t.String({ format: 'uuid', title: 'Shared.ColorTransformations.Details' }),
    ),
    userModified: t.Optional(
      t.String({ format: 'uuid', title: 'Shared.ColorTransformations.Details' }),
    ),
  }),
  'Shared.SolidFills.Details': t.Object({
    colorTransformations: t.Optional(t.Ref('Shared.ColorTransformations.Details')),
    colorTypeId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          title: 'Shared.SolidFills.Details',
        }),
        t.Null(),
      ]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Shared.SolidFills.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Shared.SolidFills.Details' })),
    fillMapId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.SolidFills.Details' }), t.Null()]),
    ),
    hexValue: t.Optional(t.Union([t.String({ title: 'Shared.SolidFills.Details' }), t.Null()])),
    id: t.Optional(t.String({ format: 'uuid', title: 'Shared.SolidFills.Details' })),
    isUserColor: t.Optional(t.Boolean({ title: 'Shared.SolidFills.Details' })),
    parentFillMap: t.Optional(t.Ref('Shared.FillMap.Details')),
    parentGradientStop: t.Optional(t.Ref('Shared.GradientStops.Details')),
    parentGradientStopId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.SolidFills.Details' }), t.Null()]),
    ),
    parentLine: t.Optional(t.Ref('Shared.Lines.Details')),
    parentLineId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.SolidFills.Details' }), t.Null()]),
    ),
    parentText: t.Optional(t.Ref('Shared.Text.Details')),
    parentTextId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.SolidFills.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Shared.SolidFills.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Shared.SolidFills.Details' })),
  }),
  'Shared.GradientStops.Details': t.Object({
    dateCreated: t.Optional(t.Date({ title: 'Shared.GradientStops.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Shared.GradientStops.Details' })),
    gradientFill: t.Optional(t.Ref('Shared.GradientFills.Details')),
    gradientFillsId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.GradientStops.Details' }), t.Null()]),
    ),
    id: t.Optional(t.String({ format: 'uuid', title: 'Shared.GradientStops.Details' })),
    position: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Shared.GradientStops.Details',
      }),
    ),
    solidFill: t.Optional(t.Ref('Shared.SolidFills.Details')),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Shared.GradientStops.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Shared.GradientStops.Details' })),
  }),
  'Shared.GradientFills.Details': t.Object({
    angle: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          title: 'Shared.GradientFills.Details',
        }),
        t.Null(),
      ]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Shared.GradientFills.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Shared.GradientFills.Details' })),
    fillMap: t.Optional(t.Ref('Shared.FillMap.Details')),
    fillMapId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.GradientFills.Details' }), t.Null()]),
    ),
    gradientStops: t.Optional(
      t.Union([
        t.Array(t.Ref('Shared.GradientStops.Details'), { title: 'Shared.GradientFills.Details' }),
        t.Null(),
      ]),
    ),
    id: t.Optional(t.String({ format: 'uuid', title: 'Shared.GradientFills.Details' })),
    isPath: t.Optional(t.Boolean({ title: 'Shared.GradientFills.Details' })),
    pathType: t.Optional(t.Union([t.String({ title: 'Shared.GradientFills.Details' }), t.Null()])),
    rotateWithShape: t.Optional(t.Boolean({ title: 'Shared.GradientFills.Details' })),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Shared.GradientFills.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Shared.GradientFills.Details' })),
  }),
  'Shared.FillMap.Details': t.Object({
    connector: t.Optional(t.Ref('Slide.Connector.Details')),
    connectorId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.FillMap.Details' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Shared.FillMap.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Shared.FillMap.Details' })),
    effectAttribute: t.Optional(t.Ref('Shared.EffectAttributes.Details')),
    effectAttributeId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.FillMap.Details' }), t.Null()]),
    ),
    fillTypeId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Shared.FillMap.Details',
      }),
    ),
    gradientFill: t.Optional(t.Ref('Shared.GradientFills.Details')),
    id: t.Optional(t.String({ format: 'uuid', title: 'Shared.FillMap.Details' })),
    imageFill: t.Optional(t.Ref('Shared.ImageFills.Details')),
    shape: t.Optional(t.Ref('Slide.Shapes.Details')),
    shapeId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.FillMap.Details' }), t.Null()]),
    ),
    solidFill: t.Optional(t.Ref('Shared.SolidFills.Details')),
    tableCell: t.Optional(t.Ref('Table.Cells.Details')),
    tableCellId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.FillMap.Details' }), t.Null()]),
    ),
    themeBackgroundFill: t.Optional(t.Ref('Theme.BackgroundFills.Details')),
    themeBackgroundFillId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.FillMap.Details' }), t.Null()]),
    ),
    themeFill: t.Optional(t.Ref('Theme.Fills.Details')),
    themeFillId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.FillMap.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Shared.FillMap.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Shared.FillMap.Details' })),
  }),
  'Shared.EffectAttributes.Details': t.Object({
    attributesJson: t.Optional(
      t.Union([t.String({ title: 'Shared.EffectAttributes.Details' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Shared.EffectAttributes.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Shared.EffectAttributes.Details' })),
    effect: t.Optional(t.Ref('Shared.Effects.Details')),
    effectId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.EffectAttributes.Details' }), t.Null()]),
    ),
    effectTypeId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Shared.EffectAttributes.Details',
      }),
    ),
    fillMap: t.Optional(t.Ref('Shared.FillMap.Details')),
    id: t.Optional(t.String({ format: 'uuid', title: 'Shared.EffectAttributes.Details' })),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Shared.EffectAttributes.Details' })),
    userModified: t.Optional(
      t.String({ format: 'uuid', title: 'Shared.EffectAttributes.Details' }),
    ),
  }),
  'Shared.Effects.Details': t.Object({
    connectorId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.Effects.Details' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Shared.Effects.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Shared.Effects.Details' })),
    effectAttributes: t.Optional(
      t.Union([
        t.Array(t.Ref('Shared.EffectAttributes.Details'), { title: 'Shared.Effects.Details' }),
        t.Null(),
      ]),
    ),
    effectMap: t.Optional(t.Ref('Theme.EffectMap.Details')),
    effectMapId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.Effects.Details' }), t.Null()]),
    ),
    id: t.Optional(t.String({ format: 'uuid', title: 'Shared.Effects.Details' })),
    name: t.Optional(t.Union([t.String({ title: 'Shared.Effects.Details' }), t.Null()])),
    parentConnector: t.Optional(t.Ref('Slide.Connector.Details')),
    parentShape: t.Optional(t.Ref('Slide.Shapes.Details')),
    shapeId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Shared.Effects.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Shared.Effects.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Shared.Effects.Details' })),
  }),
  'Slide.Connector.Details': t.Object({
    baseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Slide.Connector.Details' }), t.Null()]),
    ),
    changedBaseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Slide.Connector.Details' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Slide.Connector.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Slide.Connector.Details' })),
    effect: t.Optional(t.Ref('Shared.Effects.Details')),
    endConnectionIdx: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.Connector.Details',
      }),
    ),
    endConnectionShape: t.Optional(t.Ref('Slide.Shapes.Details')),
    endConnectionShapeId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Slide.Connector.Details' }), t.Null()]),
    ),
    fillMap: t.Optional(t.Ref('Shared.FillMap.Details')),
    flipHorizontal: t.Optional(t.Boolean({ title: 'Slide.Connector.Details' })),
    flipVertical: t.Optional(t.Boolean({ title: 'Slide.Connector.Details' })),
    freeFormPathXml: t.Optional(
      t.Union([t.String({ title: 'Slide.Connector.Details' }), t.Null()]),
    ),
    groupElement: t.Optional(t.Ref('Slide.GroupElements.Details')),
    groupElementsId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Slide.Connector.Details' }), t.Null()]),
    ),
    hidden: t.Optional(t.Boolean({ title: 'Slide.Connector.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Slide.Connector.Details' })),
    isThemeEffect: t.Optional(t.Boolean({ title: 'Slide.Connector.Details' })),
    isThemeFill: t.Optional(t.Boolean({ title: 'Slide.Connector.Details' })),
    isThemeLine: t.Optional(t.Boolean({ title: 'Slide.Connector.Details' })),
    line: t.Optional(t.Ref('Shared.Lines.Details')),
    name: t.Optional(t.Union([t.String({ title: 'Slide.Connector.Details' }), t.Null()])),
    ooxmlId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.Connector.Details',
      }),
    ),
    packageUri: t.Optional(t.Union([t.String({ title: 'Slide.Connector.Details' }), t.Null()])),
    presetTypeId: t.Optional(t.Union([t.String({ title: 'Slide.Connector.Details' }), t.Null()])),
    rotation: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.Connector.Details',
      }),
    ),
    startConnectionIdx: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.Connector.Details',
      }),
    ),
    startConnectionShape: t.Optional(t.Ref('Slide.Shapes.Details')),
    startConnectionShapeId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Slide.Connector.Details' }), t.Null()]),
    ),
    svgBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.Connector.Details' }), t.Null()])),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Slide.Connector.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Slide.Connector.Details' })),
  }),
  'Slide.GroupElements.Details': t.Object({
    childGroupElements: t.Optional(
      t.Union([
        t.Array(t.Ref('Slide.GroupElements.Details'), { title: 'Slide.GroupElements.Details' }),
        t.Null(),
      ]),
    ),
    connector: t.Optional(t.Ref('Slide.Connector.Details')),
    dateCreated: t.Optional(t.Date({ title: 'Slide.GroupElements.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Slide.GroupElements.Details' })),
    graphic: t.Optional(t.Ref('Slide.Graphics.Details')),
    group: t.Optional(t.Ref('Slide.Groups.Details')),
    groupElementTypeId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Slide.GroupElements.Details',
      }),
    ),
    groupElementTypePk: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Slide.GroupElements.Details' }), t.Null()]),
    ),
    id: t.Optional(t.String({ format: 'uuid', title: 'Slide.GroupElements.Details' })),
    parentGroupElement: t.Optional(t.Ref('Slide.GroupElements.Details')),
    parentGroupElementId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Slide.GroupElements.Details' }), t.Null()]),
    ),
    shape: t.Optional(t.Ref('Slide.Shapes.Details')),
    shapeTree: t.Optional(t.Ref('Slide.ShapeTrees.Details')),
    shapeTreeId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Slide.GroupElements.Details' }), t.Null()]),
    ),
    typeInfo: t.Optional(SlideGroupElementTypesDetailsSchema),
    ultimateParentShapeTreeId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Slide.GroupElements.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Slide.GroupElements.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Slide.GroupElements.Details' })),
  }),
  'Slide.Graphics.Details': t.Object(
    {
      chart: t.Optional(t.Ref('Chart.Charts.Details')),
      dateCreated: t.Optional(t.Date({ title: 'Slide.Graphics.Details' })),
      dateModified: t.Optional(t.Date({ title: 'Slide.Graphics.Details' })),
      graphicTypeId: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          title: 'Slide.Graphics.Details',
        }),
      ),
      groupElement: t.Optional(t.Ref('Slide.GroupElements.Details')),
      groupElementsId: t.Optional(
        t.Union([
          t.String({
            format: 'uuid',
            title: 'Slide.Graphics.Details',
            description: 'Foreign key to the GroupElements object',
          }),
          t.Null(),
        ]),
      ),
      height: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          title: 'Slide.Graphics.Details',
        }),
      ),
      id: t.Optional(t.String({ format: 'uuid', title: 'Slide.Graphics.Details' })),
      name: t.Optional(t.Union([t.String({ title: 'Slide.Graphics.Details' }), t.Null()])),
      ooxmlId: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          title: 'Slide.Graphics.Details',
        }),
      ),
      picture: t.Optional(t.Ref('Shared.Pictures.Details')),
      smartArt: t.Optional(t.Ref('Slide.SmartArts.Details')),
      table: t.Optional(t.Ref('Table.Tables.Details')),
      userCreated: t.Optional(t.String({ format: 'uuid', title: 'Slide.Graphics.Details' })),
      userModified: t.Optional(t.String({ format: 'uuid', title: 'Slide.Graphics.Details' })),
      width: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          title: 'Slide.Graphics.Details',
        }),
      ),
      xOffset: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          title: 'Slide.Graphics.Details',
        }),
      ),
      yOffset: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          title: 'Slide.Graphics.Details',
        }),
      ),
    },
    {
      description:
        'The graphics class provides a bridge between the Slides and \r\nlower level models including Charts, Tables, Pictures, and SmartArts',
    },
  ),
  'Chart.RowCollections.Details': t.Object({
    axis: t.Optional(t.Ref('Chart.Axes.Details')),
    axisId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Chart.RowCollections.Details' }), t.Null()]),
    ),
    chartData: t.Optional(t.Ref('Chart.ChartData.Details')),
    chartDataId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Chart.RowCollections.Details' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Chart.RowCollections.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Chart.RowCollections.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Chart.RowCollections.Details' })),
    nameFormatType: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Chart.RowCollections.Details',
      }),
    ),
    rows: t.Optional(
      t.Union([
        t.Array(t.Ref('Chart.Rows.Details'), { title: 'Chart.RowCollections.Details' }),
        t.Null(),
      ]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Chart.RowCollections.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Chart.RowCollections.Details' })),
  }),
  'Chart.Rows.Details': t.Object({
    dateCreated: t.Optional(t.Date({ title: 'Chart.Rows.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Chart.Rows.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Chart.Rows.Details' })),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Chart.Rows.Details',
      }),
    ),
    name: t.Optional(t.Union([t.String({ title: 'Chart.Rows.Details' }), t.Null()])),
    rowNameCollection: t.Optional(t.Ref('Chart.RowCollections.Details')),
    rowNameCollectionId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Chart.Rows.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Chart.Rows.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Chart.Rows.Details' })),
  }),
  'Chart.DataPoints.Details': t.Object({
    chartData: t.Optional(t.Ref('Chart.ChartData.Details')),
    chartDataId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Chart.DataPoints.Details' }), t.Null()]),
    ),
    column: t.Optional(t.Ref('Chart.Columns.Details')),
    columnId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Chart.DataPoints.Details' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Chart.DataPoints.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Chart.DataPoints.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Chart.DataPoints.Details' })),
    row: t.Optional(t.Ref('Chart.Rows.Details')),
    rowId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Chart.DataPoints.Details' }), t.Null()]),
    ),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Chart.DataPoints.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Chart.DataPoints.Details' })),
    value: t.Optional(t.Number({ format: 'double', title: 'Chart.DataPoints.Details' })),
  }),
  'Chart.Columns.Details': t.Object({
    axis: t.Optional(t.Ref('Chart.Axes.Details')),
    axisId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Chart.Columns.Details' }), t.Null()]),
    ),
    columnCollection: t.Optional(t.Ref('Chart.ColumnCollections.Details')),
    columnCollectionId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Chart.Columns.Details' }), t.Null()]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Chart.Columns.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Chart.Columns.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Chart.Columns.Details' })),
    index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Chart.Columns.Details',
      }),
    ),
    name: t.Optional(t.Union([t.String({ title: 'Chart.Columns.Details' }), t.Null()])),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Chart.Columns.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Chart.Columns.Details' })),
  }),
  'Chart.ColumnCollections.Details': t.Object({
    chartData: t.Optional(t.Ref('Chart.ChartData.Details')),
    chartDataId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Chart.ColumnCollections.Details' }), t.Null()]),
    ),
    columns: t.Optional(
      t.Union([
        t.Array(t.Ref('Chart.Columns.Details'), { title: 'Chart.ColumnCollections.Details' }),
        t.Null(),
      ]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Chart.ColumnCollections.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Chart.ColumnCollections.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Chart.ColumnCollections.Details' })),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Chart.ColumnCollections.Details' })),
    userModified: t.Optional(
      t.String({ format: 'uuid', title: 'Chart.ColumnCollections.Details' }),
    ),
  }),
  'Chart.ChartData.Details': t.Object({
    chart: t.Optional(t.Ref('Chart.Charts.Details')),
    chartId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Chart.ChartData.Details' }), t.Null()]),
    ),
    columnCollection: t.Optional(t.Ref('Chart.ColumnCollections.Details')),
    dataPoints: t.Optional(
      t.Union([
        t.Array(t.Ref('Chart.DataPoints.Details'), { title: 'Chart.ChartData.Details' }),
        t.Null(),
      ]),
    ),
    dateCreated: t.Optional(t.Date({ title: 'Chart.ChartData.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Chart.ChartData.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Chart.ChartData.Details' })),
    rowCollection: t.Optional(t.Ref('Chart.RowCollections.Details')),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Chart.ChartData.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Chart.ChartData.Details' })),
  }),
  'Chart.Charts.Details': t.Object({
    axes: t.Optional(
      t.Union([t.Array(t.Ref('Chart.Axes.Details'), { title: 'Chart.Charts.Details' }), t.Null()]),
    ),
    baseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Chart.Charts.Details' }), t.Null()]),
    ),
    changedBaseElementBlobUrl: t.Optional(
      t.Union([t.String({ title: 'Chart.Charts.Details' }), t.Null()]),
    ),
    chartData: t.Optional(t.Ref('Chart.ChartData.Details')),
    dateCreated: t.Optional(t.Date({ title: 'Chart.Charts.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Chart.Charts.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Chart.Charts.Details' })),
    name: t.Optional(t.Union([t.String({ title: 'Chart.Charts.Details' }), t.Null()])),
    packageUri: t.Optional(t.Union([t.String({ title: 'Chart.Charts.Details' }), t.Null()])),
    parentGraphic: t.Optional(t.Ref('Slide.Graphics.Details')),
    parentGraphicId: t.Optional(
      t.Union([t.String({ format: 'uuid', title: 'Chart.Charts.Details' }), t.Null()]),
    ),
    svgBlobUrl: t.Optional(t.Union([t.String({ title: 'Chart.Charts.Details' }), t.Null()])),
    titleTextContainer: t.Optional(t.Ref('Shared.TextContainer.Details')),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Chart.Charts.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Chart.Charts.Details' })),
  }),
  'Chart.Axes.Details': t.Object({
    axisDataTypeId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Chart.Axes.Details',
      }),
    ),
    chart: t.Optional(t.Ref('Chart.Charts.Details')),
    chartsId: t.Optional(t.String({ format: 'uuid', title: 'Chart.Axes.Details' })),
    dateCreated: t.Optional(t.Date({ title: 'Chart.Axes.Details' })),
    dateModified: t.Optional(t.Date({ title: 'Chart.Axes.Details' })),
    id: t.Optional(t.String({ format: 'uuid', title: 'Chart.Axes.Details' })),
    ooxmlId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Chart.Axes.Details',
      }),
    ),
    titleTextContainer: t.Optional(t.Ref('Shared.TextContainer.Details')),
    userCreated: t.Optional(t.String({ format: 'uuid', title: 'Chart.Axes.Details' })),
    userModified: t.Optional(t.String({ format: 'uuid', title: 'Chart.Axes.Details' })),
  }),
})

export const SlideSmartArtsDetailsSchema =
  SlideSmartArtsDetailsModule.Import('Slide.SmartArts.Details')

export const SlideGroupsDetailsSchema = SlideSmartArtsDetailsModule.Import('Slide.Groups.Details')

export const SharedPicturesDetailsSchema =
  SlideSmartArtsDetailsModule.Import('Shared.Pictures.Details')

export const SharedImageFillsDetailsSchema = SlideSmartArtsDetailsModule.Import(
  'Shared.ImageFills.Details',
)

export const SlideColorMapsDetailsSchema =
  SlideSmartArtsDetailsModule.Import('Slide.ColorMaps.Details')

export const SlideSlideMastersDetailsSchema = SlideSmartArtsDetailsModule.Import(
  'Slide.SlideMasters.Details',
)

export const SlideShapeTreesDetailsSchema = SlideSmartArtsDetailsModule.Import(
  'Slide.ShapeTrees.Details',
)

export const DocumentDetailsSchema = SlideSmartArtsDetailsModule.Import('Document.Details')

export const SlideSlidesDetailsSchema = SlideSmartArtsDetailsModule.Import('Slide.Slides.Details')

export const ThemeFontsDetailsSchema = SlideSmartArtsDetailsModule.Import('Theme.Fonts.Details')

export const ThemeFillsDetailsSchema = SlideSmartArtsDetailsModule.Import('Theme.Fills.Details')

export const ThemeEffectMapDetailsSchema =
  SlideSmartArtsDetailsModule.Import('Theme.EffectMap.Details')

export const ThemeCustomColorsDetailsSchema = SlideSmartArtsDetailsModule.Import(
  'Theme.CustomColors.Details',
)

export const ThemeColorsDetailsSchema = SlideSmartArtsDetailsModule.Import('Theme.Colors.Details')

export const ThemeBackgroundFillsDetailsSchema = SlideSmartArtsDetailsModule.Import(
  'Theme.BackgroundFills.Details',
)

export const ThemeThemesDetailsSchema = SlideSmartArtsDetailsModule.Import('Theme.Themes.Details')

export const ThemeLineMapDetailsSchema = SlideSmartArtsDetailsModule.Import('Theme.LineMap.Details')

export const SlideShapesDetailsSchema = SlideSmartArtsDetailsModule.Import('Slide.Shapes.Details')

export const SharedTextDetailsSchema = SlideSmartArtsDetailsModule.Import('Shared.Text.Details')

export const SharedParagraphDetailsSchema = SlideSmartArtsDetailsModule.Import(
  'Shared.Paragraph.Details',
)

export const SharedTextContainerDetailsSchema = SlideSmartArtsDetailsModule.Import(
  'Shared.TextContainer.Details',
)

export const TableRowsDetailsSchema = SlideSmartArtsDetailsModule.Import('Table.Rows.Details')

export const TableTablesDetailsSchema = SlideSmartArtsDetailsModule.Import('Table.Tables.Details')

export const TableColumnsDetailsSchema = SlideSmartArtsDetailsModule.Import('Table.Columns.Details')

export const TableCellsDetailsSchema = SlideSmartArtsDetailsModule.Import('Table.Cells.Details')

export const TableBordersDetailsSchema = SlideSmartArtsDetailsModule.Import('Table.Borders.Details')

export const SharedLinesDetailsSchema = SlideSmartArtsDetailsModule.Import('Shared.Lines.Details')

export const SharedColorTransformationAttributesDetailsSchema = SlideSmartArtsDetailsModule.Import(
  'Shared.ColorTransformationAttributes.Details',
)

export const SharedColorTransformationsDetailsSchema = SlideSmartArtsDetailsModule.Import(
  'Shared.ColorTransformations.Details',
)

export const SharedSolidFillsDetailsSchema = SlideSmartArtsDetailsModule.Import(
  'Shared.SolidFills.Details',
)

export const SharedGradientStopsDetailsSchema = SlideSmartArtsDetailsModule.Import(
  'Shared.GradientStops.Details',
)

export const SharedGradientFillsDetailsSchema = SlideSmartArtsDetailsModule.Import(
  'Shared.GradientFills.Details',
)

export const SharedFillMapDetailsSchema =
  SlideSmartArtsDetailsModule.Import('Shared.FillMap.Details')

export const SharedEffectAttributesDetailsSchema = SlideSmartArtsDetailsModule.Import(
  'Shared.EffectAttributes.Details',
)

export const SharedEffectsDetailsSchema =
  SlideSmartArtsDetailsModule.Import('Shared.Effects.Details')

export const SlideConnectorDetailsSchema =
  SlideSmartArtsDetailsModule.Import('Slide.Connector.Details')

export const SlideGroupElementsDetailsSchema = SlideSmartArtsDetailsModule.Import(
  'Slide.GroupElements.Details',
)

export const SlideGraphicsDetailsSchema =
  SlideSmartArtsDetailsModule.Import('Slide.Graphics.Details')

export const ChartRowCollectionsDetailsSchema = SlideSmartArtsDetailsModule.Import(
  'Chart.RowCollections.Details',
)

export const ChartRowsDetailsSchema = SlideSmartArtsDetailsModule.Import('Chart.Rows.Details')

export const ChartDataPointsDetailsSchema = SlideSmartArtsDetailsModule.Import(
  'Chart.DataPoints.Details',
)

export const ChartColumnsDetailsSchema = SlideSmartArtsDetailsModule.Import('Chart.Columns.Details')

export const ChartColumnCollectionsDetailsSchema = SlideSmartArtsDetailsModule.Import(
  'Chart.ColumnCollections.Details',
)

export const ChartChartDataDetailsSchema =
  SlideSmartArtsDetailsModule.Import('Chart.ChartData.Details')

export const ChartChartsDetailsSchema = SlideSmartArtsDetailsModule.Import('Chart.Charts.Details')

export const ChartAxesDetailsSchema = SlideSmartArtsDetailsModule.Import('Chart.Axes.Details')

export const ChartAxisDataTypesSchema = t.Object({
  description: t.Optional(t.Union([t.String({ title: 'Chart.AxisDataTypes' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Chart.AxisDataTypes' })),
  name: t.Optional(t.Union([t.String({ title: 'Chart.AxisDataTypes' }), t.Null()])),
  ooxmlName: t.Optional(t.Union([t.String({ title: 'Chart.AxisDataTypes' }), t.Null()])),
  typeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Chart.AxisDataTypes',
    }),
  ),
})

export const ChartChartDataSchema = t.Object({
  chartId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Chart.ChartData' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Chart.ChartData' })),
})

export const ChartChartDataDTOSchema = t.Object({
  categoryNames: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  chartId: t.Optional(t.String({ format: 'uuid' })),
  dataPoints: t.Optional(t.Union([t.Array(t.Array(t.Number({ format: 'double' }))), t.Null()])),
  seriesNames: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
})

export const ChartChartsSchema = t.Object({
  baseElementBlobUrl: t.Optional(t.Union([t.String({ title: 'Chart.Charts' }), t.Null()])),
  changedBaseElementBlobUrl: t.Optional(t.Union([t.String({ title: 'Chart.Charts' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Chart.Charts' })),
  name: t.Optional(t.Union([t.String({ title: 'Chart.Charts' }), t.Null()])),
  packageUri: t.Optional(t.Union([t.String({ title: 'Chart.Charts' }), t.Null()])),
  parentGraphicId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Chart.Charts' }), t.Null()]),
  ),
  svgBlobUrl: t.Optional(t.Union([t.String({ title: 'Chart.Charts' }), t.Null()])),
})

export const ChartColumnCollectionsSchema = t.Object({
  chartDataId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Chart.ColumnCollections' }), t.Null()]),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Chart.ColumnCollections' })),
})

export const ChartColumnsSchema = t.Object({
  axisId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Chart.Columns' }), t.Null()])),
  columnCollectionId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Chart.Columns' }), t.Null()]),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Chart.Columns' })),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Chart.Columns',
    }),
  ),
  name: t.Optional(t.Union([t.String({ title: 'Chart.Columns' }), t.Null()])),
})

export const ChartDataPointsSchema = t.Object({
  chartDataId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Chart.DataPoints' }), t.Null()]),
  ),
  columnId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Chart.DataPoints' }), t.Null()]),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Chart.DataPoints' })),
  rowId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Chart.DataPoints' }), t.Null()])),
  value: t.Optional(t.Number({ format: 'double', title: 'Chart.DataPoints' })),
})

export const ChartPlotTypeSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', title: 'Chart.PlotType' })),
  plotQualifedAssy: t.Optional(t.Union([t.String({ title: 'Chart.PlotType' }), t.Null()])),
  plotTypeName: t.Optional(t.Union([t.String({ title: 'Chart.PlotType' }), t.Null()])),
  rowColTypeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Chart.PlotType',
    }),
  ),
  typeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Chart.PlotType',
    }),
  ),
})

export const ChartRowColSchema = t.Object({
  colName: t.Optional(t.Union([t.String({ title: 'Chart.RowCol' }), t.Null()])),
  colQualifiedAssy: t.Optional(t.Union([t.String({ title: 'Chart.RowCol' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Chart.RowCol' })),
  rowName: t.Optional(t.Union([t.String({ title: 'Chart.RowCol' }), t.Null()])),
  rowQualifedAssy: t.Optional(t.Union([t.String({ title: 'Chart.RowCol' }), t.Null()])),
  typeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Chart.RowCol',
    }),
  ),
})

export const ChartRowCollectionsSchema = t.Object({
  axisId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Chart.RowCollections' }), t.Null()]),
  ),
  chartDataId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Chart.RowCollections' }), t.Null()]),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Chart.RowCollections' })),
  nameFormatType: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Chart.RowCollections',
    }),
  ),
})

export const ChartRowNameFormatTypesSchema = t.Object({
  formatCode: t.Optional(t.Union([t.String({ title: 'Chart.RowNameFormatTypes' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Chart.RowNameFormatTypes' })),
  powerToolsId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Chart.RowNameFormatTypes',
    }),
  ),
  typeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Chart.RowNameFormatTypes',
    }),
  ),
})

export const ChartRowsSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', title: 'Chart.Rows' })),
  index: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'Chart.Rows' }),
  ),
  name: t.Optional(t.Union([t.String({ title: 'Chart.Rows' }), t.Null()])),
  rowNameCollectionId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Chart.Rows' }), t.Null()]),
  ),
})

export const ChildObjectsSchema = t.Object({
  entityId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  entityName: t.Optional(t.Union([t.String(), t.Null()])),
  objectType: t.Optional(t.Union([t.String(), t.Null()])),
  parentEntityId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  parentObjectType: t.Optional(t.Union([t.String(), t.Null()])),
})

export const DocumentSchema = t.Object({
  baseElementBlobUrl: t.Optional(t.Union([t.String({ title: 'Document' }), t.Null()])),
  blobLocation: t.Optional(t.Union([t.String({ title: 'Document' }), t.Null()])),
  changedBaseElementBlobUrl: t.Optional(t.Union([t.String({ title: 'Document' }), t.Null()])),
  documentTypeId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'Document' }),
  ),
  filename: t.Optional(t.Union([t.String({ title: 'Document' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Document' })),
  name: t.Optional(t.Union([t.String({ title: 'Document' }), t.Null()])),
  ownerGuid: t.Optional(t.String({ format: 'uuid', title: 'Document' })),
  packageUri: t.Optional(t.Union([t.String({ title: 'Document' }), t.Null()])),
  storyId: t.Optional(t.String({ format: 'uuid', title: 'Document' })),
  tableStylesXmlBlobUrl: t.Optional(t.Union([t.String({ title: 'Document' }), t.Null()])),
  title: t.Optional(t.Union([t.String({ title: 'Document' }), t.Null()])),
})

export const DocumentCloneDTOSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', title: 'DocumentCloneDTO' })),
  storyId: t.Optional(t.String({ format: 'uuid', title: 'DocumentCloneDTO' })),
})

export const DocumentTypeSchema = t.Object({
  description: t.Optional(t.Union([t.String({ title: 'DocumentType' }), t.Null()])),
  fileExtension: t.Optional(t.Union([t.String({ title: 'DocumentType' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'DocumentType' })),
  mimeType: t.Optional(t.Union([t.String({ title: 'DocumentType' }), t.Null()])),
  name: t.Optional(t.Union([t.String({ title: 'DocumentType' }), t.Null()])),
  ooxmlPackageType: t.Optional(t.Union([t.String({ title: 'DocumentType' }), t.Null()])),
  typeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'DocumentType',
    }),
  ),
})

export const OoxmlDTOSchema = t.Object({
  id: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  openOfficeXml: t.Optional(t.Union([t.String(), t.Null()])),
  type: t.Optional(t.Union([t.String(), t.Null()])),
})

export const ProblemDetailsSchema = t.Object(
  {
    detail: t.Optional(t.Union([t.String(), t.Null()])),
    instance: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: t.Object({}) },
)

export const SharedColorTransformationAttributesSchema = t.Object({
  colorTransformationsId: t.Optional(
    t.Union([
      t.String({ format: 'uuid', title: 'Shared.ColorTransformationAttributes' }),
      t.Null(),
    ]),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.ColorTransformationAttributes' })),
  name: t.Optional(
    t.Union([t.String({ title: 'Shared.ColorTransformationAttributes' }), t.Null()]),
  ),
  value: t.Optional(
    t.Union([t.String({ title: 'Shared.ColorTransformationAttributes' }), t.Null()]),
  ),
})

export const SharedColorTransformationsSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.ColorTransformations' })),
  name: t.Optional(t.Union([t.String({ title: 'Shared.ColorTransformations' }), t.Null()])),
  solidFillsId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.ColorTransformations' }), t.Null()]),
  ),
})

export const SharedColorTypesSchema = t.Object({
  colorSchemeIndexValueEnum: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Shared.ColorTypes',
      }),
      t.Null(),
    ]),
  ),
  description: t.Optional(t.Union([t.String({ title: 'Shared.ColorTypes' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.ColorTypes' })),
  name: t.Optional(t.Union([t.String({ title: 'Shared.ColorTypes' }), t.Null()])),
  typeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Shared.ColorTypes',
    }),
  ),
})

export const SharedDashTypesSchema = t.Object({
  description: t.Optional(t.Union([t.String({ title: 'Shared.DashTypes' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.DashTypes' })),
  name: t.Optional(t.Union([t.String({ title: 'Shared.DashTypes' }), t.Null()])),
  serializedAs: t.Optional(t.Union([t.String({ title: 'Shared.DashTypes' }), t.Null()])),
  typeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Shared.DashTypes',
    }),
  ),
})

export const SharedEffectAttributesSchema = t.Object({
  attributesJson: t.Optional(t.Union([t.String({ title: 'Shared.EffectAttributes' }), t.Null()])),
  effectId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.EffectAttributes' }), t.Null()]),
  ),
  effectTypeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Shared.EffectAttributes',
    }),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.EffectAttributes' })),
})

export const SharedEffectTypesSchema = t.Object({
  description: t.Optional(t.Union([t.String({ title: 'Shared.EffectTypes' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.EffectTypes' })),
  name: t.Optional(t.Union([t.String({ title: 'Shared.EffectTypes' }), t.Null()])),
  typeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Shared.EffectTypes',
    }),
  ),
})

export const SharedEffectsSchema = t.Object({
  connectorId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.Effects' }), t.Null()]),
  ),
  effectMapId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.Effects' }), t.Null()]),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.Effects' })),
  name: t.Optional(t.Union([t.String({ title: 'Shared.Effects' }), t.Null()])),
  shapeId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Shared.Effects' }), t.Null()])),
})

export const SharedFillMapSchema = t.Object({
  connectorId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.FillMap' }), t.Null()]),
  ),
  effectAttributeId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.FillMap' }), t.Null()]),
  ),
  fillTypeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Shared.FillMap',
    }),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.FillMap' })),
  shapeId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Shared.FillMap' }), t.Null()])),
  tableCellId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.FillMap' }), t.Null()]),
  ),
  themeBackgroundFillId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.FillMap' }), t.Null()]),
  ),
  themeFillId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.FillMap' }), t.Null()]),
  ),
})

export const SharedFillTypesSchema = t.Object({
  description: t.Optional(t.Union([t.String({ title: 'Shared.FillTypes' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.FillTypes' })),
  name: t.Optional(t.Union([t.String({ title: 'Shared.FillTypes' }), t.Null()])),
  typeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Shared.FillTypes',
    }),
  ),
})

export const SharedGradientFillsSchema = t.Object({
  angle: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Shared.GradientFills',
      }),
      t.Null(),
    ]),
  ),
  fillMapId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.GradientFills' }), t.Null()]),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.GradientFills' })),
  isPath: t.Optional(t.Boolean({ title: 'Shared.GradientFills' })),
  pathType: t.Optional(t.Union([t.String({ title: 'Shared.GradientFills' }), t.Null()])),
  rotateWithShape: t.Optional(t.Boolean({ title: 'Shared.GradientFills' })),
})

export const SharedGradientStopsSchema = t.Object({
  gradientFillsId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.GradientStops' }), t.Null()]),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.GradientStops' })),
  position: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Shared.GradientStops',
    }),
  ),
})

export const SharedImageFillsSchema = t.Object({
  compressionState: t.Optional(t.Union([t.String({ title: 'Shared.ImageFills' }), t.Null()])),
  dpi: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Shared.ImageFills',
      }),
      t.Null(),
    ]),
  ),
  effectsJson: t.Optional(t.Union([t.String({ title: 'Shared.ImageFills' }), t.Null()])),
  fillMapId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.ImageFills' }), t.Null()]),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.ImageFills' })),
  rotateWithShape: t.Optional(t.Boolean({ title: 'Shared.ImageFills' })),
  sourceRectangle: t.Optional(t.Union([t.String({ title: 'Shared.ImageFills' }), t.Null()])),
  stretch: t.Optional(t.Boolean({ title: 'Shared.ImageFills' })),
  tile: t.Optional(t.Union([t.String({ title: 'Shared.ImageFills' }), t.Null()])),
})

export const SharedLineEndSizesSchema = t.Object({
  description: t.Optional(t.Union([t.String({ title: 'Shared.LineEndSizes' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.LineEndSizes' })),
  name: t.Optional(t.Union([t.String({ title: 'Shared.LineEndSizes' }), t.Null()])),
  serializedAs: t.Optional(t.Union([t.String({ title: 'Shared.LineEndSizes' }), t.Null()])),
  typeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Shared.LineEndSizes',
    }),
  ),
})

export const SharedLineEndTypesSchema = t.Object({
  description: t.Optional(t.Union([t.String({ title: 'Shared.LineEndTypes' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.LineEndTypes' })),
  name: t.Optional(t.Union([t.String({ title: 'Shared.LineEndTypes' }), t.Null()])),
  serializedAs: t.Optional(t.Union([t.String({ title: 'Shared.LineEndTypes' }), t.Null()])),
  typeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Shared.LineEndTypes',
    }),
  ),
})

export const SharedLinesSchema = t.Object({
  bLtoTRBorderId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.Lines' }), t.Null()]),
  ),
  bottomBorderId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.Lines' }), t.Null()]),
  ),
  connectorId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Shared.Lines' }), t.Null()])),
  dashTypeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Shared.Lines',
    }),
  ),
  headEndHeightId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Shared.Lines',
    }),
  ),
  headEndTypeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Shared.Lines',
    }),
  ),
  headEndWidthId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Shared.Lines',
    }),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.Lines' })),
  leftBorderId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.Lines' }), t.Null()]),
  ),
  lineMapId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Shared.Lines' }), t.Null()])),
  rightBorderId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.Lines' }), t.Null()]),
  ),
  shapeId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Shared.Lines' }), t.Null()])),
  tLtoBRBorderId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.Lines' }), t.Null()]),
  ),
  tailEndHeightId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Shared.Lines',
    }),
  ),
  tailEndTypeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Shared.Lines',
    }),
  ),
  tailEndWidthId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Shared.Lines',
    }),
  ),
  topBorderId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Shared.Lines' }), t.Null()])),
  weight: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Shared.Lines',
    }),
  ),
})

export const SharedParagraphSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.Paragraph' })),
  number: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Shared.Paragraph',
    }),
  ),
  textContainerId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.Paragraph' }), t.Null()]),
  ),
})

export const SharedPicturesSchema = t.Object({
  baseElementBlobUrl: t.Optional(t.Union([t.String({ title: 'Shared.Pictures' }), t.Null()])),
  changedBaseElementBlobUrl: t.Optional(
    t.Union([t.String({ title: 'Shared.Pictures' }), t.Null()]),
  ),
  fileExtension: t.Optional(t.Union([t.String({ title: 'Shared.Pictures' }), t.Null()])),
  graphicsId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.Pictures' }), t.Null()]),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.Pictures' })),
  imageFileBlobUrl: t.Optional(t.Union([t.String({ title: 'Shared.Pictures' }), t.Null()])),
  imageFillsId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.Pictures' }), t.Null()]),
  ),
  name: t.Optional(t.Union([t.String({ title: 'Shared.Pictures' }), t.Null()])),
  packageUri: t.Optional(t.Union([t.String({ title: 'Shared.Pictures' }), t.Null()])),
})

export const SharedSolidFillsSchema = t.Object({
  colorTypeId: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Shared.SolidFills',
      }),
      t.Null(),
    ]),
  ),
  fillMapId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.SolidFills' }), t.Null()]),
  ),
  hexValue: t.Optional(t.Union([t.String({ title: 'Shared.SolidFills' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.SolidFills' })),
  isUserColor: t.Optional(t.Boolean({ title: 'Shared.SolidFills' })),
  parentGradientStopId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.SolidFills' }), t.Null()]),
  ),
  parentLineId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.SolidFills' }), t.Null()]),
  ),
  parentTextId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.SolidFills' }), t.Null()]),
  ),
})

export const SharedTextSchema = t.Object({
  colorSolidFillsId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.Text' }), t.Null()]),
  ),
  font: t.Optional(t.Union([t.String({ title: 'Shared.Text' }), t.Null()])),
  fontSize: t.Optional(
    t.Union([
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        title: 'Shared.Text',
      }),
      t.Null(),
    ]),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.Text' })),
  isBold: t.Optional(t.Boolean({ title: 'Shared.Text' })),
  isItalic: t.Optional(t.Boolean({ title: 'Shared.Text' })),
  isThemeFont: t.Optional(t.Boolean({ title: 'Shared.Text' })),
  isUnderline: t.Optional(t.Boolean({ title: 'Shared.Text' })),
  paragraphId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Shared.Text' }), t.Null()])),
  rawText: t.Optional(t.Union([t.String({ title: 'Shared.Text' }), t.Null()])),
  sequence: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'Shared.Text' }),
  ),
})

export const SharedTextContainerSchema = t.Object({
  axisId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.TextContainer' }), t.Null()]),
  ),
  chartId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.TextContainer' }), t.Null()]),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Shared.TextContainer' })),
  outerXml: t.Optional(t.Union([t.String({ title: 'Shared.TextContainer' }), t.Null()])),
  shapeId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.TextContainer' }), t.Null()]),
  ),
  tableCellId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Shared.TextContainer' }), t.Null()]),
  ),
})

export const SlideColorMapsSchema = t.Object({
  accent1: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.ColorMaps',
    }),
  ),
  accent2: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.ColorMaps',
    }),
  ),
  accent3: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.ColorMaps',
    }),
  ),
  accent4: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.ColorMaps',
    }),
  ),
  accent5: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.ColorMaps',
    }),
  ),
  accent6: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.ColorMaps',
    }),
  ),
  background1: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.ColorMaps',
    }),
  ),
  background2: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.ColorMaps',
    }),
  ),
  followedHyperlink: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.ColorMaps',
    }),
  ),
  hyperlink: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.ColorMaps',
    }),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Slide.ColorMaps' })),
  slideMasterId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Slide.ColorMaps' }), t.Null()]),
  ),
  text1: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.ColorMaps',
    }),
  ),
  text2: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.ColorMaps',
    }),
  ),
})

export const SlideConnectorSchema = t.Object({
  baseElementBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.Connector' }), t.Null()])),
  changedBaseElementBlobUrl: t.Optional(
    t.Union([t.String({ title: 'Slide.Connector' }), t.Null()]),
  ),
  endConnectionIdx: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.Connector',
    }),
  ),
  endConnectionShapeId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Slide.Connector' }), t.Null()]),
  ),
  flipHorizontal: t.Optional(t.Boolean({ title: 'Slide.Connector' })),
  flipVertical: t.Optional(t.Boolean({ title: 'Slide.Connector' })),
  freeFormPathXml: t.Optional(t.Union([t.String({ title: 'Slide.Connector' }), t.Null()])),
  groupElementsId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Slide.Connector' }), t.Null()]),
  ),
  hidden: t.Optional(t.Boolean({ title: 'Slide.Connector' })),
  id: t.Optional(t.String({ format: 'uuid', title: 'Slide.Connector' })),
  isThemeEffect: t.Optional(t.Boolean({ title: 'Slide.Connector' })),
  isThemeFill: t.Optional(t.Boolean({ title: 'Slide.Connector' })),
  isThemeLine: t.Optional(t.Boolean({ title: 'Slide.Connector' })),
  name: t.Optional(t.Union([t.String({ title: 'Slide.Connector' }), t.Null()])),
  ooxmlId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.Connector',
    }),
  ),
  packageUri: t.Optional(t.Union([t.String({ title: 'Slide.Connector' }), t.Null()])),
  presetTypeId: t.Optional(t.Union([t.String({ title: 'Slide.Connector' }), t.Null()])),
  rotation: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.Connector',
    }),
  ),
  startConnectionIdx: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.Connector',
    }),
  ),
  startConnectionShapeId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Slide.Connector' }), t.Null()]),
  ),
  svgBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.Connector' }), t.Null()])),
})

export const SlideGraphicTypesSchema = t.Object({
  description: t.Optional(t.Union([t.String({ title: 'Slide.GraphicTypes' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Slide.GraphicTypes' })),
  name: t.Optional(t.Union([t.String({ title: 'Slide.GraphicTypes' }), t.Null()])),
  typeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.GraphicTypes',
    }),
  ),
})

export const SlideGraphicsSchema = t.Object({
  graphicTypeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.Graphics',
    }),
  ),
  groupElementsId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Slide.Graphics' }), t.Null()]),
  ),
  height: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.Graphics',
    }),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Slide.Graphics' })),
  name: t.Optional(t.Union([t.String({ title: 'Slide.Graphics' }), t.Null()])),
  ooxmlId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.Graphics',
    }),
  ),
  width: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.Graphics',
    }),
  ),
  xOffset: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.Graphics',
    }),
  ),
  yOffset: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.Graphics',
    }),
  ),
})

export const SlideGroupElementTypesSchema = t.Object({
  description: t.Optional(t.Union([t.String({ title: 'Slide.GroupElementTypes' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Slide.GroupElementTypes' })),
  name: t.Optional(t.Union([t.String({ title: 'Slide.GroupElementTypes' }), t.Null()])),
  typeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.GroupElementTypes',
    }),
  ),
})

export const SlideGroupElementsSchema = t.Object({
  groupElementTypeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.GroupElements',
    }),
  ),
  groupElementTypePk: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Slide.GroupElements' }), t.Null()]),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Slide.GroupElements' })),
  parentGroupElementId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Slide.GroupElements' }), t.Null()]),
  ),
  shapeTreeId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Slide.GroupElements' }), t.Null()]),
  ),
  ultimateParentShapeTreeId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Slide.GroupElements' }), t.Null()]),
  ),
})

export const SlideGroupsSchema = t.Object({
  baseElementBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.Groups' }), t.Null()])),
  changedBaseElementBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.Groups' }), t.Null()])),
  groupElementId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Slide.Groups' }), t.Null()]),
  ),
  hidden: t.Optional(t.Boolean({ title: 'Slide.Groups' })),
  id: t.Optional(t.String({ format: 'uuid', title: 'Slide.Groups' })),
  name: t.Optional(t.Union([t.String({ title: 'Slide.Groups' }), t.Null()])),
  ooxmlId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.Groups',
    }),
  ),
  packageUri: t.Optional(t.Union([t.String({ title: 'Slide.Groups' }), t.Null()])),
  svgBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.Groups' }), t.Null()])),
  title: t.Optional(t.Union([t.String({ title: 'Slide.Groups' }), t.Null()])),
})

export const SlideShapeTreesSchema = t.Object({
  baseElementBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.ShapeTrees' }), t.Null()])),
  changedBaseElementBlobUrl: t.Optional(
    t.Union([t.String({ title: 'Slide.ShapeTrees' }), t.Null()]),
  ),
  groupElementId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Slide.ShapeTrees' }), t.Null()]),
  ),
  hidden: t.Optional(t.Boolean({ title: 'Slide.ShapeTrees' })),
  id: t.Optional(t.String({ format: 'uuid', title: 'Slide.ShapeTrees' })),
  name: t.Optional(t.Union([t.String({ title: 'Slide.ShapeTrees' }), t.Null()])),
  ooxmlId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.ShapeTrees',
    }),
  ),
  packageUri: t.Optional(t.Union([t.String({ title: 'Slide.ShapeTrees' }), t.Null()])),
  slideId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Slide.ShapeTrees' }), t.Null()])),
  svgBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.ShapeTrees' }), t.Null()])),
  title: t.Optional(t.Union([t.String({ title: 'Slide.ShapeTrees' }), t.Null()])),
})

export const SlideShapesSchema = t.Object({
  baseElementBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.Shapes' }), t.Null()])),
  changedBaseElementBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.Shapes' }), t.Null()])),
  flipHorizontal: t.Optional(t.Boolean({ title: 'Slide.Shapes' })),
  flipVertical: t.Optional(t.Boolean({ title: 'Slide.Shapes' })),
  freeFormPathXml: t.Optional(t.Union([t.String({ title: 'Slide.Shapes' }), t.Null()])),
  groupElementsId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Slide.Shapes' }), t.Null()]),
  ),
  height: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.Shapes',
    }),
  ),
  hidden: t.Optional(t.Boolean({ title: 'Slide.Shapes' })),
  id: t.Optional(t.String({ format: 'uuid', title: 'Slide.Shapes' })),
  isThemeEffect: t.Optional(t.Boolean({ title: 'Slide.Shapes' })),
  isThemeFill: t.Optional(t.Boolean({ title: 'Slide.Shapes' })),
  isThemeLine: t.Optional(t.Boolean({ title: 'Slide.Shapes' })),
  name: t.Optional(t.Union([t.String({ title: 'Slide.Shapes' }), t.Null()])),
  ooxmlId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.Shapes',
    }),
  ),
  packageUri: t.Optional(t.Union([t.String({ title: 'Slide.Shapes' }), t.Null()])),
  presetTypeId: t.Optional(t.Union([t.String({ title: 'Slide.Shapes' }), t.Null()])),
  rotation: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.Shapes',
    }),
  ),
  svgBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.Shapes' }), t.Null()])),
  width: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.Shapes',
    }),
  ),
  xOffset: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.Shapes',
    }),
  ),
  yOffset: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.Shapes',
    }),
  ),
})

export const SlideSlideMastersSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', title: 'Slide.SlideMasters' })),
  slideId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Slide.SlideMasters' }), t.Null()]),
  ),
})

export const SlideSlidesSchema = t.Object({
  baseElementBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.Slides' }), t.Null()])),
  changedBaseElementBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.Slides' }), t.Null()])),
  documentId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Slide.Slides' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Slide.Slides' })),
  name: t.Optional(t.Union([t.String({ title: 'Slide.Slides' }), t.Null()])),
  number: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.Slides',
    }),
  ),
  ooxmlId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Slide.Slides',
    }),
  ),
  packageUri: t.Optional(t.Union([t.String({ title: 'Slide.Slides' }), t.Null()])),
  slideDocumentUrl: t.Optional(t.Union([t.String({ title: 'Slide.Slides' }), t.Null()])),
  svgBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.Slides' }), t.Null()])),
})

export const SlideSmartArtsSchema = t.Object({
  baseElementBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.SmartArts' }), t.Null()])),
  changedBaseElementBlobUrl: t.Optional(
    t.Union([t.String({ title: 'Slide.SmartArts' }), t.Null()]),
  ),
  graphicsId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Slide.SmartArts' }), t.Null()]),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Slide.SmartArts' })),
  name: t.Optional(t.Union([t.String({ title: 'Slide.SmartArts' }), t.Null()])),
  packageUri: t.Optional(t.Union([t.String({ title: 'Slide.SmartArts' }), t.Null()])),
  svgBlobUrl: t.Optional(t.Union([t.String({ title: 'Slide.SmartArts' }), t.Null()])),
})

export const TableBordersSchema = t.Object({
  cellId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Table.Borders' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Table.Borders' })),
})

export const TableCellsSchema = t.Object({
  columnId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Table.Cells' }), t.Null()])),
  columnSpan: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'Table.Cells' }),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Table.Cells' })),
  isMergedHorozontal: t.Optional(t.Boolean({ title: 'Table.Cells' })),
  isMergedVertical: t.Optional(t.Boolean({ title: 'Table.Cells' })),
  rowId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Table.Cells' }), t.Null()])),
  rowSpan: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'Table.Cells' }),
  ),
})

export const TableColumnsSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', title: 'Table.Columns' })),
  index: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Table.Columns',
    }),
  ),
  tableId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Table.Columns' }), t.Null()])),
  width: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Table.Columns' }),
  ),
})

export const TableRowsSchema = t.Object({
  height: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, title: 'Table.Rows' }),
  ),
  id: t.Optional(t.String({ format: 'uuid', title: 'Table.Rows' })),
  index: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'Table.Rows' }),
  ),
  tableId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Table.Rows' }), t.Null()])),
})

export const TableTableDataDTOSchema = t.Object({
  tableData: t.Optional(t.Union([t.Array(t.Array(t.String())), t.Null()])),
  tableId: t.Optional(t.String({ format: 'uuid' })),
})

export const TableTablesSchema = t.Object({
  baseElementBlobUrl: t.Optional(t.Union([t.String({ title: 'Table.Tables' }), t.Null()])),
  changedBaseElementBlobUrl: t.Optional(t.Union([t.String({ title: 'Table.Tables' }), t.Null()])),
  hasStylePart: t.Optional(t.Boolean({ title: 'Table.Tables' })),
  id: t.Optional(t.String({ format: 'uuid', title: 'Table.Tables' })),
  name: t.Optional(t.Union([t.String({ title: 'Table.Tables' }), t.Null()])),
  packageUri: t.Optional(t.Union([t.String({ title: 'Table.Tables' }), t.Null()])),
  parentGraphicId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Table.Tables' }), t.Null()]),
  ),
  stylePartOuterXml: t.Optional(t.Union([t.String({ title: 'Table.Tables' }), t.Null()])),
  svgBlobUrl: t.Optional(t.Union([t.String({ title: 'Table.Tables' }), t.Null()])),
})

export const ThemeBackgroundFillsSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', title: 'Theme.BackgroundFills' })),
  intensityId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Theme.BackgroundFills',
    }),
  ),
  themeId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Theme.BackgroundFills' }), t.Null()]),
  ),
})

export const ThemeColorsSchema = t.Object({
  accent1: t.Optional(t.Union([t.String({ title: 'Theme.Colors' }), t.Null()])),
  accent2: t.Optional(t.Union([t.String({ title: 'Theme.Colors' }), t.Null()])),
  accent3: t.Optional(t.Union([t.String({ title: 'Theme.Colors' }), t.Null()])),
  accent4: t.Optional(t.Union([t.String({ title: 'Theme.Colors' }), t.Null()])),
  accent5: t.Optional(t.Union([t.String({ title: 'Theme.Colors' }), t.Null()])),
  accent6: t.Optional(t.Union([t.String({ title: 'Theme.Colors' }), t.Null()])),
  dark1: t.Optional(t.Union([t.String({ title: 'Theme.Colors' }), t.Null()])),
  dark2: t.Optional(t.Union([t.String({ title: 'Theme.Colors' }), t.Null()])),
  followedHyperlink: t.Optional(t.Union([t.String({ title: 'Theme.Colors' }), t.Null()])),
  hyperlink: t.Optional(t.Union([t.String({ title: 'Theme.Colors' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Theme.Colors' })),
  light1: t.Optional(t.Union([t.String({ title: 'Theme.Colors' }), t.Null()])),
  light2: t.Optional(t.Union([t.String({ title: 'Theme.Colors' }), t.Null()])),
  name: t.Optional(t.Union([t.String({ title: 'Theme.Colors' }), t.Null()])),
  themeId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Theme.Colors' }), t.Null()])),
})

export const ThemeCustomColorsSchema = t.Object({
  hexValue: t.Optional(t.Union([t.String({ title: 'Theme.CustomColors' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Theme.CustomColors' })),
  name: t.Optional(t.Union([t.String({ title: 'Theme.CustomColors' }), t.Null()])),
  themeId: t.Optional(
    t.Union([t.String({ format: 'uuid', title: 'Theme.CustomColors' }), t.Null()]),
  ),
})

export const ThemeEffectMapSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', title: 'Theme.EffectMap' })),
  intensityId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Theme.EffectMap',
    }),
  ),
  themeId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Theme.EffectMap' }), t.Null()])),
})

export const ThemeFillsSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', title: 'Theme.Fills' })),
  intensityId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, title: 'Theme.Fills' }),
  ),
  themeId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Theme.Fills' }), t.Null()])),
})

export const ThemeFontsSchema = t.Object({
  bodyFont: t.Optional(t.Union([t.String({ title: 'Theme.Fonts' }), t.Null()])),
  headingFont: t.Optional(t.Union([t.String({ title: 'Theme.Fonts' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Theme.Fonts' })),
  themeId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Theme.Fonts' }), t.Null()])),
})

export const ThemeIntensitySchema = t.Object({
  description: t.Optional(t.Union([t.String({ title: 'Theme.Intensity' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Theme.Intensity' })),
  name: t.Optional(t.Union([t.String({ title: 'Theme.Intensity' }), t.Null()])),
  typeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Theme.Intensity',
    }),
  ),
})

export const ThemeLineMapSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid', title: 'Theme.LineMap' })),
  intensityId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      title: 'Theme.LineMap',
    }),
  ),
  themeId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Theme.LineMap' }), t.Null()])),
})

export const ThemeThemesSchema = t.Object({
  baseElementBlobUrl: t.Optional(t.Union([t.String({ title: 'Theme.Themes' }), t.Null()])),
  changedBaseElementBlobUrl: t.Optional(t.Union([t.String({ title: 'Theme.Themes' }), t.Null()])),
  id: t.Optional(t.String({ format: 'uuid', title: 'Theme.Themes' })),
  name: t.Optional(t.Union([t.String({ title: 'Theme.Themes' }), t.Null()])),
  packageUri: t.Optional(t.Union([t.String({ title: 'Theme.Themes' }), t.Null()])),
  slideId: t.Optional(t.Union([t.String({ format: 'uuid', title: 'Theme.Themes' }), t.Null()])),
})
