import { Type, type Static } from 'typebox'

export const AssetResponseAttributesSchema = Type.Object(
  {
    created: Type.Optional(
      Type.String({
        description: 'The time the asset was created.',
        examples: ['2021-06-30T09:42:29.446Z'],
      }),
    ),
    filename: Type.Optional(
      Type.String({
        description: 'The asset file name.',
        examples: ['2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7.mp4'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'The unique id of the hosted asset in UUID format.',
        examples: ['a4482cbf-e321-42a2-ac8b-947d26886840'],
      }),
    ),
    owner: Type.Optional(
      Type.String({ description: 'The owner id of the render task.', examples: ['5ca6hu7s9k'] }),
    ),
    region: Type.Optional(
      Type.String({
        description: 'The region the asset is hosted, currently only `au` (Australia).',
        examples: ['au'],
      }),
    ),
    renderId: Type.Optional(
      Type.String({
        description:
          'The original render id that created the asset in UUID format. Multiple assets can share the same render id.',
        examples: ['2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('importing'),
          Type.Literal('ready'),
          Type.Literal('failed'),
          Type.Literal('deleted'),
        ],
        {
          description:
            'The status of the asset. <ul>\n  <li>`importing` - the asset is being copied to the hosting service</li>\n  <li>`ready` - the asset is ready to be served to users</li>\n  <li>`failed` - the asset failed to copy or delete</li>\n  <li>`deleted` - the asset has been deleted</li>\n</ul>',
          examples: ['ready'],
        },
      ),
    ),
    updated: Type.Optional(
      Type.String({
        description: 'The time the asset status was last updated.',
        examples: ['2021-06-30T09:42:30.168Z'],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The asset file name.',
        examples: [
          'https://cdn.shotstack.io/au/v1/5ca6hu7s9k/2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7.mp4',
        ],
      }),
    ),
  },
  { ref: 'AssetResponseAttributes', description: 'The list of asset attributes and their values.' },
)

export type AssetResponseAttributes = Static<typeof AssetResponseAttributesSchema>

export const AssetResponseDataSchema = Type.Object(
  {
    attributes: Type.Optional(AssetResponseAttributesSchema),
    type: Type.Optional(
      Type.String({
        description: 'The type of resource, in this case it is an assets.',
        examples: ['asset'],
      }),
    ),
  },
  {
    ref: 'AssetResponseData',
    description: 'The type of resource (an asset) and attributes of the asset.',
  },
)

export type AssetResponseData = Static<typeof AssetResponseDataSchema>

export const AssetRenderResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(AssetResponseDataSchema, {
        description: 'An array of asset resources grouped by render id.',
      }),
    ),
  },
  {
    ref: 'AssetRenderResponse',
    description:
      'The response returned by the Serve API [get asset by render id](#get-asset-by-render-id) request. The response  is an array of asset resources, including video, image, audio, thumbnail and poster image. The response follows  the [json:api](https://jsonapi.org/) specification.',
  },
)

export type AssetRenderResponse = Static<typeof AssetRenderResponseSchema>

export const AssetResponseSchema = Type.Object(
  { data: Type.Optional(AssetResponseDataSchema) },
  {
    ref: 'AssetResponse',
    description:
      'The response returned by the Serve API [get asset](#get-asset) request. Includes details of a hosted video, image, audio file, thumbnail or poster image. The response follows the [json:api](https://jsonapi.org/) specification.',
  },
)

export type AssetResponse = Static<typeof AssetResponseSchema>

export const AudioAssetSchema = Type.Object(
  {
    effect: Type.Optional(
      Type.Union([Type.Literal('fadeIn'), Type.Literal('fadeOut'), Type.Literal('fadeInFadeOut')], {
        description:
          'The effect to apply to the audio asset <ul>\n  <li>`fadeIn` - fade volume in only</li>\n  <li>`fadeOut` - fade volume out only</li>\n  <li>`fadeInFadeOut` - fade volume in and out</li>\n</ul>',
      }),
    ),
    src: Type.String({
      description:
        'The audio source URL. The URL must be publicly accessible or include credentials.',
      examples: ['https://s3-ap-northeast-1.amazonaws.com/my-bucket/sound.mp3'],
    }),
    trim: Type.Optional(
      Type.Number({
        description:
          'The start trim point of the audio clip, in seconds (defaults to 0). Audio will start from the in trim point. The audio will play until the file ends or the Clip length is reached.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of asset - set to `audio` for audio assets.',
        default: 'audio',
      }),
    ),
    volume: Type.Optional(
      Type.Number({
        description:
          'Set the volume for the audio clip between 0 and 1 where 0 is muted and 1 is full volume (defaults to 1).',
        default: 1,
      }),
    ),
  },
  {
    ref: 'AudioAsset',
    description:
      'The AudioAsset is used to add sound effects and audio at specific intervals on the timeline. The src must be a publicly accessible URL to an audio resource such  as an mp3 file.',
  },
)

export type AudioAsset = Static<typeof AudioAssetSchema>

export const CropSchema = Type.Object(
  {
    bottom: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description: 'Crop from the bottom of the asset',
        examples: [0.15],
      }),
    ),
    left: Type.Optional(
      Type.Number({ minimum: 0, maximum: 1, description: 'Crop from the left of the asset' }),
    ),
    right: Type.Optional(
      Type.Number({ minimum: 0, maximum: 1, description: 'Crop from the left of the asset' }),
    ),
    top: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 1,
        description: 'Crop from the top of the asset',
        examples: [0.15],
      }),
    ),
  },
  {
    ref: 'Crop',
    description:
      'Crop the sides of an asset by a relative amount. The size of the crop is specified using a scale between 0 and 1, relative to the screen width - i.e a left crop of 0.5 will crop half of the asset from the left, a top crop  of 0.25 will crop the top by quarter of the asset.',
  },
)

export type Crop = Static<typeof CropSchema>

