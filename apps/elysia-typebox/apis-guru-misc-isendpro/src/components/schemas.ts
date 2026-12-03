import { t } from 'elysia'

export const ComptageReponseEtatEtatSchema = t.Object({
  nb_caractere: t.Optional(t.String({ description: 'nombre de caractères' })),
  nb_sms: t.Optional(t.String({ description: 'nombre de sms nécessaires' })),
  tel: t.Optional(t.String({ description: 'numéro de téléphone' })),
})

export const ComptageReponseEtatSchema = t.Object({
  etat: t.Optional(t.Array(ComptageReponseEtatEtatSchema)),
})

export const ComptageReponseSchema = t.Object({ etat: t.Optional(ComptageReponseEtatSchema) })

export const ComptageRequestSchema = t.Object(
  {
    comptage: t.Literal('1', { default: '1' }),
    date_envoi: t.Optional(
      t.String({
        description:
          "Date d'envoi au format YYYY-MM-DD hh:mm . Ce paramètre est optionnel, si il est omis l'envoi est réalisé immédiatement.",
      }),
    ),
    emetteur: t.Optional(
      t.String({
        description:
          "- L'emetteur doit être une chaîne alphanumérique comprise entre 4 et 11 caractères.\n\n- Les caractères acceptés sont les chiffres entre 0 et 9, les lettres entre A et Z et l’espace.\n\n- Il ne peut pas comporter uniquement des chiffres. \n\n- Pour la modification de l'émetteur et dans le cadre de campagnes commerciales, les opérateurs imposent contractuellement d'ajouter en fin de message le texte \"STOP XXXXX\". De ce fait, le message envoyé ne pourra excéder une longueur de 148 caractères au lieu des 160 caractères, le « STOP » étant rajouté automatiquement.\n",
      }),
    ),
    gmt_zone: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: "Fuseau horaire de la date d'envoi", default: undefined },
      ),
    ),
    keyid: t.String({ description: 'Clé API' }),
    nostop: t.Optional(
      t.String({
        description:
          'Si le message n’est pas à but commercial, vous pouvez faire une demande pour retirer l’obligation du STOP. Une fois votre demande validée par nos services, vous pourrez supprimer la mention STOP SMS en ajoutant nostop = "1"',
      }),
    ),
    num: t.String({
      description:
        'Numero de téléphone au format national (exemple 0680010203) ou international (example 33680010203)',
    }),
    numAzur: t.Optional(t.Literal('1')),
    sms: t.String({
      description:
        "Message à envoyer aux destinataires. Le message doit être encodé au format utf-8 et ne contenir que des caractères existant dans l'alphabet GSM. Il est également possible d'envoyer (à l'étranger uniquement) des SMS en UCS-2, cf paramètre ucs2 pour plus de détails.",
    }),
    smslong: t.Optional(
      t.Literal('999', {
        description:
          'Le SMS long permet de dépasser la limite de 160 caractères en envoyant un message constitué\nde plusieurs SMS.\nIl est possible d’envoyer jusqu’à 6 SMS concaténés pour une longueur totale maximale de 918\ncaractères par message.\nPour des raisons technique, la limite par SMS concaténé étant de 153 caractères.\nEn cas de modification de l’émetteur, il faut considérer l’ajout automatique de 12 caractères\ndu « STOP SMS ».\nPour envoyer un smslong, il faut ajouter le paramètre smslong aux appels. La valeur de SMS doit être le nombre maximum de sms concaténé autorisé.   Pour ne pas avoir ce message d’erreur et obtenir un calcul dynamique du nombre de SMS alors il faut renseigner smslong = "999"\n',
        default: '999',
      }),
    ),
    tracker: t.Optional(
      t.String({
        description:
          'Le tracker doit être une chaine alphanumérique de moins de 50 caractères. Ce tracker sera ensuite renvoyé en paramètre des urls pour les retours des accusés de réception. ',
      }),
    ),
    ucs2: t.Optional(
      t.String({
        description:
          'Il est également possible d’envoyer des SMS en alphabet non latin (russe, chinois, arabe, etc) sur\nles numéros hors France métropolitaine.\nPour ce faire, la requête devrait être encodée au format UTF-8 et contenir l’argument ucs2 = "1"\nDu fait de contraintes techniques, 1 SMS unique ne pourra pas dépasser 70 caractères (au lieu\ndes 160 usuels) et dans le cas de SMS long, chaque sms ne pourra dépasser 67 caractères.\n',
      }),
    ),
  },
  {
    example: {
      comptage: '1',
      emetteur: 'iSendPro',
      keyid: 'VOTRE_KEYID',
      num: '0600123456',
      sms: 'Bonjour! Bienvenue sur iSendPro!',
    },
  },
)

