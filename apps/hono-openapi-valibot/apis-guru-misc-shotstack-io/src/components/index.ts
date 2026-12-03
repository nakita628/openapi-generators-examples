import * as v from 'valibot'

export const AssetResponseAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        created: v.pipe(
          v.string(),
          v.description('The time the asset was created.'),
          v.metadata({ examples: ['2021-06-30T09:42:29.446Z'] }),
        ),
        filename: v.pipe(
          v.string(),
          v.description('The asset file name.'),
          v.metadata({ examples: ['2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7.mp4'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The unique id of the hosted asset in UUID format.'),
          v.metadata({ examples: ['a4482cbf-e321-42a2-ac8b-947d26886840'] }),
        ),
        owner: v.pipe(
          v.string(),
          v.description('The owner id of the render task.'),
          v.metadata({ examples: ['5ca6hu7s9k'] }),
        ),
        region: v.pipe(
          v.string(),
          v.description('The region the asset is hosted, currently only `au` (Australia).'),
          v.metadata({ examples: ['au'] }),
        ),
        renderId: v.pipe(
          v.string(),
          v.description(
            'The original render id that created the asset in UUID format. Multiple assets can share the same render id.',
          ),
          v.metadata({ examples: ['2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7'] }),
        ),
        status: v.pipe(
          v.picklist(['importing', 'ready', 'failed', 'deleted']),
          v.description(
            'The status of the asset. <ul>\n  <li>`importing` - the asset is being copied to the hosting service</li>\n  <li>`ready` - the asset is ready to be served to users</li>\n  <li>`failed` - the asset failed to copy or delete</li>\n  <li>`deleted` - the asset has been deleted</li>\n</ul>',
          ),
          v.metadata({ examples: ['ready'] }),
        ),
        updated: v.pipe(
          v.string(),
          v.description('The time the asset status was last updated.'),
          v.metadata({ examples: ['2021-06-30T09:42:30.168Z'] }),
        ),
        url: v.pipe(
          v.string(),
          v.description('The asset file name.'),
          v.metadata({
            examples: [
              'https://cdn.shotstack.io/au/v1/5ca6hu7s9k/2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7.mp4',
            ],
          }),
        ),
      }),
    ),
    v.description('The list of asset attributes and their values.'),
  ),
  v.metadata({ ref: 'AssetResponseAttributes' }),
)

export type AssetResponseAttributes = v.InferOutput<typeof AssetResponseAttributesSchema>

export const AssetResponseDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attributes: v.pipe(
          AssetResponseAttributesSchema,
          v.description(
            'The asset attributes including render id, url, filename, file size, etc...',
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description('The type of resource, in this case it is an assets.'),
          v.metadata({ examples: ['asset'] }),
        ),
      }),
    ),
    v.description('The type of resource (an asset) and attributes of the asset.'),
  ),
  v.metadata({ ref: 'AssetResponseData' }),
)

export type AssetResponseData = v.InferOutput<typeof AssetResponseDataSchema>

export const AssetRenderResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data: v.pipe(
          v.array(AssetResponseDataSchema),
          v.description('An array of asset resources grouped by render id.'),
        ),
      }),
    ),
    v.description(
      'The response returned by the Serve API [get asset by render id](#get-asset-by-render-id) request. The response  is an array of asset resources, including video, image, audio, thumbnail and poster image. The response follows  the [json:api](https://jsonapi.org/) specification.',
    ),
  ),
  v.metadata({ ref: 'AssetRenderResponse' }),
)

export type AssetRenderResponse = v.InferOutput<typeof AssetRenderResponseSchema>

export const AssetResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ data: v.pipe(AssetResponseDataSchema, v.description('An asset resource.')) }),
    ),
    v.description(
      'The response returned by the Serve API [get asset](#get-asset) request. Includes details of a hosted video, image, audio file, thumbnail or poster image. The response follows the [json:api](https://jsonapi.org/) specification.',
    ),
  ),
  v.metadata({ ref: 'AssetResponse' }),
)

export type AssetResponse = v.InferOutput<typeof AssetResponseSchema>

export const AudioAssetSchema = v.pipe(
  v.pipe(
    v.object({
      effect: v.optional(
        v.pipe(
          v.picklist(['fadeIn', 'fadeOut', 'fadeInFadeOut']),
          v.description(
            'The effect to apply to the audio asset <ul>\n  <li>`fadeIn` - fade volume in only</li>\n  <li>`fadeOut` - fade volume out only</li>\n  <li>`fadeInFadeOut` - fade volume in and out</li>\n</ul>',
          ),
        ),
      ),
      src: v.pipe(
        v.string(),
        v.description(
          'The audio source URL. The URL must be publicly accessible or include credentials.',
        ),
        v.metadata({ examples: ['https://s3-ap-northeast-1.amazonaws.com/my-bucket/sound.mp3'] }),
      ),
      trim: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The start trim point of the audio clip, in seconds (defaults to 0). Audio will start from the in trim point. The audio will play until the file ends or the Clip length is reached.',
          ),
        ),
      ),
      type: v.pipe(
        v.optional(v.string(), 'audio'),
        v.description('The type of asset - set to `audio` for audio assets.'),
      ),
      volume: v.pipe(
        v.optional(v.number(), 1),
        v.description(
          'Set the volume for the audio clip between 0 and 1 where 0 is muted and 1 is full volume (defaults to 1).',
        ),
      ),
    }),
    v.description(
      'The AudioAsset is used to add sound effects and audio at specific intervals on the timeline. The src must be a publicly accessible URL to an audio resource such  as an mp3 file.',
    ),
  ),
  v.metadata({ ref: 'AudioAsset' }),
)

export type AudioAsset = v.InferOutput<typeof AudioAssetSchema>

