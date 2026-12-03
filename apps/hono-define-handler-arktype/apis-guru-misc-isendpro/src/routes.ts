import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ComptageReponseEtatEtatSchema = type({
  'nb_caractere?': type('string').describe('nombre de caractères'),
  'nb_sms?': type('string').describe('nombre de sms nécessaires'),
  'tel?': type('string').describe('numéro de téléphone'),
})

export type ComptageReponseEtatEtat = typeof ComptageReponseEtatEtatSchema.infer

export const ComptageReponseEtatSchema = type({
  'etat?': type(ComptageReponseEtatEtatSchema).array(),
})

export type ComptageReponseEtat = typeof ComptageReponseEtatSchema.infer

export const ComptageReponseSchema = type({ 'etat?': ComptageReponseEtatSchema })

export type ComptageReponse = typeof ComptageReponseSchema.infer

export const ComptageRequestSchema = type({
  comptage: "'1'",
  'date_envoi?': type('string').describe(
    "Date d'envoi au format YYYY-MM-DD hh:mm . Ce paramètre est optionnel, si il est omis l'envoi est réalisé immédiatement.",
  ),
  'emetteur?': type('string').describe(
    "- L'emetteur doit être une chaîne alphanumérique comprise entre 4 et 11 caractères.\n\n- Les caractères acceptés sont les chiffres entre 0 et 9, les lettres entre A et Z et l’espace.\n\n- Il ne peut pas comporter uniquement des chiffres. \n\n- Pour la modification de l'émetteur et dans le cadre de campagnes commerciales, les opérateurs imposent contractuellement d'ajouter en fin de message le texte \"STOP XXXXX\". De ce fait, le message envoyé ne pourra excéder une longueur de 148 caractères au lieu des 160 caractères, le « STOP » étant rajouté automatiquement.\n",
  ),
  'gmt_zone?': type
    .enumerated(
      'Pacific/Midway',
      'America/Adak',
      'Etc/GMT+10',
      'Pacific/Marquesas',
      'Pacific/Gambier',
      'America/Anchorage',
      'America/Ensenada',
      'Etc/GMT+8',
      'America/Los_Angeles',
      'America/Denver',
      'America/Chihuahua',
      'America/Dawson_Creek',
      'America/Belize',
      'America/Cancun',
      'Chile/EasterIsland',
      'America/Chicago',
      'America/New_York',
      'America/Havana',
      'America/Bogota',
      'America/Caracas',
      'America/Santiago',
      'America/La_Paz',
      'Atlantic/Stanley',
      'America/Campo_Grande',
      'America/Goose_Bay',
      'America/Glace_Bay',
      'America/St_Johns',
      'America/Araguaina',
      'America/Montevideo',
      'America/Miquelon',
      'America/Godthab',
      'America/Argentina/Buenos_Aires',
      'America/Sao_Paulo',
      'America/Noronha',
      'Atlantic/Cape_Verde',
      'Atlantic/Azores',
      'Europe/Belfast',
      'Europe/Dublin',
      'Europe/Lisbon',
      'Europe/London',
      'Africa/Abidjan',
      'Europe/Amsterdam',
      'Europe/Belgrade',
      'Europe/Brussels',
      'Africa/Algiers',
      'Africa/Windhoek',
      'Asia/Beirut',
      'Africa/Cairo',
      'Asia/Gaza',
      'Africa/Blantyre',
      'Asia/Jerusalem',
      'Europe/Minsk',
      'Asia/Damascus',
      'Europe/Moscow',
      'Africa/Addis_Ababa',
      'Asia/Tehran',
      'Asia/Dubai',
      'Asia/Yerevan',
      'Asia/Kabul',
      'Asia/Yekaterinburg',
      'Asia/Tashkent',
      'Asia/Kolkata',
      'Asia/Katmandu',
      'Asia/Dhaka',
      'Asia/Novosibirsk',
      'Asia/Rangoon',
      'Asia/Bangkok',
      'Asia/Krasnoyarsk',
      'Asia/Hong_Kong',
      'Asia/Irkutsk',
      'Australia/Perth',
      'Australia/Eucla',
      'Asia/Tokyo',
      'Asia/Seoul',
      'Asia/Yakutsk',
      'Australia/Adelaide',
      'Australia/Darwin',
      'Australia/Brisbane',
      'Australia/Hobart',
      'Asia/Vladivostok',
      'Australia/Lord_Howe',
      'Etc/GMT-11',
      'Asia/Magadan',
      'Pacific/Norfolk',
      'Asia/Anadyr',
      'Pacific/Auckland',
      'Etc/GMT-12',
      'Pacific/Chatham',
      'Pacific/Tongatapu',
      'Pacific/Kiritimati',
    )
    .describe("Fuseau horaire de la date d'envoi"),
  keyid: type('string').describe('Clé API'),
  'nostop?': type('string').describe(
    'Si le message n’est pas à but commercial, vous pouvez faire une demande pour retirer l’obligation du STOP. Une fois votre demande validée par nos services, vous pourrez supprimer la mention STOP SMS en ajoutant nostop = "1"',
  ),
  num: type('string').describe(
    'Numero de téléphone au format national (exemple 0680010203) ou international (example 33680010203)',
  ),
  'numAzur?': "'1'",
  sms: type('string').describe(
    "Message à envoyer aux destinataires. Le message doit être encodé au format utf-8 et ne contenir que des caractères existant dans l'alphabet GSM. Il est également possible d'envoyer (à l'étranger uniquement) des SMS en UCS-2, cf paramètre ucs2 pour plus de détails.",
  ),
  'smslong?': type("'999'").describe(
    'Le SMS long permet de dépasser la limite de 160 caractères en envoyant un message constitué\nde plusieurs SMS.\nIl est possible d’envoyer jusqu’à 6 SMS concaténés pour une longueur totale maximale de 918\ncaractères par message.\nPour des raisons technique, la limite par SMS concaténé étant de 153 caractères.\nEn cas de modification de l’émetteur, il faut considérer l’ajout automatique de 12 caractères\ndu « STOP SMS ».\nPour envoyer un smslong, il faut ajouter le paramètre smslong aux appels. La valeur de SMS doit être le nombre maximum de sms concaténé autorisé.   Pour ne pas avoir ce message d’erreur et obtenir un calcul dynamique du nombre de SMS alors il faut renseigner smslong = "999"\n',
  ),
  'tracker?': type('string').describe(
    'Le tracker doit être une chaine alphanumérique de moins de 50 caractères. Ce tracker sera ensuite renvoyé en paramètre des urls pour les retours des accusés de réception. ',
  ),
  'ucs2?': type('string').describe(
    'Il est également possible d’envoyer des SMS en alphabet non latin (russe, chinois, arabe, etc) sur\nles numéros hors France métropolitaine.\nPour ce faire, la requête devrait être encodée au format UTF-8 et contenir l’argument ucs2 = "1"\nDu fait de contraintes techniques, 1 SMS unique ne pourra pas dépasser 70 caractères (au lieu\ndes 160 usuels) et dans le cas de SMS long, chaque sms ne pourra dépasser 67 caractères.\n',
  ),
})

