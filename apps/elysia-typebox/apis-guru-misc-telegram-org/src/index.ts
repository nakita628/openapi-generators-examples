import { Elysia } from 'elysia'
import { addstickertoset } from './modules/addstickertoset'
import { answercallbackquery } from './modules/answercallbackquery'
import { answerinlinequery } from './modules/answerinlinequery'
import { answerprecheckoutquery } from './modules/answerprecheckoutquery'
import { answershippingquery } from './modules/answershippingquery'
import { close } from './modules/close'
import { copymessage } from './modules/copymessage'
import { createnewstickerset } from './modules/createnewstickerset'
import { deletechatphoto } from './modules/deletechatphoto'
import { deletechatstickerset } from './modules/deletechatstickerset'
import { deletemessage } from './modules/deletemessage'
import { deletestickerfromset } from './modules/deletestickerfromset'
import { deletewebhook } from './modules/deletewebhook'
import { editmessagecaption } from './modules/editmessagecaption'
import { editmessagelivelocation } from './modules/editmessagelivelocation'
import { editmessagemedia } from './modules/editmessagemedia'
import { editmessagereplymarkup } from './modules/editmessagereplymarkup'
import { editmessagetext } from './modules/editmessagetext'
import { exportchatinvitelink } from './modules/exportchatinvitelink'
import { forwardmessage } from './modules/forwardmessage'
import { getchat } from './modules/getchat'
import { getchatadministrators } from './modules/getchatadministrators'
import { getchatmember } from './modules/getchatmember'
import { getchatmemberscount } from './modules/getchatmemberscount'
import { getfile } from './modules/getfile'
import { getgamehighscores } from './modules/getgamehighscores'
import { getme } from './modules/getme'
import { getmycommands } from './modules/getmycommands'
import { getstickerset } from './modules/getstickerset'
import { getupdates } from './modules/getupdates'
import { getuserprofilephotos } from './modules/getuserprofilephotos'
import { getwebhookinfo } from './modules/getwebhookinfo'
import { kickchatmember } from './modules/kickchatmember'
import { leavechat } from './modules/leavechat'
import { logout } from './modules/logout'
import { pinchatmessage } from './modules/pinchatmessage'
import { promotechatmember } from './modules/promotechatmember'
import { restrictchatmember } from './modules/restrictchatmember'
import { sendanimation } from './modules/sendanimation'
import { sendaudio } from './modules/sendaudio'
import { sendchataction } from './modules/sendchataction'
import { sendcontact } from './modules/sendcontact'
import { senddice } from './modules/senddice'
import { senddocument } from './modules/senddocument'
import { sendgame } from './modules/sendgame'
import { sendinvoice } from './modules/sendinvoice'
import { sendlocation } from './modules/sendlocation'
import { sendmediagroup } from './modules/sendmediagroup'
import { sendmessage } from './modules/sendmessage'
import { sendphoto } from './modules/sendphoto'
import { sendpoll } from './modules/sendpoll'
import { sendsticker } from './modules/sendsticker'
import { sendvenue } from './modules/sendvenue'
import { sendvideo } from './modules/sendvideo'
import { sendvideonote } from './modules/sendvideonote'
import { sendvoice } from './modules/sendvoice'
import { setchatadministratorcustomtitle } from './modules/setchatadministratorcustomtitle'
import { setchatdescription } from './modules/setchatdescription'
import { setchatpermissions } from './modules/setchatpermissions'
import { setchatphoto } from './modules/setchatphoto'
import { setchatstickerset } from './modules/setchatstickerset'
import { setchattitle } from './modules/setchattitle'
import { setgamescore } from './modules/setgamescore'
import { setmycommands } from './modules/setmycommands'
import { setpassportdataerrors } from './modules/setpassportdataerrors'
import { setstickerpositioninset } from './modules/setstickerpositioninset'
import { setstickersetthumb } from './modules/setstickersetthumb'
import { setwebhook } from './modules/setwebhook'
import { stopmessagelivelocation } from './modules/stopmessagelivelocation'
import { stoppoll } from './modules/stoppoll'
import { unbanchatmember } from './modules/unbanchatmember'
import { unpinallchatmessages } from './modules/unpinallchatmessages'
import { unpinchatmessage } from './modules/unpinchatmessage'
import { uploadstickerfile } from './modules/uploadstickerfile'

export const app = new Elysia()
  .use(addstickertoset)
  .use(answercallbackquery)
  .use(answerinlinequery)
  .use(answerprecheckoutquery)
  .use(answershippingquery)
  .use(close)
  .use(copymessage)
  .use(createnewstickerset)
  .use(deletechatphoto)
  .use(deletechatstickerset)
  .use(deletemessage)
  .use(deletestickerfromset)
  .use(deletewebhook)
  .use(editmessagecaption)
  .use(editmessagelivelocation)
  .use(editmessagemedia)
  .use(editmessagereplymarkup)
  .use(editmessagetext)
  .use(exportchatinvitelink)
  .use(forwardmessage)
  .use(getchat)
  .use(getchatadministrators)
  .use(getchatmember)
  .use(getchatmemberscount)
  .use(getfile)
  .use(getgamehighscores)
  .use(getme)
  .use(getmycommands)
  .use(getstickerset)
  .use(getupdates)
  .use(getuserprofilephotos)
  .use(getwebhookinfo)
  .use(kickchatmember)
  .use(leavechat)
  .use(logout)
  .use(pinchatmessage)
  .use(promotechatmember)
  .use(restrictchatmember)
  .use(sendanimation)
  .use(sendaudio)
  .use(sendchataction)
  .use(sendcontact)
  .use(senddice)
  .use(senddocument)
  .use(sendgame)
  .use(sendinvoice)
  .use(sendlocation)
  .use(sendmediagroup)
  .use(sendmessage)
  .use(sendphoto)
  .use(sendpoll)
  .use(sendsticker)
  .use(sendvenue)
  .use(sendvideo)
  .use(sendvideonote)
  .use(sendvoice)
  .use(setchatadministratorcustomtitle)
  .use(setchatdescription)
  .use(setchatpermissions)
  .use(setchatphoto)
  .use(setchatstickerset)
  .use(setchattitle)
  .use(setgamescore)
  .use(setmycommands)
  .use(setpassportdataerrors)
  .use(setstickerpositioninset)
  .use(setstickersetthumb)
  .use(setwebhook)
  .use(stopmessagelivelocation)
  .use(stoppoll)
  .use(unbanchatmember)
  .use(unpinallchatmessages)
  .use(unpinchatmessage)
  .use(uploadstickerfile)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