export const VideoAssetSchema = Type.Object(
  {
    crop: Type.Optional(CropSchema),
    src: Type.String({
      description:
        'The video source URL. The URL must be publicly accessible or include credentials.',
      examples: ['https://s3-ap-northeast-1.amazonaws.com/my-bucket/video.mp4'],
    }),
    trim: Type.Optional(
      Type.Number({
        description:
          'The start trim point of the video clip, in seconds (defaults to 0). Videos will start from the in trim point. The video will play until the file ends or the Clip length is reached.',
        examples: [2],
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of asset - set to `video` for videos.',
        default: 'video',
      }),
    ),
    volume: Type.Optional(
      Type.Number({
        description:
          'Set the volume for the video clip between 0 and 1 where 0 is muted and 1 is full volume (defaults to 0).',
        examples: [1],
      }),
    ),
  },
  {
    ref: 'VideoAsset',
    description:
      'The VideoAsset is used to create video sequences from video files. The src must be a publicly accessible URL to a video resource such as an mp4 file.',
  },
)

export type VideoAsset = Static<typeof VideoAssetSchema>

export const ImageAssetSchema = Type.Object(
  {
    crop: Type.Optional(CropSchema),
    src: Type.String({
      description:
        'The image source URL. The URL must be publicly accessible or include credentials.',
      examples: ['https://s3-ap-northeast-1.amazonaws.com/my-bucket/image.jpg'],
    }),
    type: Type.Optional(
      Type.String({
        description: 'The type of asset - set to `image` for images.',
        default: 'image',
      }),
    ),
  },
  {
    ref: 'ImageAsset',
    description:
      'The ImageAsset is used to create video from images to compose an image. The src must be a publicly accessible URL to an image resource such as a jpg or png file.',
  },
)

export type ImageAsset = Static<typeof ImageAssetSchema>

export const OffsetSchema = Type.Object(
  {
    x: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description:
          'Offset an asset on the horizontal axis (left or right), range varies from -1 to 1. Positive numbers move the asset right, negative left. For all assets except titles the distance moved is relative to the width  of the viewport - i.e. an X offset of 0.5 will move the asset half the  screen width to the right.',
        examples: [0.1],
        default: 0,
      }),
    ),
    y: Type.Optional(
      Type.Number({
        minimum: -1,
        maximum: 1,
        description:
          'Offset an asset on the vertical axis (up or down), range varies from -1 to 1. Positive numbers move the asset up, negative down. For all assets except titles the distance moved is relative to the height  of the viewport - i.e. an Y offset of 0.5 will move the asset up half the  screen height.',
        examples: [-0.2],
        default: 0,
      }),
    ),
  },
  {
    ref: 'Offset',
    description:
      'Offsets the position of an asset horizontally or vertically by a relative distance.',
  },
)

export type Offset = Static<typeof OffsetSchema>

export const TitleAssetSchema = Type.Object(
  {
    background: Type.Optional(
      Type.String({
        description:
          'Apply a background color behind the text. Set the text color using hexadecimal color notation. Transparency is supported by setting the first two characters of the hex string (opposite to HTML),  i.e. #80ffffff will be white with 50% transparency. Omit to use transparent background.',
        examples: ['#000000'],
      }),
    ),
    color: Type.Optional(
      Type.String({
        description:
          'Set the text color using hexadecimal color notation. Transparency is supported by setting the first two characters of the hex string (opposite to HTML),  i.e. #80ffffff will be white with  50% transparency.',
        default: '#ffffff',
      }),
    ),
    offset: Type.Optional(OffsetSchema),
    position: Type.Optional(
      Type.Union(
        [
          Type.Literal('top'),
          Type.Literal('topRight'),
          Type.Literal('right'),
          Type.Literal('bottomRight'),
          Type.Literal('bottom'),
          Type.Literal('bottomLeft'),
          Type.Literal('left'),
          Type.Literal('topLeft'),
          Type.Literal('center'),
        ],
        {
          description:
            'Place the title in one of nine predefined positions of the viewport. <ul>\n  <li>`top` - top (center)</li>\n  <li>`topRight` - top right</li>\n  <li>`right` - right (center)</li>\n  <li>`bottomRight` - bottom right</li>\n  <li>`bottom` - bottom (center)</li>\n  <li>`bottomLeft` - bottom left</li>\n  <li>`left` - left (center)</li>\n  <li>`topLeft` - top left</li>\n  <li>`center` - center</li>\n</ul>',
          default: 'center',
        },
      ),
    ),
    size: Type.Optional(
      Type.Union(
        [
          Type.Literal('xx-small'),
          Type.Literal('x-small'),
          Type.Literal('small'),
          Type.Literal('medium'),
          Type.Literal('large'),
          Type.Literal('x-large'),
          Type.Literal('xx-large'),
        ],
        {
          description:
            'Set the relative size of the text using predefined sizes from xx-small to xx-large. <ul>\n  <li>`xx-small`</li>\n  <li>`x-small`</li>\n  <li>`small`</li>\n  <li>`medium`</li>\n  <li>`large`</li>\n  <li>`x-large`</li>\n  <li>`xx-large`</li>\n</ul>',
          default: 'medium',
        },
      ),
    ),
    style: Type.Optional(
      Type.Union(
        [
          Type.Literal('minimal'),
          Type.Literal('blockbuster'),
          Type.Literal('vogue'),
          Type.Literal('sketchy'),
          Type.Literal('skinny'),
          Type.Literal('chunk'),
          Type.Literal('chunkLight'),
          Type.Literal('marker'),
          Type.Literal('future'),
          Type.Literal('subtitle'),
        ],
        {
          description:
            'Uses a preset to apply font properties and styling to the title. <ul>\n  <li>`minimal`</li>\n  <li>`blockbuster`</li>\n  <li>`vogue`</li>\n  <li>`sketchy`</li>\n  <li>`skinny`</li>\n  <li>`chunk`</li>\n  <li>`chunkLight`</li>\n  <li>`marker`</li>\n  <li>`future`</li>\n  <li>`subtitle`</li>\n</ul>',
        },
      ),
    ),
    text: Type.String({
      description: 'The title text string - i.e. "My Title".',
      examples: ['Hello World'],
    }),
    type: Type.Optional(
      Type.String({
        description: 'The type of asset - set to `title` for titles.',
        default: 'title',
      }),
    ),
  },
  {
    ref: 'TitleAsset',
    description:
      'The TitleAsset clip type lets you create video titles from a text string and apply styling and positioning.',
  },
)