export const CropSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bottom: v.pipe(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
            v.maxValue(1),
          ),
          v.description('Crop from the bottom of the asset'),
          v.metadata({ examples: [0.15] }),
        ),
        left: v.pipe(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
            v.maxValue(1),
          ),
          v.description('Crop from the left of the asset'),
        ),
        right: v.pipe(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
            v.maxValue(1),
          ),
          v.description('Crop from the left of the asset'),
        ),
        top: v.pipe(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
            v.maxValue(1),
          ),
          v.description('Crop from the top of the asset'),
          v.metadata({ examples: [0.15] }),
        ),
      }),
    ),
    v.description(
      'Crop the sides of an asset by a relative amount. The size of the crop is specified using a scale between 0 and 1, relative to the screen width - i.e a left crop of 0.5 will crop half of the asset from the left, a top crop  of 0.25 will crop the top by quarter of the asset.',
    ),
  ),
  v.metadata({ ref: 'Crop' }),
)

export type Crop = v.InferOutput<typeof CropSchema>

export const VideoAssetSchema = v.pipe(
  v.pipe(
    v.object({
      crop: v.optional(CropSchema),
      src: v.pipe(
        v.string(),
        v.description(
          'The video source URL. The URL must be publicly accessible or include credentials.',
        ),
        v.metadata({ examples: ['https://s3-ap-northeast-1.amazonaws.com/my-bucket/video.mp4'] }),
      ),
      trim: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The start trim point of the video clip, in seconds (defaults to 0). Videos will start from the in trim point. The video will play until the file ends or the Clip length is reached.',
          ),
          v.metadata({ examples: [2] }),
        ),
      ),
      type: v.pipe(
        v.optional(v.string(), 'video'),
        v.description('The type of asset - set to `video` for videos.'),
      ),
      volume: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Set the volume for the video clip between 0 and 1 where 0 is muted and 1 is full volume (defaults to 0).',
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
    }),
    v.description(
      'The VideoAsset is used to create video sequences from video files. The src must be a publicly accessible URL to a video resource such as an mp4 file.',
    ),
  ),
  v.metadata({ ref: 'VideoAsset' }),
)

export type VideoAsset = v.InferOutput<typeof VideoAssetSchema>

export const ImageAssetSchema = v.pipe(
  v.pipe(
    v.object({
      crop: v.optional(CropSchema),
      src: v.pipe(
        v.string(),
        v.description(
          'The image source URL. The URL must be publicly accessible or include credentials.',
        ),
        v.metadata({ examples: ['https://s3-ap-northeast-1.amazonaws.com/my-bucket/image.jpg'] }),
      ),
      type: v.pipe(
        v.optional(v.string(), 'image'),
        v.description('The type of asset - set to `image` for images.'),
      ),
    }),
    v.description(
      'The ImageAsset is used to create video from images to compose an image. The src must be a publicly accessible URL to an image resource such as a jpg or png file.',
    ),
  ),
  v.metadata({ ref: 'ImageAsset' }),
)

export type ImageAsset = v.InferOutput<typeof ImageAssetSchema>

export const OffsetSchema = v.pipe(
  v.pipe(
    v.object({
      x: v.pipe(
        v.optional(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(-1),
            v.maxValue(1),
          ),
          0,
        ),
        v.description(
          'Offset an asset on the horizontal axis (left or right), range varies from -1 to 1. Positive numbers move the asset right, negative left. For all assets except titles the distance moved is relative to the width  of the viewport - i.e. an X offset of 0.5 will move the asset half the  screen width to the right.',
        ),
        v.metadata({ examples: [0.1] }),
      ),
      y: v.pipe(
        v.optional(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(-1),
            v.maxValue(1),
          ),
          0,
        ),
        v.description(
          'Offset an asset on the vertical axis (up or down), range varies from -1 to 1. Positive numbers move the asset up, negative down. For all assets except titles the distance moved is relative to the height  of the viewport - i.e. an Y offset of 0.5 will move the asset up half the  screen height.',
        ),
        v.metadata({ examples: [-0.2] }),
      ),
    }),
    v.description(
      'Offsets the position of an asset horizontally or vertically by a relative distance.',
    ),
  ),
  v.metadata({ ref: 'Offset' }),
)

export type Offset = v.InferOutput<typeof OffsetSchema>

export const TitleAssetSchema = v.pipe(
  v.pipe(
    v.object({
      background: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Apply a background color behind the text. Set the text color using hexadecimal color notation. Transparency is supported by setting the first two characters of the hex string (opposite to HTML),  i.e. #80ffffff will be white with 50% transparency. Omit to use transparent background.',
          ),
          v.metadata({ examples: ['#000000'] }),
        ),
      ),
      color: v.pipe(
        v.optional(v.string(), '#ffffff'),
        v.description(
          'Set the text color using hexadecimal color notation. Transparency is supported by setting the first two characters of the hex string (opposite to HTML),  i.e. #80ffffff will be white with  50% transparency.',
        ),
      ),
      offset: v.optional(
        v.pipe(
          OffsetSchema,
          v.description('Offset the location of the title relative to its position on the screen.'),
        ),
      ),
      position: v.pipe(
        v.optional(
          v.picklist([
            'top',
            'topRight',
            'right',
            'bottomRight',
            'bottom',
            'bottomLeft',
            'left',
            'topLeft',
            'center',
          ]),
          'center',
        ),
        v.description(
          'Place the title in one of nine predefined positions of the viewport. <ul>\n  <li>`top` - top (center)</li>\n  <li>`topRight` - top right</li>\n  <li>`right` - right (center)</li>\n  <li>`bottomRight` - bottom right</li>\n  <li>`bottom` - bottom (center)</li>\n  <li>`bottomLeft` - bottom left</li>\n  <li>`left` - left (center)</li>\n  <li>`topLeft` - top left</li>\n  <li>`center` - center</li>\n</ul>',
        ),
      ),
      size: v.pipe(
        v.optional(
          v.picklist(['xx-small', 'x-small', 'small', 'medium', 'large', 'x-large', 'xx-large']),
          'medium',
        ),
        v.description(
          'Set the relative size of the text using predefined sizes from xx-small to xx-large. <ul>\n  <li>`xx-small`</li>\n  <li>`x-small`</li>\n  <li>`small`</li>\n  <li>`medium`</li>\n  <li>`large`</li>\n  <li>`x-large`</li>\n  <li>`xx-large`</li>\n</ul>',
        ),
      ),
      style: v.optional(
        v.pipe(
          v.picklist([
            'minimal',
            'blockbuster',
            'vogue',
            'sketchy',
            'skinny',
            'chunk',
            'chunkLight',
            'marker',
            'future',
            'subtitle',
          ]),
          v.description(
            'Uses a preset to apply font properties and styling to the title. <ul>\n  <li>`minimal`</li>\n  <li>`blockbuster`</li>\n  <li>`vogue`</li>\n  <li>`sketchy`</li>\n  <li>`skinny`</li>\n  <li>`chunk`</li>\n  <li>`chunkLight`</li>\n  <li>`marker`</li>\n  <li>`future`</li>\n  <li>`subtitle`</li>\n</ul>',
          ),
        ),
      ),
      text: v.pipe(
        v.string(),
        v.description('The title text string - i.e. "My Title".'),
        v.metadata({ examples: ['Hello World'] }),
      ),
      type: v.pipe(
        v.optional(v.string(), 'title'),
        v.description('The type of asset - set to `title` for titles.'),
      ),
    }),
    v.description(
      'The TitleAsset clip type lets you create video titles from a text string and apply styling and positioning.',
    ),
  ),
  v.metadata({ ref: 'TitleAsset' }),
)