export type ComptageRequest = typeof ComptageRequestSchema.infer

export const CreditResponseEtatSchema = type({
  'credit?': type('number').describe('Montant du crédit restant'),
  'quantite?': type('string').describe(
    'Equivalence du crédit en nombre de SMS vers la France Métropolitaine.',
  ),
})

export type CreditResponseEtat = typeof CreditResponseEtatSchema.infer

export const CreditResponseSchema = type({ 'etat?': CreditResponseEtatSchema })

export type CreditResponse = typeof CreditResponseSchema.infer

export const ErreurEtatEtatSchema = type({
  'code?': type('string').describe(
    'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
  ),
  'message?': type('string').describe('Libellé associé au code de retour'),
})

export type ErreurEtatEtat = typeof ErreurEtatEtatSchema.infer

export const ErreurEtatSchema = type({ 'etat?': type(ErreurEtatEtatSchema).array() })

export type ErreurEtat = typeof ErreurEtatSchema.infer

export const ErreurSchema = type({ 'etat?': ErreurEtatSchema })

export type Erreur = typeof ErreurSchema.infer

export const HLRReponseEtatEtatSchema = type({
  operateur: type('string').describe('Opérateur associé (si numéro valide)'),
  tel: type('string').describe('Numero de téléphone concerné'),
})

export type HLRReponseEtatEtat = typeof HLRReponseEtatEtatSchema.infer

