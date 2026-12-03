import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const ComptageReponseEtatEtatSchema = Schema.Struct({
  nb_caractere: Schema.optionalKey(Schema.String.annotate({ description: 'nombre de caractères' })),
  nb_sms: Schema.optionalKey(Schema.String.annotate({ description: 'nombre de sms nécessaires' })),
  tel: Schema.optionalKey(Schema.String.annotate({ description: 'numéro de téléphone' })),
})

export type ComptageReponseEtatEtat = Schema.Schema.Type<typeof ComptageReponseEtatEtatSchema>

export const ComptageReponseEtatSchema = Schema.Struct({
  etat: Schema.optionalKey(Schema.Array(ComptageReponseEtatEtatSchema)),
})

export type ComptageReponseEtat = Schema.Schema.Type<typeof ComptageReponseEtatSchema>

export const ComptageReponseSchema = Schema.Struct({
  etat: Schema.optionalKey(ComptageReponseEtatSchema),
})

export type ComptageReponse = Schema.Schema.Type<typeof ComptageReponseSchema>

export const ComptageRequestSchema = Schema.Struct({
  comptage: Schema.Literal('1').pipe(Schema.withDecodingDefault(Effect.succeed('1'))),
  date_envoi: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Date d'envoi au format YYYY-MM-DD hh:mm . Ce paramètre est optionnel, si il est omis l'envoi est réalisé immédiatement.",
    }),
  ),
  emetteur: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "- L'emetteur doit être une chaîne alphanumérique comprise entre 4 et 11 caractères.\n\n- Les caractères acceptés sont les chiffres entre 0 et 9, les lettres entre A et Z et l’espace.\n\n- Il ne peut pas comporter uniquement des chiffres. \n\n- Pour la modification de l'émetteur et dans le cadre de campagnes commerciales, les opérateurs imposent contractuellement d'ajouter en fin de message le texte \"STOP XXXXX\". De ce fait, le message envoyé ne pourra excéder une longueur de 148 caractères au lieu des 160 caractères, le « STOP » étant rajouté automatiquement.\n",
    }),
  ),
  gmt_zone: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: "Fuseau horaire de la date d'envoi" }),
  ),
  keyid: Schema.String.annotate({ description: 'Clé API' }),
  nostop: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Si le message n’est pas à but commercial, vous pouvez faire une demande pour retirer l’obligation du STOP. Une fois votre demande validée par nos services, vous pourrez supprimer la mention STOP SMS en ajoutant nostop = "1"',
    }),
  ),
  num: Schema.String.annotate({
    description:
      'Numero de téléphone au format national (exemple 0680010203) ou international (example 33680010203)',
  }),
  numAzur: Schema.optionalKey(Schema.Literal('1')),
  sms: Schema.String.annotate({
    description:
      "Message à envoyer aux destinataires. Le message doit être encodé au format utf-8 et ne contenir que des caractères existant dans l'alphabet GSM. Il est également possible d'envoyer (à l'étranger uniquement) des SMS en UCS-2, cf paramètre ucs2 pour plus de détails.",
  }),
  smslong: Schema.Literal('999')
    .pipe(Schema.withDecodingDefault(Effect.succeed('999')))
    .annotate({
      description:
        'Le SMS long permet de dépasser la limite de 160 caractères en envoyant un message constitué\nde plusieurs SMS.\nIl est possible d’envoyer jusqu’à 6 SMS concaténés pour une longueur totale maximale de 918\ncaractères par message.\nPour des raisons technique, la limite par SMS concaténé étant de 153 caractères.\nEn cas de modification de l’émetteur, il faut considérer l’ajout automatique de 12 caractères\ndu « STOP SMS ».\nPour envoyer un smslong, il faut ajouter le paramètre smslong aux appels. La valeur de SMS doit être le nombre maximum de sms concaténé autorisé.   Pour ne pas avoir ce message d’erreur et obtenir un calcul dynamique du nombre de SMS alors il faut renseigner smslong = "999"\n',
    }),
  tracker: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Le tracker doit être une chaine alphanumérique de moins de 50 caractères. Ce tracker sera ensuite renvoyé en paramètre des urls pour les retours des accusés de réception. ',
    }),
  ),
  ucs2: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Il est également possible d’envoyer des SMS en alphabet non latin (russe, chinois, arabe, etc) sur\nles numéros hors France métropolitaine.\nPour ce faire, la requête devrait être encodée au format UTF-8 et contenir l’argument ucs2 = "1"\nDu fait de contraintes techniques, 1 SMS unique ne pourra pas dépasser 70 caractères (au lieu\ndes 160 usuels) et dans le cas de SMS long, chaque sms ne pourra dépasser 67 caractères.\n',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      comptage: '1',
      emetteur: 'iSendPro',
      keyid: 'VOTRE_KEYID',
      num: '0600123456',
      sms: 'Bonjour! Bienvenue sur iSendPro!',
    },
  ],
})