export type TitleAsset = v.InferOutput<typeof TitleAssetSchema>

export const HtmlAssetSchema = v.pipe(
  v.pipe(
    v.object({
      background: v.pipe(
        v.optional(v.string(), 'transparent'),
        v.description(
          'Apply a background color behind the HTML bounding box using. Set the text color using hexadecimal  color notation. Transparency is supported by setting the first two characters of the hex string  (opposite to HTML), i.e. #80ffffff will be white with 50% transparency.',
        ),
      ),
      css: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The CSS text string to apply styling to the HTML. See list of  [support CSS properties](https://shotstack.gitbook.io/docs/guides/architecting-an-application/html-support#supported-html-tags).',
          ),
          v.metadata({ examples: ['p { color: #ffffff; } b { color: #ffff00; }'] }),
        ),
      ),
      height: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Set the width of the HTML asset bounding box in pixels. Text and elements will be masked if they exceed the  height of the bounding box.',
          ),
          v.metadata({ examples: [200] }),
        ),
      ),
      html: v.pipe(
        v.string(),
        v.description(
          'The HTML text string. See list of [supported HTML tags](https://shotstack.gitbook.io/docs/guides/architecting-an-application/html-support#supported-html-tags).',
        ),
        v.metadata({ examples: ['<p>Hello <b>World</b></p>'] }),
      ),
      position: v.pipe(
        v.optional(
          v.picklist([
            'top',
            'topRight',
            'right',
            'bottomRight',
            'bottom',
            'bottomLeft',
            'left',
            'topLeft',
            'center',
          ]),
          'center',
        ),
        v.description(
          'Place the HTML in one of nine predefined positions within the HTML area. <ul>\n  <li>`top` - top (center)</li>\n  <li>`topRight` - top right</li>\n  <li>`right` - right (center)</li>\n  <li>`bottomRight` - bottom right</li>\n  <li>`bottom` - bottom (center)</li>\n  <li>`bottomLeft` - bottom left</li>\n  <li>`left` - left (center)</li>\n  <li>`topLeft` - top left</li>\n  <li>`center` - center</li>\n</ul>',
        ),
      ),
      type: v.pipe(
        v.optional(v.string(), 'html'),
        v.description('The type of asset - set to `html` for HTML.'),
      ),
      width: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Set the width of the HTML asset bounding box in pixels. Text will wrap to fill the bounding box.',
          ),
          v.metadata({ examples: [400] }),
        ),
      ),
    }),
    v.description(
      'The HtmlAsset clip type lets you create text based layout and formatting using HTML and CSS. You can also set the height and width of a bounding box for the HTML content to sit within. Text and elements will wrap within the bounding box.',
    ),
  ),
  v.metadata({ ref: 'HtmlAsset' }),
)

export type HtmlAsset = v.InferOutput<typeof HtmlAssetSchema>

export const LumaAssetSchema = v.pipe(
  v.pipe(
    v.object({
      src: v.pipe(
        v.string(),
        v.description(
          'The luma matte source URL. The URL must be publicly accessible or include credentials.',
        ),
        v.metadata({ examples: ['https://s3-ap-northeast-1.amazonaws.com/my-bucket/mask.mp4'] }),
      ),
      trim: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The start trim point of the luma matte clip, in seconds (defaults to 0). Videos will start from the in trim point. A luma matte video will play until the file ends or the Clip length is reached.',
          ),
        ),
      ),
      type: v.pipe(
        v.optional(v.string(), 'luma'),
        v.description('The type of asset - set to `luma` for luma mattes.'),
      ),
    }),
    v.description(
      'The LumaAsset is used to create luma matte masks, transitions and effects between other assets. A luma matte is a grey scale image or animated video where the black areas are transparent and the white areas solid. The luma matte animation should be provided as an mp4 video file. The src must be a publicly accessible URL to the file.',
    ),
  ),
  v.metadata({ ref: 'LumaAsset' }),
)

export type LumaAsset = v.InferOutput<typeof LumaAssetSchema>