export type TitleAsset = Static<typeof TitleAssetSchema>

export const HtmlAssetSchema = Type.Object(
  {
    background: Type.Optional(
      Type.String({
        description:
          'Apply a background color behind the HTML bounding box using. Set the text color using hexadecimal  color notation. Transparency is supported by setting the first two characters of the hex string  (opposite to HTML), i.e. #80ffffff will be white with 50% transparency.',
        default: 'transparent',
      }),
    ),
    css: Type.Optional(
      Type.String({
        description:
          'The CSS text string to apply styling to the HTML. See list of  [support CSS properties](https://shotstack.gitbook.io/docs/guides/architecting-an-application/html-support#supported-html-tags).',
        examples: ['p { color: #ffffff; } b { color: #ffff00; }'],
      }),
    ),
    height: Type.Optional(
      Type.Integer({
        description:
          'Set the width of the HTML asset bounding box in pixels. Text and elements will be masked if they exceed the  height of the bounding box.',
        examples: [200],
      }),
    ),
    html: Type.String({
      description:
        'The HTML text string. See list of [supported HTML tags](https://shotstack.gitbook.io/docs/guides/architecting-an-application/html-support#supported-html-tags).',
      examples: ['<p>Hello <b>World</b></p>'],
    }),
    position: Type.Optional(
      Type.Union(
        [
          Type.Literal('top'),
          Type.Literal('topRight'),
          Type.Literal('right'),
          Type.Literal('bottomRight'),
          Type.Literal('bottom'),
          Type.Literal('bottomLeft'),
          Type.Literal('left'),
          Type.Literal('topLeft'),
          Type.Literal('center'),
        ],
        {
          description:
            'Place the HTML in one of nine predefined positions within the HTML area. <ul>\n  <li>`top` - top (center)</li>\n  <li>`topRight` - top right</li>\n  <li>`right` - right (center)</li>\n  <li>`bottomRight` - bottom right</li>\n  <li>`bottom` - bottom (center)</li>\n  <li>`bottomLeft` - bottom left</li>\n  <li>`left` - left (center)</li>\n  <li>`topLeft` - top left</li>\n  <li>`center` - center</li>\n</ul>',
          default: 'center',
        },
      ),
    ),
    type: Type.Optional(
      Type.String({ description: 'The type of asset - set to `html` for HTML.', default: 'html' }),
    ),
    width: Type.Optional(
      Type.Integer({
        description:
          'Set the width of the HTML asset bounding box in pixels. Text will wrap to fill the bounding box.',
        examples: [400],
      }),
    ),
  },
  {
    ref: 'HtmlAsset',
    description:
      'The HtmlAsset clip type lets you create text based layout and formatting using HTML and CSS. You can also set the height and width of a bounding box for the HTML content to sit within. Text and elements will wrap within the bounding box.',
  },
)

export type HtmlAsset = Static<typeof HtmlAssetSchema>

export const LumaAssetSchema = Type.Object(
  {
    src: Type.String({
      description:
        'The luma matte source URL. The URL must be publicly accessible or include credentials.',
      examples: ['https://s3-ap-northeast-1.amazonaws.com/my-bucket/mask.mp4'],
    }),
    trim: Type.Optional(
      Type.Number({
        description:
          'The start trim point of the luma matte clip, in seconds (defaults to 0). Videos will start from the in trim point. A luma matte video will play until the file ends or the Clip length is reached.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of asset - set to `luma` for luma mattes.',
        default: 'luma',
      }),
    ),
  },
  {
    ref: 'LumaAsset',
    description:
      'The LumaAsset is used to create luma matte masks, transitions and effects between other assets. A luma matte is a grey scale image or animated video where the black areas are transparent and the white areas solid. The luma matte animation should be provided as an mp4 video file. The src must be a publicly accessible URL to the file.',
  },
)

export type LumaAsset = Static<typeof LumaAssetSchema>