export type ComptageRequest = Schema.Schema.Type<typeof ComptageRequestSchema>

export const CreditResponseEtatSchema = Schema.Struct({
  credit: Schema.optionalKey(Schema.Number.annotate({ description: 'Montant du crédit restant' })),
  quantite: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Equivalence du crédit en nombre de SMS vers la France Métropolitaine.',
    }),
  ),
})

export type CreditResponseEtat = Schema.Schema.Type<typeof CreditResponseEtatSchema>

export const CreditResponseSchema = Schema.Struct({
  etat: Schema.optionalKey(CreditResponseEtatSchema),
})

export type CreditResponse = Schema.Schema.Type<typeof CreditResponseSchema>

export const ErreurEtatEtatSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Libellé associé au code de retour' }),
  ),
})

export type ErreurEtatEtat = Schema.Schema.Type<typeof ErreurEtatEtatSchema>

export const ErreurEtatSchema = Schema.Struct({
  etat: Schema.optionalKey(Schema.Array(ErreurEtatEtatSchema)),
})

export type ErreurEtat = Schema.Schema.Type<typeof ErreurEtatSchema>

export const ErreurSchema = Schema.Struct({ etat: Schema.optionalKey(ErreurEtatSchema) })

export type Erreur = Schema.Schema.Type<typeof ErreurSchema>

export const HLRReponseEtatEtatSchema = Schema.Struct({
  operateur: Schema.String.annotate({ description: 'Opérateur associé (si numéro valide)' }),
  tel: Schema.String.annotate({ description: 'Numero de téléphone concerné' }),
})

export type HLRReponseEtatEtat = Schema.Schema.Type<typeof HLRReponseEtatEtatSchema>

export const HLRReponseEtatSchema = Schema.Struct({
  etat: Schema.Array(HLRReponseEtatEtatSchema).annotate({ description: 'liste des retours' }),
})

export type HLRReponseEtat = Schema.Schema.Type<typeof HLRReponseEtatSchema>

export const HLRReponseSchema = Schema.Struct({ etat: Schema.optionalKey(HLRReponseEtatSchema) })

export type HLRReponse = Schema.Schema.Type<typeof HLRReponseSchema>

export const HLRrequestSchema = Schema.Struct({
  getHLR: Schema.Literal('1')
    .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
    .annotate({ description: 'Doit valoir "1"' }),
  keyid: Schema.String.annotate({ description: 'Clé API' }),
  num: Schema.Array(
    Schema.String.annotate({ description: 'numéro au format national français ou international' }),
  ).annotate({ description: 'liste de numéros de téléphone' }),
}).annotate({
  jsonSchemaExamples: [{ getHLR: '1', keyid: 'VOTRE_KEYID', num: ['06123456789', '06345687899'] }],
})

export type HLRrequest = Schema.Schema.Type<typeof HLRrequestSchema>

export const LISTENOIREReponseEtatEtatSchema = Schema.Struct({
  listeNoire: Schema.String.annotate({ description: 'Doit valoir "OK"' }),
  tel: Schema.String.annotate({
    description:
      'Numéro de téléphone à placer en liste noire. Format national Français ou international.',
  }),
})

export type LISTENOIREReponseEtatEtat = Schema.Schema.Type<typeof LISTENOIREReponseEtatEtatSchema>

export const LISTENOIREReponseEtatSchema = Schema.Struct({
  etat: Schema.Array(LISTENOIREReponseEtatEtatSchema),
})