export const HLRReponseEtatSchema = type({
  etat: type(HLRReponseEtatEtatSchema).array().describe('liste des retours'),
})

export type HLRReponseEtat = typeof HLRReponseEtatSchema.infer

export const HLRReponseSchema = type({ 'etat?': HLRReponseEtatSchema })

export type HLRReponse = typeof HLRReponseSchema.infer

export const HLRrequestSchema = type({
  getHLR: type("'1'").describe('Doit valoir "1"'),
  keyid: type('string').describe('Clé API'),
  num: type(type('string').describe('numéro au format national français ou international'))
    .array()
    .describe('liste de numéros de téléphone'),
})

export type HLRrequest = typeof HLRrequestSchema.infer

export const LISTENOIREReponseEtatEtatSchema = type({
  listeNoire: type('string').describe('Doit valoir "OK"'),
  tel: type('string').describe(
    'Numéro de téléphone à placer en liste noire. Format national Français ou international.',
  ),
})

export type LISTENOIREReponseEtatEtat = typeof LISTENOIREReponseEtatEtatSchema.infer

export const LISTENOIREReponseEtatSchema = type({
  etat: type(LISTENOIREReponseEtatEtatSchema).array(),
})

export type LISTENOIREReponseEtat = typeof LISTENOIREReponseEtatSchema.infer

export const LISTENOIREReponseSchema = type({ 'etat?': LISTENOIREReponseEtatSchema })

export type LISTENOIREReponse = typeof LISTENOIREReponseSchema.infer

export const REPERTOIREcreatereponseEtatEtatSchema = type({
  code: type('string').describe(
    'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
  ),
  'message?': type('string').describe('Libellé associé au code retour.'),
  'repertoireId?': type('string').describe('repertoireId du repertoire crée.'),
})

export type REPERTOIREcreatereponseEtatEtat = typeof REPERTOIREcreatereponseEtatEtatSchema.infer

export const REPERTOIREcreatereponseEtatSchema = type({
  'etat?': type(REPERTOIREcreatereponseEtatEtatSchema).array(),
})

export type REPERTOIREcreatereponseEtat = typeof REPERTOIREcreatereponseEtatSchema.infer

export const REPERTOIREcreatereponseSchema = type({ 'etat?': REPERTOIREcreatereponseEtatSchema })

export type REPERTOIREcreatereponse = typeof REPERTOIREcreatereponseSchema.infer

export const REPERTOIREcreaterequestSchema = type({
  keyid: type('string').describe('Clé API'),
  repertoireEdit: type("'create'").describe('Action à réaliser doit valoir "create" ici.'),
  repertoireNom: type('string').describe('Nom du répertoire (libellé) à créer'),
})

export type REPERTOIREcreaterequest = typeof REPERTOIREcreaterequestSchema.infer

export const REPERTOIREmodifreponseEtatEtatSchema = type({
  code: type('string').describe(
    'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
  ),
  'message?': type('string').describe('Libellé associé au code retour.'),
  'repertoireId?': type('string').describe("repertoireId passé en argument lors de l'appel"),
  'tel?': type('string').describe('Numéro de téléphone'),
}).describe('Tableau de code retour. Si succès, un code retour distinct par numéro soumis.')

export type REPERTOIREmodifreponseEtatEtat = typeof REPERTOIREmodifreponseEtatEtatSchema.infer

export const REPERTOIREmodifreponseEtatSchema = type({
  'etat?': type(REPERTOIREmodifreponseEtatEtatSchema).array(),
})

export type REPERTOIREmodifreponseEtat = typeof REPERTOIREmodifreponseEtatSchema.infer

export const REPERTOIREmodifreponseSchema = type({ 'etat?': REPERTOIREmodifreponseEtatSchema })

export type REPERTOIREmodifreponse = typeof REPERTOIREmodifreponseSchema.infer