export const TransitionSchema = Type.Object(
  {
    in: Type.Optional(
      Type.Union(
        [
          Type.Literal('fade'),
          Type.Literal('fadeSlow'),
          Type.Literal('fadeFast'),
          Type.Literal('reveal'),
          Type.Literal('revealSlow'),
          Type.Literal('revealFast'),
          Type.Literal('wipeLeft'),
          Type.Literal('wipeLeftSlow'),
          Type.Literal('wipeLeftFast'),
          Type.Literal('wipeRight'),
          Type.Literal('wipeRightSlow'),
          Type.Literal('wipeRightFast'),
          Type.Literal('slideLeft'),
          Type.Literal('slideLeftSlow'),
          Type.Literal('slideLeftFast'),
          Type.Literal('slideRight'),
          Type.Literal('slideRightSlow'),
          Type.Literal('slideRightFast'),
          Type.Literal('slideUp'),
          Type.Literal('slideUpSlow'),
          Type.Literal('slideUpFast'),
          Type.Literal('slideDown'),
          Type.Literal('slideDownSlow'),
          Type.Literal('slideDownFast'),
          Type.Literal('carouselLeft'),
          Type.Literal('carouselLeftSlow'),
          Type.Literal('carouselLeftFast'),
          Type.Literal('carouselRight'),
          Type.Literal('carouselRightSlow'),
          Type.Literal('carouselRightFast'),
          Type.Literal('carouselUp'),
          Type.Literal('carouselUpSlow'),
          Type.Literal('carouselUpFast'),
          Type.Literal('carouselDown'),
          Type.Literal('carouselDownSlow'),
          Type.Literal('carouselDownFast'),
          Type.Literal('shuffleTopRight'),
          Type.Literal('shuffleTopRightSlow'),
          Type.Literal('shuffleTopRightFast'),
          Type.Literal('shuffleRightTop'),
          Type.Literal('shuffleRightTopSlow'),
          Type.Literal('shuffleRightTopFast'),
          Type.Literal('shuffleRightBottom'),
          Type.Literal('shuffleRightBottomSlow'),
          Type.Literal('shuffleRightBottomFast'),
          Type.Literal('shuffleBottomRight'),
          Type.Literal('shuffleBottomRightSlow'),
          Type.Literal('shuffleBottomRightFast'),
          Type.Literal('shuffleBottomLeft'),
          Type.Literal('shuffleBottomLeftSlow'),
          Type.Literal('shuffleBottomLeftFast'),
          Type.Literal('shuffleLeftBottom'),
          Type.Literal('shuffleLeftBottomSlow'),
          Type.Literal('shuffleLeftBottomFast'),
          Type.Literal('shuffleLeftTop'),
          Type.Literal('shuffleLeftTopSlow'),
          Type.Literal('shuffleLeftTopFast'),
          Type.Literal('shuffleTopLeft'),
          Type.Literal('shuffleTopLeftSlow'),
          Type.Literal('shuffleTopLeftFast'),
          Type.Literal('zoom'),
        ],
        {
          description:
            'The transition in. Available transitions are:\n  <ul>\n    <li>`fade` - fade in</li>\n    <li>`reveal` - reveal from left to right</li>\n    <li>`wipeLeft` - fade across screen to the left</li>\n    <li>`wipeRight` - fade across screen to the right</li>\n    <li>`slideLeft` - move slightly left and fade in</li>\n    <li>`slideRight` - move slightly right and fade in</li>\n    <li>`slideUp` - move slightly up and fade in</li>\n    <li>`slideDown` - move slightly down and fade in</li>\n    <li>`carouselLeft` - slide in from right to left</li>\n    <li>`carouselRight` - slide in from left to right</li>\n    <li>`carouselUp` - slide in from bottom to top</li>\n    <li>`carouselDown` - slide in from top to bottom</li>\n    <li>`shuffleTopRight` - rotate in from top right</li>\n    <li>`shuffleRightTop` - rotate in from right top</li>\n    <li>`shuffleRightBottom` - rotate in from right bottom</li>\n    <li>`shuffleBottomRight` - rotate in from bottom right</li>\n    <li>`shuffleBottomLeft` - rotate in from bottom left</li>\n    <li>`shuffleLeftBottom` - rotate in from left bottom</li>\n    <li>`shuffleLeftTop` - rotate in from left top</li>\n    <li>`shuffleTopLeft` - rotate in from top left</li>\n    <li>`zoom` - fast zoom in</li>\n  </ul>\nThe transition speed can also be controlled by appending `Fast` or `Slow` to the transition, e.g. `fadeFast` or `CarouselLeftSlow`.',
        },
      ),
    ),
    out: Type.Optional(
      Type.Union(
        [
          Type.Literal('fade'),
          Type.Literal('fadeSlow'),
          Type.Literal('fadeFast'),
          Type.Literal('reveal'),
          Type.Literal('revealSlow'),
          Type.Literal('revealFast'),
          Type.Literal('wipeLeft'),
          Type.Literal('wipeLeftSlow'),
          Type.Literal('wipeLeftFast'),
          Type.Literal('wipeRight'),
          Type.Literal('wipeRightSlow'),
          Type.Literal('wipeRightFast'),
          Type.Literal('slideLeft'),
          Type.Literal('slideLeftSlow'),
          Type.Literal('slideLeftFast'),
          Type.Literal('slideRight'),
          Type.Literal('slideRightSlow'),
          Type.Literal('slideRightFast'),
          Type.Literal('slideUp'),
          Type.Literal('slideUpSlow'),
          Type.Literal('slideUpFast'),
          Type.Literal('slideDown'),
          Type.Literal('slideDownSlow'),
          Type.Literal('slideDownFast'),
          Type.Literal('carouselLeft'),
          Type.Literal('carouselLeftSlow'),
          Type.Literal('carouselLeftFast'),
          Type.Literal('carouselRight'),
          Type.Literal('carouselRightSlow'),
          Type.Literal('carouselRightFast'),
          Type.Literal('carouselUp'),
          Type.Literal('carouselUpSlow'),
          Type.Literal('carouselUpFast'),
          Type.Literal('carouselDown'),
          Type.Literal('carouselDownSlow'),
          Type.Literal('carouselDownFast'),
          Type.Literal('shuffleTopRight'),
          Type.Literal('shuffleTopRightSlow'),
          Type.Literal('shuffleTopRightFast'),
          Type.Literal('shuffleRightTop'),
          Type.Literal('shuffleRightTopSlow'),
          Type.Literal('shuffleRightTopFast'),
          Type.Literal('shuffleRightBottom'),
          Type.Literal('shuffleRightBottomSlow'),
          Type.Literal('shuffleRightBottomFast'),
          Type.Literal('shuffleBottomRight'),
          Type.Literal('shuffleBottomRightSlow'),
          Type.Literal('shuffleBottomRightFast'),
          Type.Literal('shuffleBottomLeft'),
          Type.Literal('shuffleBottomLeftSlow'),
          Type.Literal('shuffleBottomLeftFast'),
          Type.Literal('shuffleLeftBottom'),
          Type.Literal('shuffleLeftBottomSlow'),
          Type.Literal('shuffleLeftBottomFast'),
          Type.Literal('shuffleLeftTop'),
          Type.Literal('shuffleLeftTopSlow'),
          Type.Literal('shuffleLeftTopFast'),
          Type.Literal('shuffleTopLeft'),
          Type.Literal('shuffleTopLeftSlow'),
          Type.Literal('shuffleTopLeftFast'),
          Type.Literal('zoom'),
        ],
        {
          description:
            'The transition out. Available transitions are:\n  <ul>\n    <li>`fade` - fade out</li>\n    <li>`reveal` - reveal from right to left</li>\n    <li>`wipeLeft` - fade across screen to the left</li>\n    <li>`wipeRight` - fade across screen to the right</li>\n    <li>`slideLeft` - move slightly left and fade out</li>\n    <li>`slideRight` - move slightly right and fade out</li>\n    <li>`slideUp` - move slightly up and fade out</li>\n    <li>`slideDown` - move slightly down and fade out</li>\n    <li>`carouselLeft` - slide out from right to left</li>\n    <li>`carouselRight` - slide out from left to right</li>\n    <li>`carouselUp` - slide out from bottom to top</li>\n    <li>`carouselDown` - slide out from top  to bottom</li>\n    <li>`shuffleTopRight` - rotate out from top right</li>\n    <li>`shuffleRightTop` - rotate out from right top</li>\n    <li>`shuffleRightBottom` - rotate out from right bottom</li>\n    <li>`shuffleBottomRight` - rotate out from bottom right</li>\n    <li>`shuffleBottomLeft` - rotate out from bottom left</li>\n    <li>`shuffleLeftBottom` - rotate out from left bottom</li>\n    <li>`shuffleLeftTop` - rotate out from left top</li>\n    <li>`shuffleTopLeft` - rotate out from top left</li>\n    <li>`zoom` - fast zoom out</li>\n  </ul>\nThe transition speed can also be controlled by appending `Fast` or `Slow` to the transition, e.g. `fadeFast` or `CarouselLeftSlow`.',
        },
      ),
    ),
  },
  {
    ref: 'Transition',
    description: 'In and out transitions for a clip - i.e. fade in and fade out',
  },
)