export const CreditResponseEtatSchema = t.Object({
  credit: t.Optional(t.Number({ format: 'double', description: 'Montant du crédit restant' })),
  quantite: t.Optional(
    t.String({
      description: 'Equivalence du crédit en nombre de SMS vers la France Métropolitaine.',
    }),
  ),
})

export const CreditResponseSchema = t.Object({ etat: t.Optional(CreditResponseEtatSchema) })

export const ErreurEtatEtatSchema = t.Object({
  code: t.Optional(
    t.String({
      description: 'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
    }),
  ),
  message: t.Optional(t.String({ description: 'Libellé associé au code de retour' })),
})

export const ErreurEtatSchema = t.Object({ etat: t.Optional(t.Array(ErreurEtatEtatSchema)) })

export const ErreurSchema = t.Object({ etat: t.Optional(ErreurEtatSchema) })

export const HLRReponseEtatEtatSchema = t.Object({
  operateur: t.String({ description: 'Opérateur associé (si numéro valide)' }),
  tel: t.String({ description: 'Numero de téléphone concerné' }),
})

export const HLRReponseEtatSchema = t.Object({
  etat: t.Array(HLRReponseEtatEtatSchema, { description: 'liste des retours' }),
})

export const HLRReponseSchema = t.Object({ etat: t.Optional(HLRReponseEtatSchema) })

export const HLRrequestSchema = t.Object(
  {
    getHLR: t.Literal('1', { description: 'Doit valoir "1"', default: '1' }),
    keyid: t.String({ description: 'Clé API' }),
    num: t.Array(t.String({ description: 'numéro au format national français ou international' }), {
      description: 'liste de numéros de téléphone',
    }),
  },
  { example: { getHLR: '1', keyid: 'VOTRE_KEYID', num: ['06123456789', '06345687899'] } },
)

export const LISTENOIREReponseEtatEtatSchema = t.Object({
  listeNoire: t.String({ description: 'Doit valoir "OK"' }),
  tel: t.String({
    description:
      'Numéro de téléphone à placer en liste noire. Format national Français ou international.',
  }),
})

export const LISTENOIREReponseEtatSchema = t.Object({
  etat: t.Array(LISTENOIREReponseEtatEtatSchema),
})

export const LISTENOIREReponseSchema = t.Object({ etat: t.Optional(LISTENOIREReponseEtatSchema) })

export const REPERTOIREcreatereponseEtatEtatSchema = t.Object({
  code: t.String({
    description: 'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
  }),
  message: t.Optional(t.String({ description: 'Libellé associé au code retour.' })),
  repertoireId: t.Optional(t.String({ description: 'repertoireId du repertoire crée.' })),
})

export const REPERTOIREcreatereponseEtatSchema = t.Object({
  etat: t.Optional(t.Array(REPERTOIREcreatereponseEtatEtatSchema)),
})

export const REPERTOIREcreatereponseSchema = t.Object({
  etat: t.Optional(REPERTOIREcreatereponseEtatSchema),
})

export const REPERTOIREcreaterequestSchema = t.Object(
  {
    keyid: t.String({ description: 'Clé API' }),
    repertoireEdit: t.Literal('create', {
      description: 'Action à réaliser doit valoir "create" ici.',
      default: 'create',
    }),
    repertoireNom: t.String({ description: 'Nom du répertoire (libellé) à créer' }),
  },
  {
    example: {
      keyid: 'VOTRE_KEYID',
      repertoireEdit: 'create',
      repertoireNom: 'Repertoire de test',
    },
  },
)

