import { Elysia, t } from 'elysia'
import {
  AudioElementSchema,
  BaseElementSchema,
  VisualElementSchema,
  AudioSchema,
  ComponentSchema,
  HtmlSchema,
  ImageSchema,
  MovieSchema,
  SceneSchema,
  TemplateSchema,
  TextSchema,
  VideoSchema,
  VoiceSchema,
} from '../../components/schemas'
import { MoviesModel } from './model'

export const movies = new Elysia()
  .model({
    AudioElement: AudioElementSchema,
    BaseElement: BaseElementSchema,
    VisualElement: VisualElementSchema,
    Audio: AudioSchema,
    Component: ComponentSchema,
    Html: HtmlSchema,
    Image: ImageSchema,
    Movie: MovieSchema,
    Scene: SceneSchema,
    Template: TemplateSchema,
    Text: TextSchema,
    Video: VideoSchema,
    Voice: VoiceSchema,
  })
  .get('/movies', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Get the status of your movies',
      description:
        'Get the status any of your movies by passing your project ID in the <code>project</code> query parameter. You can get your project ID from the response of the POST request.',
      operationId: 'getMovies',
    },
  })
  .post('/movies', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Movie',
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Create a new movie',
      description: 'Submit a new movie rendering job.',
      operationId: 'newMovie',
    },
  })