export const REPERTOIREmodifrequestSchema = type({
  'champ1?': type(type('string').describe('Nom des contacts')).array().describe('Noms des contact'),
  'champ10?': type(type('string').describe('Champ I')).array().describe('Champs I des contacts'),
  'champ11?': type(type('string').describe('Champ J')).array().describe('Champs J des contacts'),
  'champ12?': type(type('string').describe('Champ K')).array().describe('Champs K des contacts'),
  'champ13?': type(type('string').describe('Champ L')).array().describe('Champs L des contacts'),
  'champ14?': type(type('string').describe('Champ M')).array().describe('Champs M des contacts'),
  'champ15?': type(type('string').describe('Champ N')).array().describe('Champs N des contacts'),
  'champ16?': type(type('string').describe('Champ O')).array().describe('Champs O des contacts'),
  'champ17?': type(type('string').describe('Champ P')).array().describe('Champs P des contacts'),
  'champ18?': type(type('string').describe('Champ Q')).array().describe('Champs Q des contacts'),
  'champ19?': type(type('string').describe('Champ R')).array().describe('Champs R des contacts'),
  'champ2?': type(type('string').describe('Champ A')).array().describe('Champs A des contacts'),
  'champ20?': type(type('string').describe('Champ S')).array().describe('Champs S des contacts'),
  'champ21?': type(type('string').describe('Champ T')).array().describe('Champs T des contacts'),
  'champ22?': type(type('string').describe('Champ U')).array().describe('Champs U des contacts'),
  'champ23?': type(type('string').describe('Champ V')).array().describe('Champs V des contacts'),
  'champ24?': type(type('string').describe('Champ W')).array().describe('Champs W des contacts'),
  'champ25?': type(type('string').describe('Champ X')).array().describe('Champs X des contacts'),
  'champ26?': type(type('string').describe('Champ Y')).array().describe('Champs Y des contacts'),
  'champ27?': type(type('string').describe('Champ Z')).array().describe('Champs Z des contacts'),
  'champ3?': type(type('string').describe('Champ B')).array().describe('Champs B des contacts'),
  'champ4?': type(type('string').describe('Champ C')).array().describe('Champs C des contacts'),
  'champ5?': type(type('string').describe('Champ D')).array().describe('Champs D des contacts'),
  'champ6?': type(type('string').describe('Champ E')).array().describe('Champs E des contacts'),
  'champ7?': type(type('string').describe('Champ F')).array().describe('Champs F des contacts'),
  'champ8?': type(type('string').describe('Champ G')).array().describe('Champs G des contacts'),
  'champ9?': type(type('string').describe('Champ H')).array().describe('Champs H des contacts'),
  keyid: type('string').describe('Clé API'),
  num: type(type('string').describe('Numéro de téléphone au format national ou international'))
    .array()
    .describe('liste des numéros des téléphone à ajouter ou supprimer'),
  repertoireEdit: type("'add' | 'del'").describe(
    'action à réaliser, "add" pour l\'ajout de numéros, "del" pour la suppression de numéros',
  ),
  repertoireId: type('string').describe('repertoireId du répertoire cible'),
})

export type REPERTOIREmodifrequest = typeof REPERTOIREmodifrequestSchema.infer

export const SMSReponseEtatEtatSchema = type({
  'code?': type('number.integer').describe(
    'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
  ),
  'message?': type('string').describe('Libellé associé au code de retour'),
  'smslong?': type('string').describe('Nombre de SMS longs facturés'),
  'tel?': type('string').describe('Numero de téléphone concerné'),
})

export type SMSReponseEtatEtat = typeof SMSReponseEtatEtatSchema.infer

export const SMSReponseEtatSchema = type({ 'etat?': type(SMSReponseEtatEtatSchema).array() })

export type SMSReponseEtat = typeof SMSReponseEtatSchema.infer

export const SMSReponseSchema = type({ 'etat?': SMSReponseEtatSchema })

export type SMSReponse = typeof SMSReponseSchema.infer