export const REPERTOIREmodifreponseEtatEtatSchema = t.Object(
  {
    code: t.String({
      description: 'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
    }),
    message: t.Optional(t.String({ description: 'Libellé associé au code retour.' })),
    repertoireId: t.Optional(
      t.String({ description: "repertoireId passé en argument lors de l'appel" }),
    ),
    tel: t.Optional(t.String({ description: 'Numéro de téléphone' })),
  },
  { description: 'Tableau de code retour. Si succès, un code retour distinct par numéro soumis.' },
)

export const REPERTOIREmodifreponseEtatSchema = t.Object({
  etat: t.Optional(t.Array(REPERTOIREmodifreponseEtatEtatSchema)),
})

export const REPERTOIREmodifreponseSchema = t.Object({
  etat: t.Optional(REPERTOIREmodifreponseEtatSchema),
})

export const REPERTOIREmodifrequestSchema = t.Object(
  {
    champ1: t.Optional(
      t.Array(t.String({ description: 'Nom des contacts' }), { description: 'Noms des contact' }),
    ),
    champ10: t.Optional(
      t.Array(t.String({ description: 'Champ I' }), { description: 'Champs I des contacts' }),
    ),
    champ11: t.Optional(
      t.Array(t.String({ description: 'Champ J' }), { description: 'Champs J des contacts' }),
    ),
    champ12: t.Optional(
      t.Array(t.String({ description: 'Champ K' }), { description: 'Champs K des contacts' }),
    ),
    champ13: t.Optional(
      t.Array(t.String({ description: 'Champ L' }), { description: 'Champs L des contacts' }),
    ),
    champ14: t.Optional(
      t.Array(t.String({ description: 'Champ M' }), { description: 'Champs M des contacts' }),
    ),
    champ15: t.Optional(
      t.Array(t.String({ description: 'Champ N' }), { description: 'Champs N des contacts' }),
    ),
    champ16: t.Optional(
      t.Array(t.String({ description: 'Champ O' }), { description: 'Champs O des contacts' }),
    ),
    champ17: t.Optional(
      t.Array(t.String({ description: 'Champ P' }), { description: 'Champs P des contacts' }),
    ),
    champ18: t.Optional(
      t.Array(t.String({ description: 'Champ Q' }), { description: 'Champs Q des contacts' }),
    ),
    champ19: t.Optional(
      t.Array(t.String({ description: 'Champ R' }), { description: 'Champs R des contacts' }),
    ),
    champ2: t.Optional(
      t.Array(t.String({ description: 'Champ A' }), { description: 'Champs A des contacts' }),
    ),
    champ20: t.Optional(
      t.Array(t.String({ description: 'Champ S' }), { description: 'Champs S des contacts' }),
    ),
    champ21: t.Optional(
      t.Array(t.String({ description: 'Champ T' }), { description: 'Champs T des contacts' }),
    ),
    champ22: t.Optional(
      t.Array(t.String({ description: 'Champ U' }), { description: 'Champs U des contacts' }),
    ),
    champ23: t.Optional(
      t.Array(t.String({ description: 'Champ V' }), { description: 'Champs V des contacts' }),
    ),
    champ24: t.Optional(
      t.Array(t.String({ description: 'Champ W' }), { description: 'Champs W des contacts' }),
    ),
    champ25: t.Optional(
      t.Array(t.String({ description: 'Champ X' }), { description: 'Champs X des contacts' }),
    ),
    champ26: t.Optional(
      t.Array(t.String({ description: 'Champ Y' }), { description: 'Champs Y des contacts' }),
    ),
    champ27: t.Optional(
      t.Array(t.String({ description: 'Champ Z' }), { description: 'Champs Z des contacts' }),
    ),
    champ3: t.Optional(
      t.Array(t.String({ description: 'Champ B' }), { description: 'Champs B des contacts' }),
    ),
    champ4: t.Optional(
      t.Array(t.String({ description: 'Champ C' }), { description: 'Champs C des contacts' }),
    ),
    champ5: t.Optional(
      t.Array(t.String({ description: 'Champ D' }), { description: 'Champs D des contacts' }),
    ),
    champ6: t.Optional(
      t.Array(t.String({ description: 'Champ E' }), { description: 'Champs E des contacts' }),
    ),
    champ7: t.Optional(
      t.Array(t.String({ description: 'Champ F' }), { description: 'Champs F des contacts' }),
    ),
    champ8: t.Optional(
      t.Array(t.String({ description: 'Champ G' }), { description: 'Champs G des contacts' }),
    ),
    champ9: t.Optional(
      t.Array(t.String({ description: 'Champ H' }), { description: 'Champs H des contacts' }),
    ),
    keyid: t.String({ description: 'Clé API' }),
    num: t.Array(
      t.String({ description: 'Numéro de téléphone au format national ou international' }),
      { description: 'liste des numéros des téléphone à ajouter ou supprimer' },
    ),
    repertoireEdit: t.UnionEnum(['add', 'del'], {
      description:
        'action à réaliser, "add" pour l\'ajout de numéros, "del" pour la suppression de numéros',
      default: undefined,
    }),
    repertoireId: t.String({ description: 'repertoireId du répertoire cible' }),
  },
  {
    example: {
      keyid: 'VOTRE_KEYID',
      num: ['06123456789', '07123456789'],
      repertoireEdit: 'add',
      repertoireId: 'VOTRE_REPERTOIRE_ID',
    },
  },
)