export type Transition = Static<typeof TransitionSchema>

export const ClipSchema = Type.Object(
  {
    asset: Type.Union(
      [
        VideoAssetSchema,
        ImageAssetSchema,
        TitleAssetSchema,
        HtmlAssetSchema,
        AudioAssetSchema,
        LumaAssetSchema,
      ],
      {
        description:
          'The type of asset to display for the duration of this Clip. Value must be one of <b>TitleAsset</b>, <b>ImageAsset</b>, <b>VideoAsset</b>, <b>HtmlAsset</b>, <b>AudioAsset</b> or <b>LumaAsset</b>',
      },
    ),
    effect: Type.Optional(
      Type.Union(
        [
          Type.Literal('zoomIn'),
          Type.Literal('zoomOut'),
          Type.Literal('slideLeft'),
          Type.Literal('slideRight'),
          Type.Literal('slideUp'),
          Type.Literal('slideDown'),
        ],
        {
          description:
            'A motion effect to apply to the Clip. <ul>\n  <li>`zoomIn` - slow zoom in</li>\n  <li>`zoomOut` - slow zoom out</li>\n  <li>`slideLeft` - slow slide (pan) left</li>\n  <li>`slideRight` - slow slide (pan) right</li>\n  <li>`slideUp` - slow slide (pan) up</li>\n  <li>`slideDown` - slow slide (pan) down</li>\n</ul>',
        },
      ),
    ),
    filter: Type.Optional(
      Type.Union(
        [
          Type.Literal('boost'),
          Type.Literal('contrast'),
          Type.Literal('darken'),
          Type.Literal('greyscale'),
          Type.Literal('lighten'),
          Type.Literal('muted'),
          Type.Literal('negative'),
        ],
        {
          description:
            'A filter effect to apply to the Clip. <ul>\n  <li>`boost` - boost contrast and saturation</li>\n  <li>`contrast` - increase contrast</li>\n  <li>`darken` - darken the scene</li>\n  <li>`greyscale` - remove colour</li>\n  <li>`lighten` - lighten the scene</li>\n  <li>`muted` - reduce saturation and contrast</li>\n  <li>`invert` - invert colors</li>\n</ul>',
          examples: ['greyscale'],
        },
      ),
    ),
    fit: Type.Optional(
      Type.Union(
        [
          Type.Literal('cover'),
          Type.Literal('contain'),
          Type.Literal('crop'),
          Type.Literal('none'),
        ],
        {
          description:
            'Set how the asset should be scaled to fit the viewport using one of the following options: \n  <ul>\n    <li>`cover` - stretch the asset to fill the viewport without maintaining the aspect ratio.</li>\n    <li>`contain` - fit the entire asset within the viewport while maintaining the original aspect ratio.</li>\n    <li>`crop` - scale the asset to fill the viewport while maintaining the aspect ratio. The asset will be cropped if it exceeds the bounds of the viewport.</li>\n    <li>`none` - preserves the original asset dimensions and does not apply any scaling.</li>\n  </ul>',
          default: 'crop',
        },
      ),
    ),
    length: Type.Number({
      description: 'The length, in seconds, the Clip should play for.',
      examples: [5],
    }),
    offset: Type.Optional(OffsetSchema),
    opacity: Type.Optional(
      Type.Number({
        description: 'Sets the opacity of the Clip where 1 is opaque and 0 is transparent.',
        default: 1,
      }),
    ),
    position: Type.Optional(
      Type.Union(
        [
          Type.Literal('top'),
          Type.Literal('topRight'),
          Type.Literal('right'),
          Type.Literal('bottomRight'),
          Type.Literal('bottom'),
          Type.Literal('bottomLeft'),
          Type.Literal('left'),
          Type.Literal('topLeft'),
          Type.Literal('center'),
        ],
        {
          description:
            'Place the asset in one of nine predefined positions of the viewport. This is most effective for when the asset is scaled and you want to position the element to a specific position. <ul>\n  <li>`top` - top (center)</li>\n  <li>`topRight` - top right</li>\n  <li>`right` - right (center)</li>\n  <li>`bottomRight` - bottom right</li>\n  <li>`bottom` - bottom (center)</li>\n  <li>`bottomLeft` - bottom left</li>\n  <li>`left` - left (center)</li>\n  <li>`topLeft` - top left</li>\n  <li>`center` - center</li>\n</ul>',
          default: 'center',
        },
      ),
    ),
    scale: Type.Optional(
      Type.Number({
        description:
          'Scale the asset to a fraction of the viewport size - i.e. setting the scale to 0.5 will scale asset to half the size of the viewport. This is useful for picture-in-picture video and  scaling images such as logos and watermarks.',
        examples: [0],
      }),
    ),
    start: Type.Number({
      description: 'The start position of the Clip on the timeline, in seconds.',
      examples: [2],
    }),
    transition: Type.Optional(TransitionSchema),
  },
  {
    ref: 'Clip',
    description:
      'A clip is a container for a specific type of asset, i.e. a title, image, video, audio or html. You use a Clip to define when an asset will display on the timeline, how long it will play for and transitions, filters and effects to apply to it.',
  },
)

