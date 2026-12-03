import { Elysia } from 'elysia'
import { oauth } from './modules/oauth'
import { restMethodFlickrFavoritesGetcontext } from './modules/restMethodFlickrFavoritesGetcontext'
import { restMethodFlickrFavoritesGetlist } from './modules/restMethodFlickrFavoritesGetlist'
import { restMethodFlickrGalleriesGetphotos } from './modules/restMethodFlickrGalleriesGetphotos'
import { restMethodFlickrGroupsDiscussRepliesGetinfo } from './modules/restMethodFlickrGroupsDiscussRepliesGetinfo'
import { restMethodFlickrGroupsDiscussTopicsGetinfo } from './modules/restMethodFlickrGroupsDiscussTopicsGetinfo'
import { restMethodFlickrGroupsDiscussTopicsGetlist } from './modules/restMethodFlickrGroupsDiscussTopicsGetlist'
import { restMethodFlickrGroupsGetinfo } from './modules/restMethodFlickrGroupsGetinfo'
import { restMethodFlickrGroupsPoolsGetcontext } from './modules/restMethodFlickrGroupsPoolsGetcontext'
import { restMethodFlickrGroupsPoolsGetphotos } from './modules/restMethodFlickrGroupsPoolsGetphotos'
import { restMethodFlickrPeopleGetinfo } from './modules/restMethodFlickrPeopleGetinfo'
import { restMethodFlickrPeopleGetphotos } from './modules/restMethodFlickrPeopleGetphotos'
import { restMethodFlickrPhotolistGetcontext } from './modules/restMethodFlickrPhotolistGetcontext'
import { restMethodFlickrPhotosGetcontext } from './modules/restMethodFlickrPhotosGetcontext'
import { restMethodFlickrPhotosGetexif } from './modules/restMethodFlickrPhotosGetexif'
import { restMethodFlickrPhotosGetinfo } from './modules/restMethodFlickrPhotosGetinfo'
import { restMethodFlickrPhotosGetsizes } from './modules/restMethodFlickrPhotosGetsizes'
import { restMethodFlickrPhotosLicensesGetinfo } from './modules/restMethodFlickrPhotosLicensesGetinfo'
import { restMethodFlickrPhotosSearch } from './modules/restMethodFlickrPhotosSearch'
import { restMethodFlickrPhotosetsGetcontext } from './modules/restMethodFlickrPhotosetsGetcontext'
import { restMethodFlickrPhotosetsGetlist } from './modules/restMethodFlickrPhotosetsGetlist'
import { restMethodFlickrPhotosetsGetphotos } from './modules/restMethodFlickrPhotosetsGetphotos'
import { restMethodFlickrTestEcho } from './modules/restMethodFlickrTestEcho'
import { upload } from './modules/upload'

export const app = new Elysia()
  .use(oauth)
  .use(restMethodFlickrFavoritesGetcontext)
  .use(restMethodFlickrFavoritesGetlist)
  .use(restMethodFlickrGalleriesGetphotos)
  .use(restMethodFlickrGroupsDiscussRepliesGetinfo)
  .use(restMethodFlickrGroupsDiscussTopicsGetinfo)
  .use(restMethodFlickrGroupsDiscussTopicsGetlist)
  .use(restMethodFlickrGroupsGetinfo)
  .use(restMethodFlickrGroupsPoolsGetcontext)
  .use(restMethodFlickrGroupsPoolsGetphotos)
  .use(restMethodFlickrPeopleGetinfo)
  .use(restMethodFlickrPeopleGetphotos)
  .use(restMethodFlickrPhotolistGetcontext)
  .use(restMethodFlickrPhotosGetcontext)
  .use(restMethodFlickrPhotosGetexif)
  .use(restMethodFlickrPhotosGetinfo)
  .use(restMethodFlickrPhotosGetsizes)
  .use(restMethodFlickrPhotosLicensesGetinfo)
  .use(restMethodFlickrPhotosSearch)
  .use(restMethodFlickrPhotosetsGetcontext)
  .use(restMethodFlickrPhotosetsGetlist)
  .use(restMethodFlickrPhotosetsGetphotos)
  .use(restMethodFlickrTestEcho)
  .use(upload)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