export const SMSReponseEtatEtatSchema = t.Object({
  code: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
    }),
  ),
  message: t.Optional(t.String({ description: 'Libellé associé au code de retour' })),
  smslong: t.Optional(t.String({ description: 'Nombre de SMS longs facturés' })),
  tel: t.Optional(t.String({ description: 'Numero de téléphone concerné' })),
})

export const SMSReponseEtatSchema = t.Object({
  etat: t.Optional(t.Array(SMSReponseEtatEtatSchema)),
})

export const SMSReponseSchema = t.Object({ etat: t.Optional(SMSReponseEtatSchema) })

export const SMSRequestSchema = t.Object(
  {
    date_envoi: t.Optional(
      t.String({ description: "Paramètre optionnel, date d'envoi au format YYYY-MM-DD hh:mm" }),
    ),
    emetteur: t.Optional(
      t.String({
        description:
          "L'emetteur doit être une chaîne alphanumérique comprise entre 4 et 11 caractères. Les caractères acceptés sont les chiffres entre 0 et 9, les lettres entre A et Z et l’espace. Il ne peut pas comporter uniquement des chiffres. Pour la modification de l’émetteur et dans le cadre de campagnes commerciales, les opérateurs imposent contractuellement d’ajouter en fin de message le texte suivant : STOP XXXXX De ce fait, le message envoyé ne pourra excéder une longueur de 148 caractères au lieu des 160 caractères, le « STOP » étant rajouté automatiquement.",
      }),
    ),
    gmt_zone: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: "Fuseau horaire de la date d'envoi", default: undefined },
      ),
    ),
    keyid: t.String({ description: 'Clé API' }),
    nostop: t.Optional(
      t.String({
        description:
          'Si le message n’est pas à but commercial, vous pouvez faire une demande pour retirer l’obligation du STOP. Une fois votre demande validée par nos services, vous pourrez supprimer la mention STOP SMS en ajoutant nostop = "1"',
      }),
    ),
    num: t.Array(
      t.String({
        description:
          'Numeros de téléphone au format national (exemple 0680010203) ou international (example 33680010203)',
      }),
    ),
    numAzur: t.Optional(t.Literal('1')),
    repertoireId: t.Optional(t.String({ description: 'Id du repertoire' })),
    sms: t.Array(
      t.String({
        description:
          'Message à envoyer aux destinataires. Il peut y avoir un seul message ou 1 message par destintaire différent.',
      }),
    ),
    smslong: t.Optional(
      t.String({
        description:
          'Le SMS long permet de dépasser la limite de 160 caractères en envoyant un message constitué de plusieurs SMS. Il est possible d’envoyer jusqu’à 6 SMS concaténés pour une longueur totale maximale de 918 caractères par message. Pour des raisons technique, la limite par SMS concaténé étant de 153 caractères. En cas de modification de l’émetteur, il faut considérer l’ajout automatique de 12 caractères du « STOP SMS ». Pour envoyer un smslong, il faut ajouter le paramètre smslong aux appels. La valeur de SMS doit être le nombre maximum de sms concaténé autorisé.   Pour ne pas avoir ce message d’erreur et obtenir un calcul dynamique du nombre de SMS alors il faut renseigner smslong = "999" ',
      }),
    ),
    tracker: t.Optional(
      t.Array(
        t.String({
          description:
            'Le tracker doit être une chaine alphanumérique de moins de 50 caractères. Ce tracker sera ensuite renvoyé en paramètre des urls pour les retours des accusés de réception. ',
        }),
      ),
    ),
    ucs2: t.Optional(
      t.String({
        description:
          'Il est également possible d’envoyer des SMS en alphabet non latin (russe, chinois, arabe, etc) sur les numéros hors France métropolitaine. Pour ce faire, la requête devrait être encodée au format UTF-8 et contenir l’argument ucs2 = "1" Du fait de contraintes techniques, 1 SMS unique ne pourra pas dépasser 70 caractères (au lieu des 160 usuels) et dans le cas de SMS long, chaque sms ne pourra dépasser 67 caractères.',
      }),
    ),
  },
  {
    example: {
      emetteur: 'iSendPro',
      keyid: 'VOTRE_KEYID',
      num: ['0600123456', '0612345678'],
      sms: 'Bonjour! Bienvenue sur iSendPro!',
    },
  },
)