export const SMSRequestSchema = type({
  'date_envoi?': type('string').describe(
    "Paramètre optionnel, date d'envoi au format YYYY-MM-DD hh:mm",
  ),
  'emetteur?': type('string').describe(
    "L'emetteur doit être une chaîne alphanumérique comprise entre 4 et 11 caractères. Les caractères acceptés sont les chiffres entre 0 et 9, les lettres entre A et Z et l’espace. Il ne peut pas comporter uniquement des chiffres. Pour la modification de l’émetteur et dans le cadre de campagnes commerciales, les opérateurs imposent contractuellement d’ajouter en fin de message le texte suivant : STOP XXXXX De ce fait, le message envoyé ne pourra excéder une longueur de 148 caractères au lieu des 160 caractères, le « STOP » étant rajouté automatiquement.",
  ),
  'gmt_zone?': type
    .enumerated(
      'Pacific/Midway',
      'America/Adak',
      'Etc/GMT+10',
      'Pacific/Marquesas',
      'Pacific/Gambier',
      'America/Anchorage',
      'America/Ensenada',
      'Etc/GMT+8',
      'America/Los_Angeles',
      'America/Denver',
      'America/Chihuahua',
      'America/Dawson_Creek',
      'America/Belize',
      'America/Cancun',
      'Chile/EasterIsland',
      'America/Chicago',
      'America/New_York',
      'America/Havana',
      'America/Bogota',
      'America/Caracas',
      'America/Santiago',
      'America/La_Paz',
      'Atlantic/Stanley',
      'America/Campo_Grande',
      'America/Goose_Bay',
      'America/Glace_Bay',
      'America/St_Johns',
      'America/Araguaina',
      'America/Montevideo',
      'America/Miquelon',
      'America/Godthab',
      'America/Argentina/Buenos_Aires',
      'America/Sao_Paulo',
      'America/Noronha',
      'Atlantic/Cape_Verde',
      'Atlantic/Azores',
      'Europe/Belfast',
      'Europe/Dublin',
      'Europe/Lisbon',
      'Europe/London',
      'Africa/Abidjan',
      'Europe/Amsterdam',
      'Europe/Belgrade',
      'Europe/Brussels',
      'Africa/Algiers',
      'Africa/Windhoek',
      'Asia/Beirut',
      'Africa/Cairo',
      'Asia/Gaza',
      'Africa/Blantyre',
      'Asia/Jerusalem',
      'Europe/Minsk',
      'Asia/Damascus',
      'Europe/Moscow',
      'Africa/Addis_Ababa',
      'Asia/Tehran',
      'Asia/Dubai',
      'Asia/Yerevan',
      'Asia/Kabul',
      'Asia/Yekaterinburg',
      'Asia/Tashkent',
      'Asia/Kolkata',
      'Asia/Katmandu',
      'Asia/Dhaka',
      'Asia/Novosibirsk',
      'Asia/Rangoon',
      'Asia/Bangkok',
      'Asia/Krasnoyarsk',
      'Asia/Hong_Kong',
      'Asia/Irkutsk',
      'Australia/Perth',
      'Australia/Eucla',
      'Asia/Tokyo',
      'Asia/Seoul',
      'Asia/Yakutsk',
      'Australia/Adelaide',
      'Australia/Darwin',
      'Australia/Brisbane',
      'Australia/Hobart',
      'Asia/Vladivostok',
      'Australia/Lord_Howe',
      'Etc/GMT-11',
      'Asia/Magadan',
      'Pacific/Norfolk',
      'Asia/Anadyr',
      'Pacific/Auckland',
      'Etc/GMT-12',
      'Pacific/Chatham',
      'Pacific/Tongatapu',
      'Pacific/Kiritimati',
    )
    .describe("Fuseau horaire de la date d'envoi"),
  keyid: type('string').describe('Clé API'),
  'nostop?': type('string').describe(
    'Si le message n’est pas à but commercial, vous pouvez faire une demande pour retirer l’obligation du STOP. Une fois votre demande validée par nos services, vous pourrez supprimer la mention STOP SMS en ajoutant nostop = "1"',
  ),
  num: type(
    type('string').describe(
      'Numeros de téléphone au format national (exemple 0680010203) ou international (example 33680010203)',
    ),
  ).array(),
  'numAzur?': "'1'",
  'repertoireId?': type('string').describe('Id du repertoire'),
  sms: type(
    type('string').describe(
      'Message à envoyer aux destinataires. Il peut y avoir un seul message ou 1 message par destintaire différent.',
    ),
  ).array(),
  'smslong?': type('string').describe(
    'Le SMS long permet de dépasser la limite de 160 caractères en envoyant un message constitué de plusieurs SMS. Il est possible d’envoyer jusqu’à 6 SMS concaténés pour une longueur totale maximale de 918 caractères par message. Pour des raisons technique, la limite par SMS concaténé étant de 153 caractères. En cas de modification de l’émetteur, il faut considérer l’ajout automatique de 12 caractères du « STOP SMS ». Pour envoyer un smslong, il faut ajouter le paramètre smslong aux appels. La valeur de SMS doit être le nombre maximum de sms concaténé autorisé.   Pour ne pas avoir ce message d’erreur et obtenir un calcul dynamique du nombre de SMS alors il faut renseigner smslong = "999" ',
  ),
  'tracker?': type(
    type('string').describe(
      'Le tracker doit être une chaine alphanumérique de moins de 50 caractères. Ce tracker sera ensuite renvoyé en paramètre des urls pour les retours des accusés de réception. ',
    ),
  ).array(),
  'ucs2?': type('string').describe(
    'Il est également possible d’envoyer des SMS en alphabet non latin (russe, chinois, arabe, etc) sur les numéros hors France métropolitaine. Pour ce faire, la requête devrait être encodée au format UTF-8 et contenir l’argument ucs2 = "1" Du fait de contraintes techniques, 1 SMS unique ne pourra pas dépasser 70 caractères (au lieu des 160 usuels) et dans le cas de SMS long, chaque sms ne pourra dépasser 67 caractères.',
  ),
})