export type LISTENOIREReponseEtat = Schema.Schema.Type<typeof LISTENOIREReponseEtatSchema>

export const LISTENOIREReponseSchema = Schema.Struct({
  etat: Schema.optionalKey(LISTENOIREReponseEtatSchema),
})

export type LISTENOIREReponse = Schema.Schema.Type<typeof LISTENOIREReponseSchema>

export const REPERTOIREcreatereponseEtatEtatSchema = Schema.Struct({
  code: Schema.String.annotate({
    description: 'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
  }),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Libellé associé au code retour.' }),
  ),
  repertoireId: Schema.optionalKey(
    Schema.String.annotate({ description: 'repertoireId du repertoire crée.' }),
  ),
})

export type REPERTOIREcreatereponseEtatEtat = Schema.Schema.Type<
  typeof REPERTOIREcreatereponseEtatEtatSchema
>

export const REPERTOIREcreatereponseEtatSchema = Schema.Struct({
  etat: Schema.optionalKey(Schema.Array(REPERTOIREcreatereponseEtatEtatSchema)),
})

export type REPERTOIREcreatereponseEtat = Schema.Schema.Type<
  typeof REPERTOIREcreatereponseEtatSchema
>

export const REPERTOIREcreatereponseSchema = Schema.Struct({
  etat: Schema.optionalKey(REPERTOIREcreatereponseEtatSchema),
})

export type REPERTOIREcreatereponse = Schema.Schema.Type<typeof REPERTOIREcreatereponseSchema>

export const REPERTOIREcreaterequestSchema = Schema.Struct({
  keyid: Schema.String.annotate({ description: 'Clé API' }),
  repertoireEdit: Schema.Literal('create')
    .pipe(Schema.withDecodingDefault(Effect.succeed('create')))
    .annotate({ description: 'Action à réaliser doit valoir "create" ici.' }),
  repertoireNom: Schema.String.annotate({ description: 'Nom du répertoire (libellé) à créer' }),
}).annotate({
  jsonSchemaExamples: [
    { keyid: 'VOTRE_KEYID', repertoireEdit: 'create', repertoireNom: 'Repertoire de test' },
  ],
})

export type REPERTOIREcreaterequest = Schema.Schema.Type<typeof REPERTOIREcreaterequestSchema>

export const REPERTOIREmodifreponseEtatEtatSchema = Schema.Struct({
  code: Schema.String.annotate({
    description: 'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
  }),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Libellé associé au code retour.' }),
  ),
  repertoireId: Schema.optionalKey(
    Schema.String.annotate({ description: "repertoireId passé en argument lors de l'appel" }),
  ),
  tel: Schema.optionalKey(Schema.String.annotate({ description: 'Numéro de téléphone' })),
}).annotate({
  description: 'Tableau de code retour. Si succès, un code retour distinct par numéro soumis.',
})

export type REPERTOIREmodifreponseEtatEtat = Schema.Schema.Type<
  typeof REPERTOIREmodifreponseEtatEtatSchema
>

export const REPERTOIREmodifreponseEtatSchema = Schema.Struct({
  etat: Schema.optionalKey(Schema.Array(REPERTOIREmodifreponseEtatEtatSchema)),
})

export type REPERTOIREmodifreponseEtat = Schema.Schema.Type<typeof REPERTOIREmodifreponseEtatSchema>

export const REPERTOIREmodifreponseSchema = Schema.Struct({
  etat: Schema.optionalKey(REPERTOIREmodifreponseEtatSchema),
})

export type REPERTOIREmodifreponse = Schema.Schema.Type<typeof REPERTOIREmodifreponseSchema>