export type Clip = Static<typeof ClipSchema>

export const ShotstackDestinationSchema = Type.Object(
  {
    exclude: Type.Optional(
      Type.Boolean({
        description:
          'Set to `true` to opt-out from the Shotstack hosting and CDN service. All files must be downloaded within 24 hours of rendering.',
        examples: [false],
        default: false,
      }),
    ),
    provider: Type.Optional(
      Type.String({
        description:
          'The destination to send rendered assets to - set to `shotstack` for Shotstack hosting and CDN.',
        examples: ['shotstack'],
        default: 'shotstack',
      }),
    ),
  },
  {
    ref: 'ShotstackDestination',
    description:
      'Send rendered assets to the Shotstack hosting and CDN service. This destination is enabled by default.',
  },
)

export type ShotstackDestination = Static<typeof ShotstackDestinationSchema>

export const PosterSchema = Type.Object(
  {
    capture: Type.Number({
      description:
        'The point on the timeline in seconds to capture a single frame to use as the poster image.',
      examples: [1],
    }),
  },
  {
    ref: 'Poster',
    description:
      'Generate a poster image for the video at a specific point from the timeline. The poster image size will match the size of the output video.',
  },
)

export type Poster = Static<typeof PosterSchema>

export const RangeSchema = Type.Object(
  {
    length: Type.Optional(
      Type.Number({
        minimum: 0,
        description:
          'The length of the portion of the video or audio to render - i.e. render 6 seconds of the video.',
        examples: [6],
      }),
    ),
    start: Type.Optional(
      Type.Number({
        minimum: 0,
        description:
          'The point on the timeline, in seconds, to start the render from - i.e. start at second 3.',
        examples: [3],
      }),
    ),
  },
  {
    ref: 'Range',
    description:
      'Specify a time range to render, i.e. to render only a portion of a video or audio file. Omit this setting to  export the entire video. Range can also be used to render a frame at a specific time point - setting a range and output format as `jpg` will output a single frame image at the range `start` point.',
  },
)

export type Range = Static<typeof RangeSchema>

export const SizeSchema = Type.Object(
  {
    height: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 4096,
        description:
          'Set a custom height for the video or image file. Value must be divisible by 2. Maximum video height is 1920px, maximum image height is 4096px.',
        examples: [800],
      }),
    ),
    width: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 4096,
        description:
          'Set a custom width for the video or image file. Value must be divisible by 2. Maximum video width is 1920px, maximum image width is 4096px.',
        examples: [1200],
      }),
    ),
  },
  {
    ref: 'Size',
    description:
      'Set a custom size for a video or image. When using a custom size omit the `resolution` and `aspectRatio`. Custom sizes must be divisible by 2 based on the encoder specifications.',
  },
)

export type Size = Static<typeof SizeSchema>

export const ThumbnailSchema = Type.Object(
  {
    capture: Type.Number({
      description:
        'The point on the timeline in seconds to capture a single frame to use as the thumbnail image.',
      examples: [1],
    }),
    scale: Type.Number({
      description:
        'Scale the thumbnail size to a fraction of the viewport size - i.e. setting the scale to 0.5 will scale  the thumbnail to half the size of the viewport.',
      examples: [0.3],
    }),
  },
  {
    ref: 'Thumbnail',
    description:
      'Generate a thumbnail image for the video or image at a specific point from the timeline.',
  },
)

export type Thumbnail = Static<typeof ThumbnailSchema>

export const OutputSchema = Type.Object(
  {
    aspectRatio: Type.Optional(
      Type.Union(
        [
          Type.Literal('16:9'),
          Type.Literal('9:16'),
          Type.Literal('1:1'),
          Type.Literal('4:5'),
          Type.Literal('4:3'),
        ],
        {
          description:
            'The aspect ratio (shape) of the video or image. Useful for social media output formats. Options are: <ul>\n  <li>`16:9` - regular landscape/horizontal aspect ratio (default)</li>\n  <li>`9:16` - vertical/portrait aspect ratio</li>\n  <li>`1:1` - square aspect ratio</li>\n  <li>`4:5` - short vertical/portrait aspect ratio</li>\n  <li>`4:3` - legacy TV aspect ratio</li>\n</ul>',
          examples: ['16:9'],
        },
      ),
    ),
    destinations: Type.Optional(
      Type.Array(Type.Union([ShotstackDestinationSchema]), {
        description:
          'A destination is a location where output files can be sent to for serving or hosting. By default all rendered assets are automatically sent to the Shotstack hosting destination. [DestinationShotstack](/#tocs_shotstackdestination) is currently the only option with plans to add more in the future such as S3, YouTube, Vimeo and Mux. If you do not require hosting you can opt-out using the  `exclude` property.',
      }),
    ),
    format: Type.Union(
      [
        Type.Literal('mp4'),
        Type.Literal('gif'),
        Type.Literal('mp3'),
        Type.Literal('jpg'),
        Type.Literal('png'),
        Type.Literal('bmp'),
      ],
      {
        description:
          'The output format and type of media file to generate. <ul>\n  <li>`mp4` - mp4 video file</li>\n  <li>`gif` - animated gif</li>\n  <li>`jpg` - jpg image file</li>\n  <li>`png` - png image file</li>\n  <li>`bmp` - bmp image file</li>\n  <li>`mp3` - mp3 audio file (audio only)</li>\n</ul>',
        examples: ['mp4'],
      },
    ),
    fps: Type.Optional(
      Type.Union(
        [Type.Literal(12), Type.Literal(15), Type.Literal(24), Type.Literal(25), Type.Literal(30)],
        {
          description:
            'Override the default frames per second. Useful for when the source footage is recorded at 30fps, i.e. on  mobile devices. Lower frame rates can be used to add cinematic quality (24fps) or to create smaller file size/faster render times or animated gifs (12 or 15fps). Default is 25fps. <ul>\n  <li>`12` - 12fps</li>\n  <li>`15` - 15fps</li>\n  <li>`24` - 24fps</li>\n  <li>`25` - 25fps</li>\n  <li>`30` - 30fps</li>\n</ul>',
          examples: [25],
          default: 25,
        },
      ),
    ),
    poster: Type.Optional(PosterSchema),
    quality: Type.Optional(
      Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')], {
        description:
          'Adjust the output quality of the video, image or audio. Adjusting quality affects  render speed, download speeds and storage requirements due to file size. The default `medium` provides the most optimized choice for all three  factors. <ul>\n  <li>`low` - slightly reduced quality, smaller file size</li>\n  <li>`medium` - optimized quality, render speeds and file size</li>\n  <li>`high` - slightly increased quality, larger file size</li>\n</ul>',
        examples: ['medium'],
        default: 'medium',
      }),
    ),
    range: Type.Optional(RangeSchema),
    resolution: Type.Optional(
      Type.Union(
        [
          Type.Literal('preview'),
          Type.Literal('mobile'),
          Type.Literal('sd'),
          Type.Literal('hd'),
          Type.Literal('1080'),
        ],
        {
          description:
            'The output resolution of the video or image. <ul>\n  <li>`preview` - 512px x 288px @ 15fps</li>\n  <li>`mobile` - 640px x 360px @ 25fps</li>\n  <li>`sd` - 1024px x 576px @ 25fps</li>\n  <li>`hd` - 1280px x 720px @ 25fps</li>\n  <li>`1080` - 1920px x 1080px @ 25fps</li>\n</ul>',
          examples: ['sd'],
        },
      ),
    ),
    scaleTo: Type.Optional(
      Type.Union(
        [
          Type.Literal('preview'),
          Type.Literal('mobile'),
          Type.Literal('sd'),
          Type.Literal('hd'),
          Type.Literal('1080'),
        ],
        {
          description:
            'Override the resolution and scale the video or image to render at a different size. When using scaleTo the asset should be edited at the resolution dimensions, i.e. use font sizes that look best at HD, then use scaleTo to output the file at SD and the text will be scaled to the correct size. This is useful if you want to create multiple asset sizes. <ul>\n  <li>`preview` - 512px x 288px @ 15fps</li>\n  <li>`mobile` - 640px x 360px @ 25fps</li>\n  <li>`sd` - 1024px x 576px @25fps</li>\n  <li>`hd` - 1280px x 720px @25fps</li>\n  <li>`1080` - 1920px x 1080px @25fps</li>\n</ul>',
        },
      ),
    ),
    size: Type.Optional(SizeSchema),
    thumbnail: Type.Optional(ThumbnailSchema),
  },
  { ref: 'Output', description: 'The output format, render range and type of media to generate.' },
)