export const TransitionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        in: v.pipe(
          v.picklist([
            'fade',
            'fadeSlow',
            'fadeFast',
            'reveal',
            'revealSlow',
            'revealFast',
            'wipeLeft',
            'wipeLeftSlow',
            'wipeLeftFast',
            'wipeRight',
            'wipeRightSlow',
            'wipeRightFast',
            'slideLeft',
            'slideLeftSlow',
            'slideLeftFast',
            'slideRight',
            'slideRightSlow',
            'slideRightFast',
            'slideUp',
            'slideUpSlow',
            'slideUpFast',
            'slideDown',
            'slideDownSlow',
            'slideDownFast',
            'carouselLeft',
            'carouselLeftSlow',
            'carouselLeftFast',
            'carouselRight',
            'carouselRightSlow',
            'carouselRightFast',
            'carouselUp',
            'carouselUpSlow',
            'carouselUpFast',
            'carouselDown',
            'carouselDownSlow',
            'carouselDownFast',
            'shuffleTopRight',
            'shuffleTopRightSlow',
            'shuffleTopRightFast',
            'shuffleRightTop',
            'shuffleRightTopSlow',
            'shuffleRightTopFast',
            'shuffleRightBottom',
            'shuffleRightBottomSlow',
            'shuffleRightBottomFast',
            'shuffleBottomRight',
            'shuffleBottomRightSlow',
            'shuffleBottomRightFast',
            'shuffleBottomLeft',
            'shuffleBottomLeftSlow',
            'shuffleBottomLeftFast',
            'shuffleLeftBottom',
            'shuffleLeftBottomSlow',
            'shuffleLeftBottomFast',
            'shuffleLeftTop',
            'shuffleLeftTopSlow',
            'shuffleLeftTopFast',
            'shuffleTopLeft',
            'shuffleTopLeftSlow',
            'shuffleTopLeftFast',
            'zoom',
          ]),
          v.description(
            'The transition in. Available transitions are:\n  <ul>\n    <li>`fade` - fade in</li>\n    <li>`reveal` - reveal from left to right</li>\n    <li>`wipeLeft` - fade across screen to the left</li>\n    <li>`wipeRight` - fade across screen to the right</li>\n    <li>`slideLeft` - move slightly left and fade in</li>\n    <li>`slideRight` - move slightly right and fade in</li>\n    <li>`slideUp` - move slightly up and fade in</li>\n    <li>`slideDown` - move slightly down and fade in</li>\n    <li>`carouselLeft` - slide in from right to left</li>\n    <li>`carouselRight` - slide in from left to right</li>\n    <li>`carouselUp` - slide in from bottom to top</li>\n    <li>`carouselDown` - slide in from top to bottom</li>\n    <li>`shuffleTopRight` - rotate in from top right</li>\n    <li>`shuffleRightTop` - rotate in from right top</li>\n    <li>`shuffleRightBottom` - rotate in from right bottom</li>\n    <li>`shuffleBottomRight` - rotate in from bottom right</li>\n    <li>`shuffleBottomLeft` - rotate in from bottom left</li>\n    <li>`shuffleLeftBottom` - rotate in from left bottom</li>\n    <li>`shuffleLeftTop` - rotate in from left top</li>\n    <li>`shuffleTopLeft` - rotate in from top left</li>\n    <li>`zoom` - fast zoom in</li>\n  </ul>\nThe transition speed can also be controlled by appending `Fast` or `Slow` to the transition, e.g. `fadeFast` or `CarouselLeftSlow`.',
          ),
        ),
        out: v.pipe(
          v.picklist([
            'fade',
            'fadeSlow',
            'fadeFast',
            'reveal',
            'revealSlow',
            'revealFast',
            'wipeLeft',
            'wipeLeftSlow',
            'wipeLeftFast',
            'wipeRight',
            'wipeRightSlow',
            'wipeRightFast',
            'slideLeft',
            'slideLeftSlow',
            'slideLeftFast',
            'slideRight',
            'slideRightSlow',
            'slideRightFast',
            'slideUp',
            'slideUpSlow',
            'slideUpFast',
            'slideDown',
            'slideDownSlow',
            'slideDownFast',
            'carouselLeft',
            'carouselLeftSlow',
            'carouselLeftFast',
            'carouselRight',
            'carouselRightSlow',
            'carouselRightFast',
            'carouselUp',
            'carouselUpSlow',
            'carouselUpFast',
            'carouselDown',
            'carouselDownSlow',
            'carouselDownFast',
            'shuffleTopRight',
            'shuffleTopRightSlow',
            'shuffleTopRightFast',
            'shuffleRightTop',
            'shuffleRightTopSlow',
            'shuffleRightTopFast',
            'shuffleRightBottom',
            'shuffleRightBottomSlow',
            'shuffleRightBottomFast',
            'shuffleBottomRight',
            'shuffleBottomRightSlow',
            'shuffleBottomRightFast',
            'shuffleBottomLeft',
            'shuffleBottomLeftSlow',
            'shuffleBottomLeftFast',
            'shuffleLeftBottom',
            'shuffleLeftBottomSlow',
            'shuffleLeftBottomFast',
            'shuffleLeftTop',
            'shuffleLeftTopSlow',
            'shuffleLeftTopFast',
            'shuffleTopLeft',
            'shuffleTopLeftSlow',
            'shuffleTopLeftFast',
            'zoom',
          ]),
          v.description(
            'The transition out. Available transitions are:\n  <ul>\n    <li>`fade` - fade out</li>\n    <li>`reveal` - reveal from right to left</li>\n    <li>`wipeLeft` - fade across screen to the left</li>\n    <li>`wipeRight` - fade across screen to the right</li>\n    <li>`slideLeft` - move slightly left and fade out</li>\n    <li>`slideRight` - move slightly right and fade out</li>\n    <li>`slideUp` - move slightly up and fade out</li>\n    <li>`slideDown` - move slightly down and fade out</li>\n    <li>`carouselLeft` - slide out from right to left</li>\n    <li>`carouselRight` - slide out from left to right</li>\n    <li>`carouselUp` - slide out from bottom to top</li>\n    <li>`carouselDown` - slide out from top  to bottom</li>\n    <li>`shuffleTopRight` - rotate out from top right</li>\n    <li>`shuffleRightTop` - rotate out from right top</li>\n    <li>`shuffleRightBottom` - rotate out from right bottom</li>\n    <li>`shuffleBottomRight` - rotate out from bottom right</li>\n    <li>`shuffleBottomLeft` - rotate out from bottom left</li>\n    <li>`shuffleLeftBottom` - rotate out from left bottom</li>\n    <li>`shuffleLeftTop` - rotate out from left top</li>\n    <li>`shuffleTopLeft` - rotate out from top left</li>\n    <li>`zoom` - fast zoom out</li>\n  </ul>\nThe transition speed can also be controlled by appending `Fast` or `Slow` to the transition, e.g. `fadeFast` or `CarouselLeftSlow`.',
          ),
        ),
      }),
    ),
    v.description('In and out transitions for a clip - i.e. fade in and fade out'),
  ),
  v.metadata({ ref: 'Transition' }),
)

export type Transition = v.InferOutput<typeof TransitionSchema>