export const REPERTOIREmodifrequestSchema = Schema.Struct({
  champ1: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Nom des contacts' })).annotate({
      description: 'Noms des contact',
    }),
  ),
  champ10: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ I' })).annotate({
      description: 'Champs I des contacts',
    }),
  ),
  champ11: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ J' })).annotate({
      description: 'Champs J des contacts',
    }),
  ),
  champ12: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ K' })).annotate({
      description: 'Champs K des contacts',
    }),
  ),
  champ13: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ L' })).annotate({
      description: 'Champs L des contacts',
    }),
  ),
  champ14: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ M' })).annotate({
      description: 'Champs M des contacts',
    }),
  ),
  champ15: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ N' })).annotate({
      description: 'Champs N des contacts',
    }),
  ),
  champ16: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ O' })).annotate({
      description: 'Champs O des contacts',
    }),
  ),
  champ17: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ P' })).annotate({
      description: 'Champs P des contacts',
    }),
  ),
  champ18: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ Q' })).annotate({
      description: 'Champs Q des contacts',
    }),
  ),
  champ19: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ R' })).annotate({
      description: 'Champs R des contacts',
    }),
  ),
  champ2: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ A' })).annotate({
      description: 'Champs A des contacts',
    }),
  ),
  champ20: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ S' })).annotate({
      description: 'Champs S des contacts',
    }),
  ),
  champ21: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ T' })).annotate({
      description: 'Champs T des contacts',
    }),
  ),
  champ22: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ U' })).annotate({
      description: 'Champs U des contacts',
    }),
  ),
  champ23: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ V' })).annotate({
      description: 'Champs V des contacts',
    }),
  ),
  champ24: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ W' })).annotate({
      description: 'Champs W des contacts',
    }),
  ),
  champ25: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ X' })).annotate({
      description: 'Champs X des contacts',
    }),
  ),
  champ26: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ Y' })).annotate({
      description: 'Champs Y des contacts',
    }),
  ),
  champ27: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ Z' })).annotate({
      description: 'Champs Z des contacts',
    }),
  ),
  champ3: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ B' })).annotate({
      description: 'Champs B des contacts',
    }),
  ),
  champ4: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ C' })).annotate({
      description: 'Champs C des contacts',
    }),
  ),
  champ5: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ D' })).annotate({
      description: 'Champs D des contacts',
    }),
  ),
  champ6: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ E' })).annotate({
      description: 'Champs E des contacts',
    }),
  ),
  champ7: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ F' })).annotate({
      description: 'Champs F des contacts',
    }),
  ),
  champ8: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ G' })).annotate({
      description: 'Champs G des contacts',
    }),
  ),
  champ9: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Champ H' })).annotate({
      description: 'Champs H des contacts',
    }),
  ),
  keyid: Schema.String.annotate({ description: 'Clé API' }),
  num: Schema.Array(
    Schema.String.annotate({
      description: 'Numéro de téléphone au format national ou international',
    }),
  ).annotate({ description: 'liste des numéros des téléphone à ajouter ou supprimer' }),
  repertoireEdit: Schema.Literals(['add', 'del']).annotate({
    description:
      'action à réaliser, "add" pour l\'ajout de numéros, "del" pour la suppression de numéros',
  }),
  repertoireId: Schema.String.annotate({ description: 'repertoireId du répertoire cible' }),
}).annotate({
  jsonSchemaExamples: [
    {
      keyid: 'VOTRE_KEYID',
      num: ['06123456789', '07123456789'],
      repertoireEdit: 'add',
      repertoireId: 'VOTRE_REPERTOIRE_ID',
    },
  ],
})

export type REPERTOIREmodifrequest = Schema.Schema.Type<typeof REPERTOIREmodifrequestSchema>

export const SMSReponseEtatEtatSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Libellé associé au code de retour' }),
  ),
  smslong: Schema.optionalKey(
    Schema.String.annotate({ description: 'Nombre de SMS longs facturés' }),
  ),
  tel: Schema.optionalKey(Schema.String.annotate({ description: 'Numero de téléphone concerné' })),
})

export type SMSReponseEtatEtat = Schema.Schema.Type<typeof SMSReponseEtatEtatSchema>

export const SMSReponseEtatSchema = Schema.Struct({
  etat: Schema.optionalKey(Schema.Array(SMSReponseEtatEtatSchema)),
})

export type SMSReponseEtat = Schema.Schema.Type<typeof SMSReponseEtatSchema>

export const SMSReponseSchema = Schema.Struct({ etat: Schema.optionalKey(SMSReponseEtatSchema) })

export type SMSReponse = Schema.Schema.Type<typeof SMSReponseSchema>