export type Output = Static<typeof OutputSchema>

export const FontSchema = Type.Object(
  {
    src: Type.String({
      description:
        'The URL of the font file. The URL must be publicly accessible or include credentials.',
      examples: ['https://s3-ap-northeast-1.amazonaws.com/my-bucket/open-sans.ttf'],
    }),
  },
  {
    ref: 'Font',
    description:
      'Download a custom font to use with the HTML asset type, using the font name in the CSS or font tag. See our [custom fonts](https://shotstack.io/learn/html-custom-fonts/) getting started guide for more details.',
  },
)

export type Font = Static<typeof FontSchema>

export const SoundtrackSchema = Type.Object(
  {
    effect: Type.Optional(
      Type.Union([Type.Literal('fadeIn'), Type.Literal('fadeOut'), Type.Literal('fadeInFadeOut')], {
        description:
          'The effect to apply to the audio file <ul>\n  <li>`fadeIn` - fade volume in only</li>\n  <li>`fadeOut` - fade volume out only</li>\n  <li>`fadeInFadeOut` - fade volume in and out</li>\n</ul>',
      }),
    ),
    src: Type.String({
      description:
        'The URL of the mp3 audio file. The URL must be publicly accessible or include credentials.',
      examples: ['https://s3-ap-northeast-1.amazonaws.com/my-bucket/music.mp3'],
    }),
    volume: Type.Optional(
      Type.Number({
        description:
          'Set the volume for the soundtrack between 0 and 1 where 0 is muted and 1 is full volume (defaults to 1).',
        default: 1,
      }),
    ),
  },
  {
    ref: 'Soundtrack',
    description:
      'A music or audio file in mp3 format that plays for the duration of the rendered video or the length of the audio file, which ever is shortest.',
  },
)

export type Soundtrack = Static<typeof SoundtrackSchema>

export const TrackSchema = Type.Object(
  {
    clips: Type.Array(ClipSchema, {
      description: 'An array of Clips comprising of TitleClip, ImageClip or VideoClip.',
    }),
  },
  {
    ref: 'Track',
    description:
      'A track contains an array of clips. Tracks are layered on top of each other in the order in the array. The top most track will render on top of those below it.',
  },
)

export type Track = Static<typeof TrackSchema>

export const TimelineSchema = Type.Object(
  {
    background: Type.Optional(
      Type.String({
        description:
          'A hexadecimal value for the timeline background colour. Defaults to #000000 (black).',
        default: '#000000',
      }),
    ),
    cache: Type.Optional(
      Type.Boolean({
        description:
          'Disable the caching of ingested source footage and assets. See  [caching](https://shotstack.gitbook.io/docs/guides/architecting-an-application/caching) for more details.',
        default: true,
      }),
    ),
    fonts: Type.Optional(
      Type.Array(FontSchema, {
        description: 'An array of custom fonts to be downloaded for use by the HTML assets.',
      }),
    ),
    soundtrack: Type.Optional(SoundtrackSchema),
    tracks: Type.Array(TrackSchema, {
      description:
        'A timeline consists of an array of tracks, each track containing clips. Tracks are layered on top of each other in the same order they are added to the array with the top most track layered over the top of those below it. Ensure that a track containing titles is the top most track so that it is displayed above videos and images.',
    }),
  },
  {
    ref: 'Timeline',
    description:
      'A timeline represents the contents of a video edit over time, an audio edit over time, in seconds, or an image layout. A timeline consists of layers called tracks. Tracks are composed of titles, images, audio, html or video segments referred to as clips which are placed along the track at specific starting point and lasting for a specific amount of time.',
  },
)

export type Timeline = Static<typeof TimelineSchema>