export type SMSRequest = typeof SMSRequestSchema.infer

export const ShortlinkRequestSchema = type({ keyid: 'string', shortlink: 'string' })

export type ShortlinkRequest = typeof ShortlinkRequestSchema.infer

export const ShortlinkResponseSchema = type({
  'etat?': type({
    'etat?': type(
      type({ 'code?': 'number', 'message?': 'string', 'shortlink?': 'string' }),
    ).array(),
  }),
})

export type ShortlinkResponse = typeof ShortlinkResponseSchema.infer

export const SmsUniqueRequestSchema = type({
  'date_envoi?': type('string').describe(
    "Date d'envoi au format YYYY-MM-DD hh:mm . Ce paramètre est optionnel, si il est omis l'envoi est réalisé immédiatement.",
  ),
  'emetteur?': type('string').describe(
    "- L'emetteur doit être une chaîne alphanumérique comprise entre 4 et 11 caractères.\n\n- Les caractères acceptés sont les chiffres entre 0 et 9, les lettres entre A et Z et l’espace.\n\n- Il ne peut pas comporter uniquement des chiffres. \n\n- Pour la modification de l'émetteur et dans le cadre de campagnes commerciales, les opérateurs imposent contractuellement d'ajouter en fin de message le texte \"STOP XXXXX\". De ce fait, le message envoyé ne pourra excéder une longueur de 148 caractères au lieu des 160 caractères, le « STOP » étant rajouté automatiquement.\n",
  ),
  'gmt_zone?': type
    .enumerated(
      'Pacific/Midway',
      'America/Adak',
      'Etc/GMT+10',
      'Pacific/Marquesas',
      'Pacific/Gambier',
      'America/Anchorage',
      'America/Ensenada',
      'Etc/GMT+8',
      'America/Los_Angeles',
      'America/Denver',
      'America/Chihuahua',
      'America/Dawson_Creek',
      'America/Belize',
      'America/Cancun',
      'Chile/EasterIsland',
      'America/Chicago',
      'America/New_York',
      'America/Havana',
      'America/Bogota',
      'America/Caracas',
      'America/Santiago',
      'America/La_Paz',
      'Atlantic/Stanley',
      'America/Campo_Grande',
      'America/Goose_Bay',
      'America/Glace_Bay',
      'America/St_Johns',
      'America/Araguaina',
      'America/Montevideo',
      'America/Miquelon',
      'America/Godthab',
      'America/Argentina/Buenos_Aires',
      'America/Sao_Paulo',
      'America/Noronha',
      'Atlantic/Cape_Verde',
      'Atlantic/Azores',
      'Europe/Belfast',
      'Europe/Dublin',
      'Europe/Lisbon',
      'Europe/London',
      'Africa/Abidjan',
      'Europe/Amsterdam',
      'Europe/Belgrade',
      'Europe/Brussels',
      'Africa/Algiers',
      'Africa/Windhoek',
      'Asia/Beirut',
      'Africa/Cairo',
      'Asia/Gaza',
      'Africa/Blantyre',
      'Asia/Jerusalem',
      'Europe/Minsk',
      'Asia/Damascus',
      'Europe/Moscow',
      'Africa/Addis_Ababa',
      'Asia/Tehran',
      'Asia/Dubai',
      'Asia/Yerevan',
      'Asia/Kabul',
      'Asia/Yekaterinburg',
      'Asia/Tashkent',
      'Asia/Kolkata',
      'Asia/Katmandu',
      'Asia/Dhaka',
      'Asia/Novosibirsk',
      'Asia/Rangoon',
      'Asia/Bangkok',
      'Asia/Krasnoyarsk',
      'Asia/Hong_Kong',
      'Asia/Irkutsk',
      'Australia/Perth',
      'Australia/Eucla',
      'Asia/Tokyo',
      'Asia/Seoul',
      'Asia/Yakutsk',
      'Australia/Adelaide',
      'Australia/Darwin',
      'Australia/Brisbane',
      'Australia/Hobart',
      'Asia/Vladivostok',
      'Australia/Lord_Howe',
      'Etc/GMT-11',
      'Asia/Magadan',
      'Pacific/Norfolk',
      'Asia/Anadyr',
      'Pacific/Auckland',
      'Etc/GMT-12',
      'Pacific/Chatham',
      'Pacific/Tongatapu',
      'Pacific/Kiritimati',
    )
    .describe("Fuseau horaire de la date d'envoi"),
  keyid: type('string').describe('Clé API'),
  'nostop?': type('string').describe(
    'Si le message n’est pas à but commercial, vous pouvez faire une demande pour retirer l’obligation du STOP. Une fois votre demande validée par nos services, vous pourrez supprimer la mention STOP SMS en ajoutant nostop = "1"',
  ),
  num: type('string').describe(
    'Numero de téléphone au format national (exemple 0680010203) ou international (example 33680010203)',
  ),
  'numAzur?': "'1'",
  sms: type('string').describe(
    "Message à envoyer aux destinataires. Le message doit être encodé au format utf-8 et ne contenir que des caractères existant dans l'alphabet GSM. Il est également possible d'envoyer (à l'étranger uniquement) des SMS en UCS-2, cf paramètre ucs2 pour plus de détails.",
  ),
  'smslong?': type('string').describe(
    'Le SMS long permet de dépasser la limite de 160 caractères en envoyant un message constitué\nde plusieurs SMS.\nIl est possible d’envoyer jusqu’à 6 SMS concaténés pour une longueur totale maximale de 918\ncaractères par message.\nPour des raisons technique, la limite par SMS concaténé étant de 153 caractères.\nEn cas de modification de l’émetteur, il faut considérer l’ajout automatique de 12 caractères\ndu « STOP SMS ».\nPour envoyer un smslong, il faut ajouter le paramètre smslong aux appels. La valeur de SMS doit être le nombre maximum de sms concaténé autorisé.   Pour ne pas avoir ce message d’erreur et obtenir un calcul dynamique du nombre de SMS alors il faut renseigner smslong = "999"\n',
  ),
  'tracker?': type('string').describe(
    'Le tracker doit être une chaine alphanumérique de moins de 50 caractères. Ce tracker sera ensuite renvoyé en paramètre des urls pour les retours des accusés de réception. ',
  ),
  'ucs2?': type('string').describe(
    'Il est également possible d’envoyer des SMS en alphabet non latin (russe, chinois, arabe, etc) sur\nles numéros hors France métropolitaine.\nPour ce faire, la requête devrait être encodée au format UTF-8 et contenir l’argument ucs2 = "1"\nDu fait de contraintes techniques, 1 SMS unique ne pourra pas dépasser 70 caractères (au lieu\ndes 160 usuels) et dans le cas de SMS long, chaque sms ne pourra dépasser 67 caractères.\n',
  ),
})

