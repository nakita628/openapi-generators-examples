import { Elysia } from 'elysia'
import { StatSchema } from '../../components/schemas'
import { RestMethodFlickrPhotosGetexifModel } from './model'

export const restMethodFlickrPhotosGetexif = new Elysia()
  .model({ Stat: StatSchema })
  .get('/rest?method=flickr.photos.getExif', ({ query }) => { throw new Error('Not implemented') }, {
    query: RestMethodFlickrPhotosGetexifModel.getPhotoExifByIDQuery,
    response: { 200: RestMethodFlickrPhotosGetexifModel.getPhotoExifByIDResponse200 },
    detail: {
      tags: ['Public'],
      description:
        'Retrieves a list of EXIF/TIFF/GPS tags for a given photo. The calling user must have permission to view the photo.',
      operationId: 'getPhotoExifByID',
    },
  })