export const EditSchema = Type.Object(
  {
    callback: Type.Optional(
      Type.String({
        description:
          'An optional webhook callback URL used to receive status notifications when a render completes or fails. See [webhooks](https://shotstack.gitbook.io/docs/guides/architecting-an-application/webhooks) for  more details.',
        examples: ['https://my-server.com/callback.php'],
      }),
    ),
    disk: Type.Optional(
      Type.Union([Type.Literal('local'), Type.Literal('mount')], {
        description:
          'The disk type to use for storing footage and assets for each render. See [disk types](https://shotstack.gitbook.io/docs/guides/architecting-an-application/disk-types) for more details. <ul>\n  <li>`local` - optimized for high speed rendering with up to 512MB storage</li>\n  <li>`mount` - optimized for larger file sizes and longer videos with 5GB for source footage and 512MB for output render</li>\n</ul>',
        default: 'local',
      }),
    ),
    output: OutputSchema,
    timeline: TimelineSchema,
  },
  {
    ref: 'Edit',
    description:
      'An edit defines the arrangement of a video on a timeline, an audio edit or an image design and the output format.',
  },
)

export type Edit = Static<typeof EditSchema>

export const QueuedResponseDataSchema = Type.Object(
  {
    id: Type.String({
      description: 'The id of the render task in UUID format.',
      examples: ['2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7'],
    }),
    message: Type.String({
      description: 'Success response message or error details.',
      examples: ['Render Successfully Queued'],
    }),
  },
  {
    ref: 'QueuedResponseData',
    description: 'The response data returned with the [QueuedResponse](#tocs_queuedresponse).',
  },
)

export type QueuedResponseData = Static<typeof QueuedResponseDataSchema>

export const QueuedResponseSchema = Type.Object(
  {
    message: Type.String({
      description: '`Created`, `Bad Request` or an error message.',
      examples: ['Created'],
    }),
    response: QueuedResponseDataSchema,
    success: Type.Boolean({
      description: '`true` if successfully queued, else `false`.',
      examples: [true],
    }),
  },
  {
    ref: 'QueuedResponse',
    description:
      'The response received after a [render request](#render-asset) is submitted. The render task is queued for rendering and a unique render id is returned.',
  },
)

export type QueuedResponse = Static<typeof QueuedResponseSchema>

export const RenderResponseDataSchema = Type.Object(
  {
    created: Type.String({
      description: 'The time the render task was initially queued.',
      examples: ['2020-10-30T09:42:29.446Z'],
    }),
    data: EditSchema,
    duration: Type.Optional(
      Type.Number({ description: 'The output video or audio length in seconds.', examples: [8.5] }),
    ),
    error: Type.Optional(
      Type.String({
        description: 'An error message, only displayed if an error occurred.',
        examples: [''],
      }),
    ),
    id: Type.String({
      description: 'The id of the render task in UUID format.',
      examples: ['2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7'],
    }),
    owner: Type.String({
      description: 'The owner id of the render task.',
      examples: ['5ca6hu7s9k'],
    }),
    plan: Type.Optional(
      Type.String({ description: 'The customer subscription plan.', examples: ['basic'] }),
    ),
    poster: Type.Optional(
      Type.String({
        description:
          'The URL of the poster image if requested. This will only be available if status is done.',
        examples: [
          'https://shotstack-api-v1-output.s3-ap-southeast-2.amazonaws.com/5ca6hu7s9k/2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7-poster.jpg',
        ],
      }),
    ),
    renderTime: Type.Optional(
      Type.Number({
        description: 'The time taken to render the asset in milliseconds.',
        examples: [9433.44],
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('queued'),
        Type.Literal('fetching'),
        Type.Literal('rendering'),
        Type.Literal('saving'),
        Type.Literal('done'),
        Type.Literal('failed'),
      ],
      {
        description:
          'The status of the render task. <ul>\n  <li>`queued` - render is queued waiting to be rendered</li>\n  <li>`fetching` - assets are being fetched</li>\n  <li>`rendering` - the asset is being rendered</li>\n  <li>`saving` - the final asset is being saved to storage</li>\n  <li>`done` - the asset is ready to be downloaded</li>\n  <li>`failed` - there was an error rendering the asset</li>\n</ul>',
        examples: ['done'],
      },
    ),
    thumbnail: Type.Optional(
      Type.String({
        description:
          'The URL of the thumbnail image if requested. This will only be available if status is done.',
        examples: [
          'https://shotstack-api-v1-output.s3-ap-southeast-2.amazonaws.com/5ca6hu7s9k/2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7-thumb.jpg',
        ],
      }),
    ),
    updated: Type.String({
      description: 'The time the render status was last updated.',
      examples: ['2020-10-30T09:42:39.168Z'],
    }),
    url: Type.Optional(
      Type.String({
        description:
          'The URL of the final asset. This will only be available if status is done. This is a temporary URL and will be deleted after 24 hours. By default all assets are copied to the Shotstack hosting and CDN destination.',
        examples: [
          'https://shotstack-api-v1-output.s3-ap-southeast-2.amazonaws.com/5ca6hu7s9k/2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7.mp4',
        ],
      }),
    ),
  },
  {
    ref: 'RenderResponseData',
    description:
      'The response data returned with the [RenderResponse](#tocs_renderresponse) including status and URL.',
  },
)

export type RenderResponseData = Static<typeof RenderResponseDataSchema>

export const RenderResponseSchema = Type.Object(
  {
    message: Type.String({ description: '`OK` or an error message.', examples: ['OK'] }),
    response: RenderResponseDataSchema,
    success: Type.Boolean({
      description: '`true` if status available, else `false`.',
      examples: [true],
    }),
  },
  {
    ref: 'RenderResponse',
    description:
      'The response received after a [render status request](#get-render-status) is submitted. The response includes  details about status of a render and the output URL.',
  },
)

export type RenderResponse = Static<typeof RenderResponseSchema>

export const DeveloperKeySecurityScheme = {
  description:
    'Set the **x-api-key** header with your provided key for the correct environment (v1 or stage). Include the header in all calls to the API that are secured with a key.',
  in: 'header',
  name: 'x-api-key',
  type: 'apiKey',
}