export type SmsUniqueRequest = typeof SmsUniqueRequestSchema.infer

export const SubaccountAddRequestSchema = type({
  keyid: 'string',
  subAccountEdit: "'addAccount'",
  subAccountLogin: 'string',
  subAccountPassword: 'string',
})

export type SubaccountAddRequest = typeof SubaccountAddRequestSchema.infer

export const SubaccountAddResponseSchema = type({
  'etat?': type({
    'etat?': type(
      type({
        'code?': 'number',
        'message?': 'string',
        'subAccountId?': 'string',
        'subAccountKeyId?': 'string',
        'subAccountLogin?': 'string',
      }),
    ).array(),
  }),
})

export type SubaccountAddResponse = typeof SubaccountAddResponseSchema.infer

export const SubaccountRequestSchema = type({
  keyid: type('string').describe('Clé API'),
  'subAccountAddCredit?': type('string').describe('montant du crédit à ajouter'),
  'subAccountCountryCode?': 'string',
  subAccountEdit: type("'setPrice' | 'addCredit' | 'setRestriction'").describe(
    'action à réaliser soit setPrice pour définir un prix ou addCredit pour ajouter du credit ou setRestriction modifier la restriction stop /',
  ),
  'subAccountKeyId?': type('string').describe('keyid du sous-compte'),
  'subAccountPrice?': 'string',
  'subAccountRestrictionStop?': "'0' | '1'",
  'subAccountRestrictionTime?': "'0' | '1'",
})