export const ClipSchema = v.pipe(
  v.pipe(
    v.object({
      asset: v.pipe(
        v.union([
          VideoAssetSchema,
          ImageAssetSchema,
          TitleAssetSchema,
          HtmlAssetSchema,
          AudioAssetSchema,
          LumaAssetSchema,
        ]),
        v.description(
          'The type of asset to display for the duration of this Clip. Value must be one of <b>TitleAsset</b>, <b>ImageAsset</b>, <b>VideoAsset</b>, <b>HtmlAsset</b>, <b>AudioAsset</b> or <b>LumaAsset</b>',
        ),
      ),
      effect: v.optional(
        v.pipe(
          v.picklist(['zoomIn', 'zoomOut', 'slideLeft', 'slideRight', 'slideUp', 'slideDown']),
          v.description(
            'A motion effect to apply to the Clip. <ul>\n  <li>`zoomIn` - slow zoom in</li>\n  <li>`zoomOut` - slow zoom out</li>\n  <li>`slideLeft` - slow slide (pan) left</li>\n  <li>`slideRight` - slow slide (pan) right</li>\n  <li>`slideUp` - slow slide (pan) up</li>\n  <li>`slideDown` - slow slide (pan) down</li>\n</ul>',
          ),
        ),
      ),
      filter: v.optional(
        v.pipe(
          v.picklist(['boost', 'contrast', 'darken', 'greyscale', 'lighten', 'muted', 'negative']),
          v.description(
            'A filter effect to apply to the Clip. <ul>\n  <li>`boost` - boost contrast and saturation</li>\n  <li>`contrast` - increase contrast</li>\n  <li>`darken` - darken the scene</li>\n  <li>`greyscale` - remove colour</li>\n  <li>`lighten` - lighten the scene</li>\n  <li>`muted` - reduce saturation and contrast</li>\n  <li>`invert` - invert colors</li>\n</ul>',
          ),
          v.metadata({ examples: ['greyscale'] }),
        ),
      ),
      fit: v.pipe(
        v.optional(v.picklist(['cover', 'contain', 'crop', 'none']), 'crop'),
        v.description(
          'Set how the asset should be scaled to fit the viewport using one of the following options: \n  <ul>\n    <li>`cover` - stretch the asset to fill the viewport without maintaining the aspect ratio.</li>\n    <li>`contain` - fit the entire asset within the viewport while maintaining the original aspect ratio.</li>\n    <li>`crop` - scale the asset to fill the viewport while maintaining the aspect ratio. The asset will be cropped if it exceeds the bounds of the viewport.</li>\n    <li>`none` - preserves the original asset dimensions and does not apply any scaling.</li>\n  </ul>',
        ),
      ),
      length: v.pipe(
        v.number(),
        v.description('The length, in seconds, the Clip should play for.'),
        v.metadata({ examples: [5] }),
      ),
      offset: v.optional(
        v.pipe(
          OffsetSchema,
          v.description(
            'Offset the location of the asset relative to its position on the viewport. The offset distance is relative to the width of the viewport - for example an x offset of 0.5 will move the asset half the viewport width to the right.',
          ),
        ),
      ),
      opacity: v.pipe(
        v.optional(v.number(), 1),
        v.description('Sets the opacity of the Clip where 1 is opaque and 0 is transparent.'),
      ),
      position: v.pipe(
        v.optional(
          v.picklist([
            'top',
            'topRight',
            'right',
            'bottomRight',
            'bottom',
            'bottomLeft',
            'left',
            'topLeft',
            'center',
          ]),
          'center',
        ),
        v.description(
          'Place the asset in one of nine predefined positions of the viewport. This is most effective for when the asset is scaled and you want to position the element to a specific position. <ul>\n  <li>`top` - top (center)</li>\n  <li>`topRight` - top right</li>\n  <li>`right` - right (center)</li>\n  <li>`bottomRight` - bottom right</li>\n  <li>`bottom` - bottom (center)</li>\n  <li>`bottomLeft` - bottom left</li>\n  <li>`left` - left (center)</li>\n  <li>`topLeft` - top left</li>\n  <li>`center` - center</li>\n</ul>',
        ),
      ),
      scale: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Scale the asset to a fraction of the viewport size - i.e. setting the scale to 0.5 will scale asset to half the size of the viewport. This is useful for picture-in-picture video and  scaling images such as logos and watermarks.',
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      start: v.pipe(
        v.number(),
        v.description('The start position of the Clip on the timeline, in seconds.'),
        v.metadata({ examples: [2] }),
      ),
      transition: v.optional(TransitionSchema),
    }),
    v.description(
      'A clip is a container for a specific type of asset, i.e. a title, image, video, audio or html. You use a Clip to define when an asset will display on the timeline, how long it will play for and transitions, filters and effects to apply to it.',
    ),
  ),
  v.metadata({ ref: 'Clip' }),
)

export type Clip = v.InferOutput<typeof ClipSchema>

export const ShotstackDestinationSchema = v.pipe(
  v.pipe(
    v.object({
      exclude: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Set to `true` to opt-out from the Shotstack hosting and CDN service. All files must be downloaded within 24 hours of rendering.',
        ),
        v.metadata({ examples: [false] }),
      ),
      provider: v.pipe(
        v.optional(v.string(), 'shotstack'),
        v.description(
          'The destination to send rendered assets to - set to `shotstack` for Shotstack hosting and CDN.',
        ),
        v.metadata({ examples: ['shotstack'] }),
      ),
    }),
    v.description(
      'Send rendered assets to the Shotstack hosting and CDN service. This destination is enabled by default.',
    ),
  ),
  v.metadata({ ref: 'ShotstackDestination' }),
)

export type ShotstackDestination = v.InferOutput<typeof ShotstackDestinationSchema>

