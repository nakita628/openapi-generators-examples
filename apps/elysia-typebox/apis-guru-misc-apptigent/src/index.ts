import { Elysia } from 'elysia'
import { addtocollection } from './modules/addtocollection'
import { csvtojson } from './modules/csvtojson'
import { calculateabsolute } from './modules/calculateabsolute'
import { calculateaddition } from './modules/calculateaddition'
import { calculateaverage } from './modules/calculateaverage'
import { calculatecosine } from './modules/calculatecosine'
import { calculatedivision } from './modules/calculatedivision'
import { calculatelogarithm } from './modules/calculatelogarithm'
import { calculatemedian } from './modules/calculatemedian'
import { calculateminmax } from './modules/calculateminmax'
import { calculatemodulo } from './modules/calculatemodulo'
import { calculatemultiplication } from './modules/calculatemultiplication'
import { calculatenthroot } from './modules/calculatenthroot'
import { calculatepower } from './modules/calculatepower'
import { calculatesine } from './modules/calculatesine'
import { calculatesquareroot } from './modules/calculatesquareroot'
import { calculatesubtraction } from './modules/calculatesubtraction'
import { calculatesum } from './modules/calculatesum'
import { calculatetangent } from './modules/calculatetangent'
import { calculatevariance } from './modules/calculatevariance'
import { collectioncontainsnumber } from './modules/collectioncontainsnumber'
import { collectioncontainsstring } from './modules/collectioncontainsstring'
import { collectionendswithstring } from './modules/collectionendswithstring'
import { collectionstartswithstring } from './modules/collectionstartswithstring'
import { collectiontojson } from './modules/collectiontojson'
import { collectiontoxml } from './modules/collectiontoxml'
import { comparestrings } from './modules/comparestrings'
import { containsstring } from './modules/containsstring'
import { convertangle } from './modules/convertangle'
import { convertarea } from './modules/convertarea'
import { convertcase } from './modules/convertcase'
import { convertcurrency } from './modules/convertcurrency'
import { convertdistance } from './modules/convertdistance'
import { convertduration } from './modules/convertduration'
import { convertenergy } from './modules/convertenergy'
import { convertimage } from './modules/convertimage'
import { convertpower } from './modules/convertpower'
import { convertspeed } from './modules/convertspeed'
import { converttemperature } from './modules/converttemperature'
import { convertvolume } from './modules/convertvolume'
import { convertweight } from './modules/convertweight'
import { countcollection } from './modules/countcollection'
import { cropimage } from './modules/cropimage'
import { datetimedifference } from './modules/datetimedifference'
import { datetimeinfo } from './modules/datetimeinfo'
import { decodestring } from './modules/decodestring'
import { encodestring } from './modules/encodestring'
import { filetostring } from './modules/filetostring'
import { filtercollection } from './modules/filtercollection'
import { flipimage } from './modules/flipimage'
import { formatcurrency } from './modules/formatcurrency'
import { formatdatetime } from './modules/formatdatetime'
import { generateguid } from './modules/generateguid'
import { generatehash } from './modules/generatehash'
import { generateqrcode } from './modules/generateqrcode'
import { jsontocsv } from './modules/jsontocsv'
import { jsontohtml } from './modules/jsontohtml'
import { jsontoxml } from './modules/jsontoxml'
import { joinstrings } from './modules/joinstrings'
import { marketindex } from './modules/marketindex'
import { queryjson } from './modules/queryjson'
import { queryxml } from './modules/queryxml'
import { randomnumber } from './modules/randomnumber'
import { redactstring } from './modules/redactstring'
import { removefromcollection } from './modules/removefromcollection'
import { replacestring } from './modules/replacestring'
import { replacevaluesincollection } from './modules/replacevaluesincollection'
import { resizeimage } from './modules/resizeimage'
import { rotateimage } from './modules/rotateimage'
import { roundnumber } from './modules/roundnumber'
import { shortenlink } from './modules/shortenlink'
import { sortcollection } from './modules/sortcollection'
import { speechtotext } from './modules/speechtotext'
import { splitcollection } from './modules/splitcollection'
import { splitstring } from './modules/splitstring'
import { standarddeviation } from './modules/standarddeviation'
import { stockprices } from './modules/stockprices'
import { stringtofile } from './modules/stringtofile'
import { texttospeech } from './modules/texttospeech'
import { translatestring } from './modules/translatestring'
import { trimstring } from './modules/trimstring'
import { urldecode } from './modules/urldecode'
import { urlencode } from './modules/urlencode'
import { validateemail } from './modules/validateemail'
import { verifyhash } from './modules/verifyhash'
import { watermarkimage } from './modules/watermarkimage'
import { worldtime } from './modules/worldtime'
import { xmltojson } from './modules/xmltojson'

export const app = new Elysia()
  .use(addtocollection)
  .use(csvtojson)
  .use(calculateabsolute)
  .use(calculateaddition)
  .use(calculateaverage)
  .use(calculatecosine)
  .use(calculatedivision)
  .use(calculatelogarithm)
  .use(calculatemedian)
  .use(calculateminmax)
  .use(calculatemodulo)
  .use(calculatemultiplication)
  .use(calculatenthroot)
  .use(calculatepower)
  .use(calculatesine)
  .use(calculatesquareroot)
  .use(calculatesubtraction)
  .use(calculatesum)
  .use(calculatetangent)
  .use(calculatevariance)
  .use(collectioncontainsnumber)
  .use(collectioncontainsstring)
  .use(collectionendswithstring)
  .use(collectionstartswithstring)
  .use(collectiontojson)
  .use(collectiontoxml)
  .use(comparestrings)
  .use(containsstring)
  .use(convertangle)
  .use(convertarea)
  .use(convertcase)
  .use(convertcurrency)
  .use(convertdistance)
  .use(convertduration)
  .use(convertenergy)
  .use(convertimage)
  .use(convertpower)
  .use(convertspeed)
  .use(converttemperature)
  .use(convertvolume)
  .use(convertweight)
  .use(countcollection)
  .use(cropimage)
  .use(datetimedifference)
  .use(datetimeinfo)
  .use(decodestring)
  .use(encodestring)
  .use(filetostring)
  .use(filtercollection)
  .use(flipimage)
  .use(formatcurrency)
  .use(formatdatetime)
  .use(generateguid)
  .use(generatehash)
  .use(generateqrcode)
  .use(jsontocsv)
  .use(jsontohtml)
  .use(jsontoxml)
  .use(joinstrings)
  .use(marketindex)
  .use(queryjson)
  .use(queryxml)
  .use(randomnumber)
  .use(redactstring)
  .use(removefromcollection)
  .use(replacestring)
  .use(replacevaluesincollection)
  .use(resizeimage)
  .use(rotateimage)
  .use(roundnumber)
  .use(shortenlink)
  .use(sortcollection)
  .use(speechtotext)
  .use(splitcollection)
  .use(splitstring)
  .use(standarddeviation)
  .use(stockprices)
  .use(stringtofile)
  .use(texttospeech)
  .use(translatestring)
  .use(trimstring)
  .use(urldecode)
  .use(urlencode)
  .use(validateemail)
  .use(verifyhash)
  .use(watermarkimage)
  .use(worldtime)
  .use(xmltojson)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