export const SMSRequestSchema = Schema.Struct({
  date_envoi: Schema.optionalKey(
    Schema.String.annotate({
      description: "Paramètre optionnel, date d'envoi au format YYYY-MM-DD hh:mm",
    }),
  ),
  emetteur: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "L'emetteur doit être une chaîne alphanumérique comprise entre 4 et 11 caractères. Les caractères acceptés sont les chiffres entre 0 et 9, les lettres entre A et Z et l’espace. Il ne peut pas comporter uniquement des chiffres. Pour la modification de l’émetteur et dans le cadre de campagnes commerciales, les opérateurs imposent contractuellement d’ajouter en fin de message le texte suivant : STOP XXXXX De ce fait, le message envoyé ne pourra excéder une longueur de 148 caractères au lieu des 160 caractères, le « STOP » étant rajouté automatiquement.",
    }),
  ),
  gmt_zone: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: "Fuseau horaire de la date d'envoi" }),
  ),
  keyid: Schema.String.annotate({ description: 'Clé API' }),
  nostop: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Si le message n’est pas à but commercial, vous pouvez faire une demande pour retirer l’obligation du STOP. Une fois votre demande validée par nos services, vous pourrez supprimer la mention STOP SMS en ajoutant nostop = "1"',
    }),
  ),
  num: Schema.Array(
    Schema.String.annotate({
      description:
        'Numeros de téléphone au format national (exemple 0680010203) ou international (example 33680010203)',
    }),
  ),
  numAzur: Schema.optionalKey(Schema.Literal('1')),
  repertoireId: Schema.optionalKey(Schema.String.annotate({ description: 'Id du repertoire' })),
  sms: Schema.Array(
    Schema.String.annotate({
      description:
        'Message à envoyer aux destinataires. Il peut y avoir un seul message ou 1 message par destintaire différent.',
    }),
  ),
  smslong: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Le SMS long permet de dépasser la limite de 160 caractères en envoyant un message constitué de plusieurs SMS. Il est possible d’envoyer jusqu’à 6 SMS concaténés pour une longueur totale maximale de 918 caractères par message. Pour des raisons technique, la limite par SMS concaténé étant de 153 caractères. En cas de modification de l’émetteur, il faut considérer l’ajout automatique de 12 caractères du « STOP SMS ». Pour envoyer un smslong, il faut ajouter le paramètre smslong aux appels. La valeur de SMS doit être le nombre maximum de sms concaténé autorisé.   Pour ne pas avoir ce message d’erreur et obtenir un calcul dynamique du nombre de SMS alors il faut renseigner smslong = "999" ',
    }),
  ),
  tracker: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          'Le tracker doit être une chaine alphanumérique de moins de 50 caractères. Ce tracker sera ensuite renvoyé en paramètre des urls pour les retours des accusés de réception. ',
      }),
    ),
  ),
  ucs2: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Il est également possible d’envoyer des SMS en alphabet non latin (russe, chinois, arabe, etc) sur les numéros hors France métropolitaine. Pour ce faire, la requête devrait être encodée au format UTF-8 et contenir l’argument ucs2 = "1" Du fait de contraintes techniques, 1 SMS unique ne pourra pas dépasser 70 caractères (au lieu des 160 usuels) et dans le cas de SMS long, chaque sms ne pourra dépasser 67 caractères.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      emetteur: 'iSendPro',
      keyid: 'VOTRE_KEYID',
      num: ['0600123456', '0612345678'],
      sms: 'Bonjour! Bienvenue sur iSendPro!',
    },
  ],
})

export type SMSRequest = Schema.Schema.Type<typeof SMSRequestSchema>

export const ShortlinkRequestSchema = Schema.Struct({
  keyid: Schema.String,
  shortlink: Schema.String,
})

export type ShortlinkRequest = Schema.Schema.Type<typeof ShortlinkRequestSchema>