export const PosterSchema = v.pipe(
  v.pipe(
    v.object({
      capture: v.pipe(
        v.number(),
        v.description(
          'The point on the timeline in seconds to capture a single frame to use as the poster image.',
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
    v.description(
      'Generate a poster image for the video at a specific point from the timeline. The poster image size will match the size of the output video.',
    ),
  ),
  v.metadata({ ref: 'Poster' }),
)

export type Poster = v.InferOutput<typeof PosterSchema>

export const RangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        length: v.pipe(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
          ),
          v.description(
            'The length of the portion of the video or audio to render - i.e. render 6 seconds of the video.',
          ),
          v.metadata({ examples: [6] }),
        ),
        start: v.pipe(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
          ),
          v.description(
            'The point on the timeline, in seconds, to start the render from - i.e. start at second 3.',
          ),
          v.metadata({ examples: [3] }),
        ),
      }),
    ),
    v.description(
      'Specify a time range to render, i.e. to render only a portion of a video or audio file. Omit this setting to  export the entire video. Range can also be used to render a frame at a specific time point - setting a range and output format as `jpg` will output a single frame image at the range `start` point.',
    ),
  ),
  v.metadata({ ref: 'Range' }),
)

export type Range = v.InferOutput<typeof RangeSchema>

export const SizeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        height: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4096)),
          v.description(
            'Set a custom height for the video or image file. Value must be divisible by 2. Maximum video height is 1920px, maximum image height is 4096px.',
          ),
          v.metadata({ examples: [800] }),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4096)),
          v.description(
            'Set a custom width for the video or image file. Value must be divisible by 2. Maximum video width is 1920px, maximum image width is 4096px.',
          ),
          v.metadata({ examples: [1200] }),
        ),
      }),
    ),
    v.description(
      'Set a custom size for a video or image. When using a custom size omit the `resolution` and `aspectRatio`. Custom sizes must be divisible by 2 based on the encoder specifications.',
    ),
  ),
  v.metadata({ ref: 'Size' }),
)

export type Size = v.InferOutput<typeof SizeSchema>

export const ThumbnailSchema = v.pipe(
  v.pipe(
    v.object({
      capture: v.pipe(
        v.number(),
        v.description(
          'The point on the timeline in seconds to capture a single frame to use as the thumbnail image.',
        ),
        v.metadata({ examples: [1] }),
      ),
      scale: v.pipe(
        v.number(),
        v.description(
          'Scale the thumbnail size to a fraction of the viewport size - i.e. setting the scale to 0.5 will scale  the thumbnail to half the size of the viewport.',
        ),
        v.metadata({ examples: [0.3] }),
      ),
    }),
    v.description(
      'Generate a thumbnail image for the video or image at a specific point from the timeline.',
    ),
  ),
  v.metadata({ ref: 'Thumbnail' }),
)

export type Thumbnail = v.InferOutput<typeof ThumbnailSchema>

export const OutputSchema = v.pipe(
  v.pipe(
    v.object({
      aspectRatio: v.optional(
        v.pipe(
          v.picklist(['16:9', '9:16', '1:1', '4:5', '4:3']),
          v.description(
            'The aspect ratio (shape) of the video or image. Useful for social media output formats. Options are: <ul>\n  <li>`16:9` - regular landscape/horizontal aspect ratio (default)</li>\n  <li>`9:16` - vertical/portrait aspect ratio</li>\n  <li>`1:1` - square aspect ratio</li>\n  <li>`4:5` - short vertical/portrait aspect ratio</li>\n  <li>`4:3` - legacy TV aspect ratio</li>\n</ul>',
          ),
          v.metadata({ examples: ['16:9'] }),
        ),
      ),
      destinations: v.optional(
        v.pipe(
          v.array(v.union([ShotstackDestinationSchema])),
          v.description(
            'A destination is a location where output files can be sent to for serving or hosting. By default all rendered assets are automatically sent to the Shotstack hosting destination. [DestinationShotstack](/#tocs_shotstackdestination) is currently the only option with plans to add more in the future such as S3, YouTube, Vimeo and Mux. If you do not require hosting you can opt-out using the  `exclude` property.',
          ),
        ),
      ),
      format: v.pipe(
        v.picklist(['mp4', 'gif', 'mp3', 'jpg', 'png', 'bmp']),
        v.description(
          'The output format and type of media file to generate. <ul>\n  <li>`mp4` - mp4 video file</li>\n  <li>`gif` - animated gif</li>\n  <li>`jpg` - jpg image file</li>\n  <li>`png` - png image file</li>\n  <li>`bmp` - bmp image file</li>\n  <li>`mp3` - mp3 audio file (audio only)</li>\n</ul>',
        ),
        v.metadata({ examples: ['mp4'] }),
      ),
      fps: v.pipe(
        v.optional(
          v.union([v.literal(12), v.literal(15), v.literal(24), v.literal(25), v.literal(30)]),
          25,
        ),
        v.description(
          'Override the default frames per second. Useful for when the source footage is recorded at 30fps, i.e. on  mobile devices. Lower frame rates can be used to add cinematic quality (24fps) or to create smaller file size/faster render times or animated gifs (12 or 15fps). Default is 25fps. <ul>\n  <li>`12` - 12fps</li>\n  <li>`15` - 15fps</li>\n  <li>`24` - 24fps</li>\n  <li>`25` - 25fps</li>\n  <li>`30` - 30fps</li>\n</ul>',
        ),
        v.metadata({ examples: [25] }),
      ),
      poster: v.optional(
        v.pipe(
          PosterSchema,
          v.description('Generate a poster image from a specific point on the timeline.'),
        ),
      ),
      quality: v.pipe(
        v.optional(v.picklist(['low', 'medium', 'high']), 'medium'),
        v.description(
          'Adjust the output quality of the video, image or audio. Adjusting quality affects  render speed, download speeds and storage requirements due to file size. The default `medium` provides the most optimized choice for all three  factors. <ul>\n  <li>`low` - slightly reduced quality, smaller file size</li>\n  <li>`medium` - optimized quality, render speeds and file size</li>\n  <li>`high` - slightly increased quality, larger file size</li>\n</ul>',
        ),
        v.metadata({ examples: ['medium'] }),
      ),
      range: v.optional(RangeSchema),
      resolution: v.optional(
        v.pipe(
          v.picklist(['preview', 'mobile', 'sd', 'hd', '1080']),
          v.description(
            'The output resolution of the video or image. <ul>\n  <li>`preview` - 512px x 288px @ 15fps</li>\n  <li>`mobile` - 640px x 360px @ 25fps</li>\n  <li>`sd` - 1024px x 576px @ 25fps</li>\n  <li>`hd` - 1280px x 720px @ 25fps</li>\n  <li>`1080` - 1920px x 1080px @ 25fps</li>\n</ul>',
          ),
          v.metadata({ examples: ['sd'] }),
        ),
      ),
      scaleTo: v.optional(
        v.pipe(
          v.picklist(['preview', 'mobile', 'sd', 'hd', '1080']),
          v.description(
            'Override the resolution and scale the video or image to render at a different size. When using scaleTo the asset should be edited at the resolution dimensions, i.e. use font sizes that look best at HD, then use scaleTo to output the file at SD and the text will be scaled to the correct size. This is useful if you want to create multiple asset sizes. <ul>\n  <li>`preview` - 512px x 288px @ 15fps</li>\n  <li>`mobile` - 640px x 360px @ 25fps</li>\n  <li>`sd` - 1024px x 576px @25fps</li>\n  <li>`hd` - 1280px x 720px @25fps</li>\n  <li>`1080` - 1920px x 1080px @25fps</li>\n</ul>',
          ),
        ),
      ),
      size: v.optional(SizeSchema),
      thumbnail: v.optional(
        v.pipe(
          ThumbnailSchema,
          v.description('Generate a thumbnail image from a specific point on the timeline.'),
        ),
      ),
    }),
    v.description('The output format, render range and type of media to generate.'),
  ),
  v.metadata({ ref: 'Output' }),
)