export const ShortlinkRequestSchema = t.Object({ keyid: t.String(), shortlink: t.String() })

export const ShortlinkResponseSchema = t.Object({
  etat: t.Optional(
    t.Object({
      etat: t.Optional(
        t.Array(
          t.Object({
            code: t.Optional(t.Number()),
            message: t.Optional(t.String()),
            shortlink: t.Optional(t.String()),
          }),
        ),
      ),
    }),
  ),
})

export const SmsUniqueRequestSchema = t.Object(
  {
    date_envoi: t.Optional(
      t.String({
        description:
          "Date d'envoi au format YYYY-MM-DD hh:mm . Ce paramètre est optionnel, si il est omis l'envoi est réalisé immédiatement.",
      }),
    ),
    emetteur: t.Optional(
      t.String({
        description:
          "- L'emetteur doit être une chaîne alphanumérique comprise entre 4 et 11 caractères.\n\n- Les caractères acceptés sont les chiffres entre 0 et 9, les lettres entre A et Z et l’espace.\n\n- Il ne peut pas comporter uniquement des chiffres. \n\n- Pour la modification de l'émetteur et dans le cadre de campagnes commerciales, les opérateurs imposent contractuellement d'ajouter en fin de message le texte \"STOP XXXXX\". De ce fait, le message envoyé ne pourra excéder une longueur de 148 caractères au lieu des 160 caractères, le « STOP » étant rajouté automatiquement.\n",
      }),
    ),
    gmt_zone: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: "Fuseau horaire de la date d'envoi", default: undefined },
      ),
    ),
    keyid: t.String({ description: 'Clé API' }),
    nostop: t.Optional(
      t.String({
        description:
          'Si le message n’est pas à but commercial, vous pouvez faire une demande pour retirer l’obligation du STOP. Une fois votre demande validée par nos services, vous pourrez supprimer la mention STOP SMS en ajoutant nostop = "1"',
      }),
    ),
    num: t.String({
      description:
        'Numero de téléphone au format national (exemple 0680010203) ou international (example 33680010203)',
    }),
    numAzur: t.Optional(t.Literal('1')),
    sms: t.String({
      description:
        "Message à envoyer aux destinataires. Le message doit être encodé au format utf-8 et ne contenir que des caractères existant dans l'alphabet GSM. Il est également possible d'envoyer (à l'étranger uniquement) des SMS en UCS-2, cf paramètre ucs2 pour plus de détails.",
    }),
    smslong: t.Optional(
      t.String({
        description:
          'Le SMS long permet de dépasser la limite de 160 caractères en envoyant un message constitué\nde plusieurs SMS.\nIl est possible d’envoyer jusqu’à 6 SMS concaténés pour une longueur totale maximale de 918\ncaractères par message.\nPour des raisons technique, la limite par SMS concaténé étant de 153 caractères.\nEn cas de modification de l’émetteur, il faut considérer l’ajout automatique de 12 caractères\ndu « STOP SMS ».\nPour envoyer un smslong, il faut ajouter le paramètre smslong aux appels. La valeur de SMS doit être le nombre maximum de sms concaténé autorisé.   Pour ne pas avoir ce message d’erreur et obtenir un calcul dynamique du nombre de SMS alors il faut renseigner smslong = "999"\n',
      }),
    ),
    tracker: t.Optional(
      t.String({
        description:
          'Le tracker doit être une chaine alphanumérique de moins de 50 caractères. Ce tracker sera ensuite renvoyé en paramètre des urls pour les retours des accusés de réception. ',
      }),
    ),
    ucs2: t.Optional(
      t.String({
        description:
          'Il est également possible d’envoyer des SMS en alphabet non latin (russe, chinois, arabe, etc) sur\nles numéros hors France métropolitaine.\nPour ce faire, la requête devrait être encodée au format UTF-8 et contenir l’argument ucs2 = "1"\nDu fait de contraintes techniques, 1 SMS unique ne pourra pas dépasser 70 caractères (au lieu\ndes 160 usuels) et dans le cas de SMS long, chaque sms ne pourra dépasser 67 caractères.\n',
      }),
    ),
  },
  {
    example: {
      emetteur: 'iSendPro',
      keyid: 'VOTRE_KEYID',
      num: '0600123456',
      sms: 'Bonjour! Bienvenue sur iSendPro!',
    },
  },
)