export const ShortlinkResponseSchema = Schema.Struct({
  etat: Schema.optionalKey(
    Schema.Struct({
      etat: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            code: Schema.optionalKey(Schema.Number),
            message: Schema.optionalKey(Schema.String),
            shortlink: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export type ShortlinkResponse = Schema.Schema.Type<typeof ShortlinkResponseSchema>

export const SmsUniqueRequestSchema = Schema.Struct({
  date_envoi: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Date d'envoi au format YYYY-MM-DD hh:mm . Ce paramètre est optionnel, si il est omis l'envoi est réalisé immédiatement.",
    }),
  ),
  emetteur: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "- L'emetteur doit être une chaîne alphanumérique comprise entre 4 et 11 caractères.\n\n- Les caractères acceptés sont les chiffres entre 0 et 9, les lettres entre A et Z et l’espace.\n\n- Il ne peut pas comporter uniquement des chiffres. \n\n- Pour la modification de l'émetteur et dans le cadre de campagnes commerciales, les opérateurs imposent contractuellement d'ajouter en fin de message le texte \"STOP XXXXX\". De ce fait, le message envoyé ne pourra excéder une longueur de 148 caractères au lieu des 160 caractères, le « STOP » étant rajouté automatiquement.\n",
    }),
  ),
  gmt_zone: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: "Fuseau horaire de la date d'envoi" }),
  ),
  keyid: Schema.String.annotate({ description: 'Clé API' }),
  nostop: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Si le message n’est pas à but commercial, vous pouvez faire une demande pour retirer l’obligation du STOP. Une fois votre demande validée par nos services, vous pourrez supprimer la mention STOP SMS en ajoutant nostop = "1"',
    }),
  ),
  num: Schema.String.annotate({
    description:
      'Numero de téléphone au format national (exemple 0680010203) ou international (example 33680010203)',
  }),
  numAzur: Schema.optionalKey(Schema.Literal('1')),
  sms: Schema.String.annotate({
    description:
      "Message à envoyer aux destinataires. Le message doit être encodé au format utf-8 et ne contenir que des caractères existant dans l'alphabet GSM. Il est également possible d'envoyer (à l'étranger uniquement) des SMS en UCS-2, cf paramètre ucs2 pour plus de détails.",
  }),
  smslong: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Le SMS long permet de dépasser la limite de 160 caractères en envoyant un message constitué\nde plusieurs SMS.\nIl est possible d’envoyer jusqu’à 6 SMS concaténés pour une longueur totale maximale de 918\ncaractères par message.\nPour des raisons technique, la limite par SMS concaténé étant de 153 caractères.\nEn cas de modification de l’émetteur, il faut considérer l’ajout automatique de 12 caractères\ndu « STOP SMS ».\nPour envoyer un smslong, il faut ajouter le paramètre smslong aux appels. La valeur de SMS doit être le nombre maximum de sms concaténé autorisé.   Pour ne pas avoir ce message d’erreur et obtenir un calcul dynamique du nombre de SMS alors il faut renseigner smslong = "999"\n',
    }),
  ),
  tracker: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Le tracker doit être une chaine alphanumérique de moins de 50 caractères. Ce tracker sera ensuite renvoyé en paramètre des urls pour les retours des accusés de réception. ',
    }),
  ),
  ucs2: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Il est également possible d’envoyer des SMS en alphabet non latin (russe, chinois, arabe, etc) sur\nles numéros hors France métropolitaine.\nPour ce faire, la requête devrait être encodée au format UTF-8 et contenir l’argument ucs2 = "1"\nDu fait de contraintes techniques, 1 SMS unique ne pourra pas dépasser 70 caractères (au lieu\ndes 160 usuels) et dans le cas de SMS long, chaque sms ne pourra dépasser 67 caractères.\n',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      emetteur: 'iSendPro',
      keyid: 'VOTRE_KEYID',
      num: '0600123456',
      sms: 'Bonjour! Bienvenue sur iSendPro!',
    },
  ],
})

export type SmsUniqueRequest = Schema.Schema.Type<typeof SmsUniqueRequestSchema>

export const SubaccountAddRequestSchema = Schema.Struct({
  keyid: Schema.String,
  subAccountEdit: Schema.Literal('addAccount'),
  subAccountLogin: Schema.String,
  subAccountPassword: Schema.String,
})

export type SubaccountAddRequest = Schema.Schema.Type<typeof SubaccountAddRequestSchema>