export type Output = v.InferOutput<typeof OutputSchema>

export const FontSchema = v.pipe(
  v.pipe(
    v.object({
      src: v.pipe(
        v.string(),
        v.description(
          'The URL of the font file. The URL must be publicly accessible or include credentials.',
        ),
        v.metadata({
          examples: ['https://s3-ap-northeast-1.amazonaws.com/my-bucket/open-sans.ttf'],
        }),
      ),
    }),
    v.description(
      'Download a custom font to use with the HTML asset type, using the font name in the CSS or font tag. See our [custom fonts](https://shotstack.io/learn/html-custom-fonts/) getting started guide for more details.',
    ),
  ),
  v.metadata({ ref: 'Font' }),
)

export type Font = v.InferOutput<typeof FontSchema>

export const SoundtrackSchema = v.pipe(
  v.pipe(
    v.object({
      effect: v.optional(
        v.pipe(
          v.picklist(['fadeIn', 'fadeOut', 'fadeInFadeOut']),
          v.description(
            'The effect to apply to the audio file <ul>\n  <li>`fadeIn` - fade volume in only</li>\n  <li>`fadeOut` - fade volume out only</li>\n  <li>`fadeInFadeOut` - fade volume in and out</li>\n</ul>',
          ),
        ),
      ),
      src: v.pipe(
        v.string(),
        v.description(
          'The URL of the mp3 audio file. The URL must be publicly accessible or include credentials.',
        ),
        v.metadata({ examples: ['https://s3-ap-northeast-1.amazonaws.com/my-bucket/music.mp3'] }),
      ),
      volume: v.pipe(
        v.optional(v.number(), 1),
        v.description(
          'Set the volume for the soundtrack between 0 and 1 where 0 is muted and 1 is full volume (defaults to 1).',
        ),
      ),
    }),
    v.description(
      'A music or audio file in mp3 format that plays for the duration of the rendered video or the length of the audio file, which ever is shortest.',
    ),
  ),
  v.metadata({ ref: 'Soundtrack' }),
)

export type Soundtrack = v.InferOutput<typeof SoundtrackSchema>

export const TrackSchema = v.pipe(
  v.pipe(
    v.object({
      clips: v.pipe(
        v.array(ClipSchema),
        v.description('An array of Clips comprising of TitleClip, ImageClip or VideoClip.'),
      ),
    }),
    v.description(
      'A track contains an array of clips. Tracks are layered on top of each other in the order in the array. The top most track will render on top of those below it.',
    ),
  ),
  v.metadata({ ref: 'Track' }),
)

export type Track = v.InferOutput<typeof TrackSchema>

export const TimelineSchema = v.pipe(
  v.pipe(
    v.object({
      background: v.pipe(
        v.optional(v.string(), '#000000'),
        v.description(
          'A hexadecimal value for the timeline background colour. Defaults to #000000 (black).',
        ),
      ),
      cache: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Disable the caching of ingested source footage and assets. See  [caching](https://shotstack.gitbook.io/docs/guides/architecting-an-application/caching) for more details.',
        ),
      ),
      fonts: v.optional(
        v.pipe(
          v.array(FontSchema),
          v.description('An array of custom fonts to be downloaded for use by the HTML assets.'),
        ),
      ),
      soundtrack: v.optional(
        v.pipe(SoundtrackSchema, v.description('A music or audio soundtrack file in mp3 format.')),
      ),
      tracks: v.pipe(
        v.array(TrackSchema),
        v.description(
          'A timeline consists of an array of tracks, each track containing clips. Tracks are layered on top of each other in the same order they are added to the array with the top most track layered over the top of those below it. Ensure that a track containing titles is the top most track so that it is displayed above videos and images.',
        ),
      ),
    }),
    v.description(
      'A timeline represents the contents of a video edit over time, an audio edit over time, in seconds, or an image layout. A timeline consists of layers called tracks. Tracks are composed of titles, images, audio, html or video segments referred to as clips which are placed along the track at specific starting point and lasting for a specific amount of time.',
    ),
  ),
  v.metadata({ ref: 'Timeline' }),
)

export type Timeline = v.InferOutput<typeof TimelineSchema>

export const EditSchema = v.pipe(
  v.pipe(
    v.object({
      callback: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An optional webhook callback URL used to receive status notifications when a render completes or fails. See [webhooks](https://shotstack.gitbook.io/docs/guides/architecting-an-application/webhooks) for  more details.',
          ),
          v.metadata({ examples: ['https://my-server.com/callback.php'] }),
        ),
      ),
      disk: v.pipe(
        v.optional(v.picklist(['local', 'mount']), 'local'),
        v.description(
          'The disk type to use for storing footage and assets for each render. See [disk types](https://shotstack.gitbook.io/docs/guides/architecting-an-application/disk-types) for more details. <ul>\n  <li>`local` - optimized for high speed rendering with up to 512MB storage</li>\n  <li>`mount` - optimized for larger file sizes and longer videos with 5GB for source footage and 512MB for output render</li>\n</ul>',
        ),
      ),
      output: OutputSchema,
      timeline: TimelineSchema,
    }),
    v.description(
      'An edit defines the arrangement of a video on a timeline, an audio edit or an image design and the output format.',
    ),
  ),
  v.metadata({ ref: 'Edit' }),
)