export type SubaccountRequest = typeof SubaccountRequestSchema.infer

export const SubaccountResponseSchema = type({
  'etat?': type({
    'etat?': type(
      type({
        'code?': 'string',
        'message?': 'string',
        'subAccountId?': 'string',
        'subAccountKeyid?': 'string',
      }),
    ).array(),
  }),
})

export type SubaccountResponse = typeof SubaccountResponseSchema.infer

export const getCampagneHandler = defineHandler({
  query: {
    '~standard': type({
      keyid: 'string',
      rapportCampagne: "'1'",
      date_deb: 'string',
      date_fin: 'string',
    })['~standard'],
  },
  response: { '~standard': type('File')['~standard'] },
})

export const postComptageHandler = defineHandler({
  json: { '~standard': ComptageRequestSchema['~standard'] },
  response: { '~standard': ComptageReponseSchema['~standard'] },
})

export const getCreditHandler = defineHandler({
  query: { '~standard': type({ keyid: 'string', credit: "'1' | '2'" })['~standard'] },
  response: { '~standard': CreditResponseSchema['~standard'] },
})

export const postDellistenoireHandler = defineHandler({
  query: {
    '~standard': type({ keyid: 'string', delListeNoire: "'1'", num: 'string' })['~standard'],
  },
  response: { '~standard': LISTENOIREReponseSchema['~standard'] },
})

export const postGetlistenoireHandler = defineHandler({
  query: { '~standard': type({ keyid: 'string', getListeNoire: "'1'" })['~standard'] },
  response: { '~standard': type('File')['~standard'] },
})

export const postHlrHandler = defineHandler({
  json: { '~standard': HLRrequestSchema['~standard'] },
  response: { '~standard': HLRReponseSchema['~standard'] },
})

export const putRepertoireHandler = defineHandler({
  json: { '~standard': REPERTOIREmodifrequestSchema['~standard'] },
  response: { '~standard': REPERTOIREmodifreponseSchema['~standard'] },
})

export const postRepertoireHandler = defineHandler({
  json: { '~standard': REPERTOIREcreaterequestSchema['~standard'] },
  response: { '~standard': REPERTOIREcreatereponseSchema['~standard'] },
})

export const postSetlistenoireHandler = defineHandler({
  query: {
    '~standard': type({ keyid: 'string', setlisteNoire: "'1'", num: 'string' })['~standard'],
  },
  response: { '~standard': LISTENOIREReponseSchema['~standard'] },
})

export const postShortlinkHandler = defineHandler({
  json: { '~standard': ShortlinkRequestSchema['~standard'] },
  response: { '~standard': ShortlinkResponseSchema['~standard'] },
})

export const postSmsHandler = defineHandler({
  json: { '~standard': SmsUniqueRequestSchema['~standard'] },
  response: { '~standard': SMSReponseSchema['~standard'] },
})

export const postSmsmultiHandler = defineHandler({
  json: { '~standard': SMSRequestSchema['~standard'] },
  response: { '~standard': SMSReponseSchema['~standard'] },
})

export const putSubaccountHandler = defineHandler({
  json: { '~standard': SubaccountRequestSchema['~standard'] },
  response: { '~standard': SubaccountResponseSchema['~standard'] },
})

export const postSubaccountHandler = defineHandler({
  json: { '~standard': SubaccountAddRequestSchema['~standard'] },
  response: { '~standard': SubaccountAddResponseSchema['~standard'] },
})