export const SubaccountAddResponseSchema = Schema.Struct({
  etat: Schema.optionalKey(
    Schema.Struct({
      etat: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            code: Schema.optionalKey(Schema.Number),
            message: Schema.optionalKey(Schema.String),
            subAccountId: Schema.optionalKey(Schema.String),
            subAccountKeyId: Schema.optionalKey(Schema.String),
            subAccountLogin: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export type SubaccountAddResponse = Schema.Schema.Type<typeof SubaccountAddResponseSchema>

export const SubaccountRequestSchema = Schema.Struct({
  keyid: Schema.String.annotate({ description: 'Clé API' }),
  subAccountAddCredit: Schema.optionalKey(
    Schema.String.annotate({ description: 'montant du crédit à ajouter' }),
  ),
  subAccountCountryCode: Schema.optionalKey(Schema.String),
  subAccountEdit: Schema.Literals(['setPrice', 'addCredit', 'setRestriction']).annotate({
    description:
      'action à réaliser soit setPrice pour définir un prix ou addCredit pour ajouter du credit ou setRestriction modifier la restriction stop /',
  }),
  subAccountKeyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'keyid du sous-compte' }),
  ),
  subAccountPrice: Schema.optionalKey(Schema.String),
  subAccountRestrictionStop: Schema.optionalKey(Schema.Literals(['0', '1'])),
  subAccountRestrictionTime: Schema.optionalKey(Schema.Literals(['0', '1'])),
})

export type SubaccountRequest = Schema.Schema.Type<typeof SubaccountRequestSchema>

export const SubaccountResponseSchema = Schema.Struct({
  etat: Schema.optionalKey(
    Schema.Struct({
      etat: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            code: Schema.optionalKey(Schema.String),
            message: Schema.optionalKey(Schema.String),
            subAccountId: Schema.optionalKey(Schema.String),
            subAccountKeyid: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
    }),
  ),
})

export type SubaccountResponse = Schema.Schema.Type<typeof SubaccountResponseSchema>

export const getCampagneHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      keyid: Schema.String,
      rapportCampagne: Schema.Literal('1'),
      date_deb: Schema.String,
      date_fin: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const postComptageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ComptageRequestSchema),
  response: Schema.toStandardSchemaV1(ComptageReponseSchema),
})

export const getCreditHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ keyid: Schema.String, credit: Schema.Literals(['1', '2']) }),
  ),
  response: Schema.toStandardSchemaV1(CreditResponseSchema),
})

export const postDellistenoireHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ keyid: Schema.String, delListeNoire: Schema.Literal('1'), num: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(LISTENOIREReponseSchema),
})

export const postGetlistenoireHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ keyid: Schema.String, getListeNoire: Schema.Literal('1') }),
  ),
  response: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
})

export const postHlrHandler = defineHandler({
  json: Schema.toStandardSchemaV1(HLRrequestSchema),
  response: Schema.toStandardSchemaV1(HLRReponseSchema),
})

export const putRepertoireHandler = defineHandler({
  json: Schema.toStandardSchemaV1(REPERTOIREmodifrequestSchema),
  response: Schema.toStandardSchemaV1(REPERTOIREmodifreponseSchema),
})

export const postRepertoireHandler = defineHandler({
  json: Schema.toStandardSchemaV1(REPERTOIREcreaterequestSchema),
  response: Schema.toStandardSchemaV1(REPERTOIREcreatereponseSchema),
})

export const postSetlistenoireHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ keyid: Schema.String, setlisteNoire: Schema.Literal('1'), num: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(LISTENOIREReponseSchema),
})

export const postShortlinkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ShortlinkRequestSchema),
  response: Schema.toStandardSchemaV1(ShortlinkResponseSchema),
})

export const postSmsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SmsUniqueRequestSchema),
  response: Schema.toStandardSchemaV1(SMSReponseSchema),
})

export const postSmsmultiHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SMSRequestSchema),
  response: Schema.toStandardSchemaV1(SMSReponseSchema),
})

export const putSubaccountHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SubaccountRequestSchema),
  response: Schema.toStandardSchemaV1(SubaccountResponseSchema),
})

export const postSubaccountHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SubaccountAddRequestSchema),
  response: Schema.toStandardSchemaV1(SubaccountAddResponseSchema),
})