export type Edit = v.InferOutput<typeof EditSchema>

export const QueuedResponseDataSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The id of the render task in UUID format.'),
        v.metadata({ examples: ['2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('Success response message or error details.'),
        v.metadata({ examples: ['Render Successfully Queued'] }),
      ),
    }),
    v.description('The response data returned with the [QueuedResponse](#tocs_queuedresponse).'),
  ),
  v.metadata({ ref: 'QueuedResponseData' }),
)

export type QueuedResponseData = v.InferOutput<typeof QueuedResponseDataSchema>

export const QueuedResponseSchema = v.pipe(
  v.pipe(
    v.object({
      message: v.pipe(
        v.string(),
        v.description('`Created`, `Bad Request` or an error message.'),
        v.metadata({ examples: ['Created'] }),
      ),
      response: v.pipe(
        QueuedResponseDataSchema,
        v.description('`QueuedResponseData` or an error message.'),
      ),
      success: v.pipe(
        v.boolean(),
        v.description('`true` if successfully queued, else `false`.'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description(
      'The response received after a [render request](#render-asset) is submitted. The render task is queued for rendering and a unique render id is returned.',
    ),
  ),
  v.metadata({ ref: 'QueuedResponse' }),
)

export type QueuedResponse = v.InferOutput<typeof QueuedResponseSchema>

export const RenderResponseDataSchema = v.pipe(
  v.pipe(
    v.object({
      created: v.pipe(
        v.string(),
        v.description('The time the render task was initially queued.'),
        v.metadata({ examples: ['2020-10-30T09:42:29.446Z'] }),
      ),
      data: v.pipe(EditSchema, v.description('The timeline and output data to be rendered.')),
      duration: v.optional(
        v.pipe(
          v.number(),
          v.description('The output video or audio length in seconds.'),
          v.metadata({ examples: [8.5] }),
        ),
      ),
      error: v.optional(
        v.pipe(
          v.string(),
          v.description('An error message, only displayed if an error occurred.'),
          v.metadata({ examples: [''] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The id of the render task in UUID format.'),
        v.metadata({ examples: ['2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7'] }),
      ),
      owner: v.pipe(
        v.string(),
        v.description('The owner id of the render task.'),
        v.metadata({ examples: ['5ca6hu7s9k'] }),
      ),
      plan: v.optional(
        v.pipe(
          v.string(),
          v.description('The customer subscription plan.'),
          v.metadata({ examples: ['basic'] }),
        ),
      ),
      poster: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The URL of the poster image if requested. This will only be available if status is done.',
          ),
          v.metadata({
            examples: [
              'https://shotstack-api-v1-output.s3-ap-southeast-2.amazonaws.com/5ca6hu7s9k/2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7-poster.jpg',
            ],
          }),
        ),
      ),
      renderTime: v.optional(
        v.pipe(
          v.number(),
          v.description('The time taken to render the asset in milliseconds.'),
          v.metadata({ examples: [9433.44] }),
        ),
      ),
      status: v.pipe(
        v.picklist(['queued', 'fetching', 'rendering', 'saving', 'done', 'failed']),
        v.description(
          'The status of the render task. <ul>\n  <li>`queued` - render is queued waiting to be rendered</li>\n  <li>`fetching` - assets are being fetched</li>\n  <li>`rendering` - the asset is being rendered</li>\n  <li>`saving` - the final asset is being saved to storage</li>\n  <li>`done` - the asset is ready to be downloaded</li>\n  <li>`failed` - there was an error rendering the asset</li>\n</ul>',
        ),
        v.metadata({ examples: ['done'] }),
      ),
      thumbnail: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The URL of the thumbnail image if requested. This will only be available if status is done.',
          ),
          v.metadata({
            examples: [
              'https://shotstack-api-v1-output.s3-ap-southeast-2.amazonaws.com/5ca6hu7s9k/2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7-thumb.jpg',
            ],
          }),
        ),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The time the render status was last updated.'),
        v.metadata({ examples: ['2020-10-30T09:42:39.168Z'] }),
      ),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The URL of the final asset. This will only be available if status is done. This is a temporary URL and will be deleted after 24 hours. By default all assets are copied to the Shotstack hosting and CDN destination.',
          ),
          v.metadata({
            examples: [
              'https://shotstack-api-v1-output.s3-ap-southeast-2.amazonaws.com/5ca6hu7s9k/2abd5c11-0f3d-4c6d-ba20-235fc9b8e8b7.mp4',
            ],
          }),
        ),
      ),
    }),
    v.description(
      'The response data returned with the [RenderResponse](#tocs_renderresponse) including status and URL.',
    ),
  ),
  v.metadata({ ref: 'RenderResponseData' }),
)

export type RenderResponseData = v.InferOutput<typeof RenderResponseDataSchema>

export const RenderResponseSchema = v.pipe(
  v.pipe(
    v.object({
      message: v.pipe(
        v.string(),
        v.description('`OK` or an error message.'),
        v.metadata({ examples: ['OK'] }),
      ),
      response: v.pipe(
        RenderResponseDataSchema,
        v.description('`RenderResponse` or an error message.'),
      ),
      success: v.pipe(
        v.boolean(),
        v.description('`true` if status available, else `false`.'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description(
      'The response received after a [render status request](#get-render-status) is submitted. The response includes  details about status of a render and the output URL.',
    ),
  ),
  v.metadata({ ref: 'RenderResponse' }),
)

export type RenderResponse = v.InferOutput<typeof RenderResponseSchema>

export const DeveloperKeySecurityScheme = {
  description:
    'Set the **x-api-key** header with your provided key for the correct environment (v1 or stage). Include the header in all calls to the API that are secured with a key.',
  in: 'header',
  name: 'x-api-key',
  type: 'apiKey',
}