export const SubaccountAddRequestSchema = t.Object({
  keyid: t.String(),
  subAccountEdit: t.Literal('addAccount'),
  subAccountLogin: t.String(),
  subAccountPassword: t.String(),
})

export const SubaccountAddResponseSchema = t.Object({
  etat: t.Optional(
    t.Object({
      etat: t.Optional(
        t.Array(
          t.Object({
            code: t.Optional(t.Number()),
            message: t.Optional(t.String()),
            subAccountId: t.Optional(t.String()),
            subAccountKeyId: t.Optional(t.String()),
            subAccountLogin: t.Optional(t.String()),
          }),
        ),
      ),
    }),
  ),
})

export const SubaccountRequestSchema = t.Object({
  keyid: t.String({ description: 'Clé API' }),
  subAccountAddCredit: t.Optional(t.String({ description: 'montant du crédit à ajouter' })),
  subAccountCountryCode: t.Optional(t.String()),
  subAccountEdit: t.UnionEnum(['setPrice', 'addCredit', 'setRestriction'], {
    description:
      'action à réaliser soit setPrice pour définir un prix ou addCredit pour ajouter du credit ou setRestriction modifier la restriction stop /',
    default: undefined,
  }),
  subAccountKeyId: t.Optional(t.String({ description: 'keyid du sous-compte' })),
  subAccountPrice: t.Optional(t.String()),
  subAccountRestrictionStop: t.Optional(t.UnionEnum(['0', '1'], { default: undefined })),
  subAccountRestrictionTime: t.Optional(t.UnionEnum(['0', '1'], { default: undefined })),
})

export const SubaccountResponseSchema = t.Object({
  etat: t.Optional(
    t.Object({
      etat: t.Optional(
        t.Array(
          t.Object({
            code: t.Optional(t.String()),
            message: t.Optional(t.String()),
            subAccountId: t.Optional(t.String()),
            subAccountKeyid: t.Optional(t.String()),
          }),
        ),
      ),
    }),
  ),
})
